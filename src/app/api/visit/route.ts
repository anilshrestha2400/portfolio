import { detailsTable, mailConfigured, sendNotification } from "@/lib/mailer";
import { clientIp, rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

const BOT_RE =
  /bot|crawl|spider|slurp|preview|facebookexternalhit|headless|lighthouse|pingdom|uptime|curl|wget|python-requests/i;

function header(req: Request, name: string) {
  const v = req.headers.get(name);
  if (!v) return null;
  try {
    return decodeURIComponent(v);
  } catch {
    return v;
  }
}

function deviceFrom(ua: string) {
  const os =
    /iPhone|iPad/.test(ua) ? "iOS" :
    /Android/.test(ua) ? "Android" :
    /Mac OS X/.test(ua) ? "macOS" :
    /Windows/.test(ua) ? "Windows" :
    /Linux/.test(ua) ? "Linux" : "Unknown OS";
  const browser =
    /Edg\//.test(ua) ? "Edge" :
    /OPR\//.test(ua) ? "Opera" :
    /Chrome\//.test(ua) ? "Chrome" :
    /Firefox\//.test(ua) ? "Firefox" :
    /Safari\//.test(ua) ? "Safari" : "Unknown browser";
  const type = /Mobi|iPhone|Android/.test(ua) ? "Mobile" : "Desktop";
  return `${browser} on ${os} (${type})`;
}

export async function POST(req: Request) {
  if (process.env.VISIT_NOTIFICATIONS === "off" || !mailConfigured()) {
    return new Response(null, { status: 204 });
  }

  const ua = req.headers.get("user-agent") || "";
  if (!ua || BOT_RE.test(ua)) return new Response(null, { status: 204 });

  const ip = clientIp(req);
  // Backstop against spam: at most one alert per IP per 30 min.
  if (!rateLimit(`visit:${ip}`, 1, 30 * 60_000)) {
    return new Response(null, { status: 204 });
  }

  const body = await req.json().catch(() => ({}));
  const s = (v: unknown) => (typeof v === "string" ? v.slice(0, 300) : null);

  // Location headers are added automatically when deployed on Vercel.
  const location = [
    header(req, "x-vercel-ip-city"),
    header(req, "x-vercel-ip-country-region"),
    header(req, "x-vercel-ip-country"),
  ]
    .filter(Boolean)
    .join(", ");

  const referrer = s(body.referrer);
  const time = new Date().toLocaleString("en-US", {
    timeZone: process.env.NOTIFY_TIMEZONE || "Asia/Kathmandu",
    dateStyle: "medium",
    timeStyle: "short",
  });

  const details = detailsTable([
    ["When", time],
    ["Location", location || null],
    ["Came from", referrer || "Direct / unknown"],
    ["Page", s(body.path)],
    ["Device", deviceFrom(ua)],
    ["Screen", s(body.screen)],
    ["Language", s(body.language)],
    ["Timezone", s(body.timezone)],
    ["IP", ip],
  ]);

  const where = location ? ` from ${location}` : "";
  try {
    await sendNotification({
      subject: `👋 New visitor on your portfolio${where}`,
      html: `<div style="font-family:system-ui,sans-serif"><h2 style="margin:0 0 12px">Someone just opened your portfolio</h2>${details.html}</div>`,
      text: `Someone just opened your portfolio\n\n${details.text}`,
    });
  } catch (err) {
    console.error("visit email failed", err);
  }
  return new Response(null, { status: 204 });
}
