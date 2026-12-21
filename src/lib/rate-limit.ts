/**
 * Rate limiting.
 *
 * `rateLimit` is a simple in-memory fixed-window limiter. On serverless hosts
 * each instance keeps its own counts and they reset on restart, so it is only
 * a first line of defence.
 *
 * `sharedLimit` uses Upstash Redis (free tier is plenty) when
 * UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN are set, so limits hold
 * across every instance. Without them it falls back to the in-memory limiter.
 */
const buckets = new Map<string, { count: number; reset: number }>();

export function rateLimit(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const bucket = buckets.get(key);
  if (!bucket || bucket.reset < now) {
    buckets.set(key, { count: 1, reset: now + windowMs });
    return true;
  }
  if (bucket.count >= limit) return false;
  bucket.count++;
  return true;
}

export async function sharedLimit(
  key: string,
  limit: number,
  windowSeconds: number
): Promise<boolean> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return rateLimit(key, limit, windowSeconds * 1000);

  try {
    const res = await fetch(`${url.replace(/\/$/, "")}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", `rl:${key}`],
        ["EXPIRE", `rl:${key}`, String(windowSeconds), "NX"],
      ]),
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`Upstash ${res.status}`);
    const [incr] = (await res.json()) as { result?: number }[];
    return Number(incr?.result ?? 0) <= limit;
  } catch (err) {
    console.error("shared rate limit unavailable, using in-memory", err);
    return rateLimit(key, limit, windowSeconds * 1000);
  }
}

export function clientIp(req: Request) {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

/**
 * Rejects requests that don't come from this site's own pages. Browsers
 * always send Origin on POST; scripts calling the API directly usually don't.
 * Not bulletproof (headers can be forged) but stops casual abuse.
 */
export function isSameSite(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
  try {
    const o = new URL(origin);
    if (host && o.host === host) return true;
    const allowed = (process.env.ALLOWED_ORIGINS || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    return allowed.includes(o.origin);
  } catch {
    return false;
  }
}
