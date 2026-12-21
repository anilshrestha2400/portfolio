import { detailsTable, escapeHtml, mailConfigured, sendNotification } from "@/lib/mailer";
import { clientIp, rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  if (!rateLimit(`contact:${clientIp(req)}`, 5, 60 * 60_000)) {
    return Response.json(
      { error: "Too many messages. Please try again later." },
      { status: 429 }
    );
  }

  const body = await req.json().catch(() => null);
  const str = (v: unknown, max: number) =>
    typeof v === "string" ? v.trim().slice(0, max) : "";
  const name = str(body?.name, 100);
  const email = str(body?.email, 200);
  const subject = str(body?.subject, 150);
  const message = str(body?.message, 5000);

  // Honeypot filled → silently accept so bots don't retry.
  if (str(body?.company, 200)) return Response.json({ ok: true });

  if (!name || !EMAIL_RE.test(email) || message.length < 5) {
    return Response.json(
      { error: "Please fill in your name, a valid email and a message." },
      { status: 400 }
    );
  }

  if (!mailConfigured()) {
    return Response.json(
      { error: "The contact form isn't configured yet — please email me directly." },
      { status: 503 }
    );
  }

  const details = detailsTable([
    ["Name", name],
    ["Email", email],
    ["Subject", subject],
  ]);

  try {
    await sendNotification({
      subject: `New message from ${name}${subject ? ` — ${subject}` : ""}`,
      replyTo: email,
      html: `<div style="font-family:system-ui,sans-serif"><h2 style="margin:0 0 12px">New contact message</h2>${details.html}<p style="white-space:pre-wrap;border-left:3px solid #4f46e5;padding-left:12px;margin-top:16px">${escapeHtml(message)}</p></div>`,
      text: `${details.text}\n\n${message}`,
    });
    return Response.json({ ok: true });
  } catch (err) {
    console.error("contact email failed", err);
    return Response.json(
      { error: "Couldn't send right now — please email me directly." },
      { status: 502 }
    );
  }
}
