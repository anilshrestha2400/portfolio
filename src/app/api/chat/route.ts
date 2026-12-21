import OpenAI from "openai";
import type { ChatCompletionMessageParam } from "openai/resources/chat/completions";
import { SYSTEM_PROMPT } from "@/lib/ai-context";
import { clientIp, isSameSite, sharedLimit } from "@/lib/rate-limit";
import { verifyTurnstile } from "@/lib/turnstile";

export const runtime = "nodejs";

const MODEL = process.env.OPENAI_MODEL || "gpt-4.1-mini";
const MAX_TURNS = 12;
const MAX_CHARS = 1500;
const MAX_BODY_BYTES = 24_000;
// Hard ceiling on answers per day across all visitors (protects your bill).
const DAILY_LIMIT = Number(process.env.CHAT_DAILY_LIMIT || 300);
const BOT_RE =
  /bot|crawl|spider|curl|wget|python|httpx|axios|node-fetch|go-http|java\/|postman|insomnia|headless/i;

function deny(error: string, status: number) {
  return Response.json({ error }, { status });
}

let client: OpenAI | null = null;
function getClient() {
  if (!client) client = new OpenAI(); // reads OPENAI_API_KEY
  return client;
}

export async function POST(req: Request) {
  if (!process.env.OPENAI_API_KEY) {
    return Response.json(
      { error: "The AI assistant isn't configured yet." },
      { status: 503 }
    );
  }

  // 1. Only accept requests from this site's own pages, from real browsers.
  const ua = req.headers.get("user-agent") || "";
  if (!isSameSite(req) || !ua || BOT_RE.test(ua)) {
    return deny("Forbidden.", 403);
  }
  if (Number(req.headers.get("content-length") || 0) > MAX_BODY_BYTES) {
    return deny("Message too long.", 413);
  }

  // 2. Per-visitor limits: short burst window and a daily allowance.
  const ip = clientIp(req);
  const [burstOk, dailyIpOk] = await Promise.all([
    sharedLimit(`chat:ip:10m:${ip}`, 15, 10 * 60),
    sharedLimit(`chat:ip:day:${ip}`, 50, 24 * 60 * 60),
  ]);
  if (!burstOk || !dailyIpOk) {
    return deny(
      "You've reached the message limit for now — please try again later, or use the contact form.",
      429
    );
  }

  let history: ChatCompletionMessageParam[];
  let turnstileToken: unknown;
  try {
    const body = await req.json();
    turnstileToken = body?.turnstileToken;
    const raw: unknown[] = Array.isArray(body?.messages) ? body.messages : [];
    history = raw
      .filter(
        (m): m is { role: "user" | "assistant"; content: string } =>
          typeof m === "object" &&
          m !== null &&
          ((m as { role?: string }).role === "user" ||
            (m as { role?: string }).role === "assistant") &&
          typeof (m as { content?: unknown }).content === "string" &&
          (m as { content: string }).content.trim().length > 0
      )
      .slice(-MAX_TURNS)
      .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));
    while (history.length && history[0].role !== "user") history.shift();
    if (!history.length || history[history.length - 1].role !== "user") {
      throw new Error("bad request");
    }
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // 3. Invisible human check (only when Turnstile keys are configured).
  if (!(await verifyTurnstile(turnstileToken, ip))) {
    return deny("Couldn't verify you're human — please refresh and try again.", 403);
  }

  // 4. Site-wide daily ceiling, checked last so blocked requests don't use it up.
  const day = new Date().toISOString().slice(0, 10);
  if (!(await sharedLimit(`chat:global:${day}`, DAILY_LIMIT, 26 * 60 * 60))) {
    return deny(
      "The assistant has answered a lot of questions today — please try again tomorrow, or use the contact form.",
      429
    );
  }

  let stream: Awaited<ReturnType<OpenAI["chat"]["completions"]["create"]>> & AsyncIterable<OpenAI.Chat.Completions.ChatCompletionChunk>;
  try {
    stream = (await getClient().chat.completions.create({
      model: MODEL,
      stream: true,
      max_tokens: 600,
      temperature: 0.4,
      messages: [{ role: "system", content: SYSTEM_PROMPT }, ...history],
    })) as typeof stream;
  } catch (err) {
    console.error("chat request failed", err);
    const status = err instanceof OpenAI.APIError ? err.status : undefined;
    return Response.json(
      {
        error:
          status === 429
            ? "The assistant is busy right now — please try again shortly."
            : "The assistant is unavailable right now. Please use the contact form.",
      },
      { status: 502 }
    );
  }

  const encoder = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        for await (const chunk of stream) {
          const text = chunk.choices[0]?.delta?.content;
          if (text) controller.enqueue(encoder.encode(text));
        }
      } catch (err) {
        console.error("chat stream failed", err);
        controller.enqueue(
          encoder.encode(
            "\n\nSorry — I couldn't finish that answer. Please try again, or use the contact form."
          )
        );
      } finally {
        controller.close();
      }
    },
  });

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
