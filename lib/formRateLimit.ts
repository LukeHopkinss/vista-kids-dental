import { createHmac } from "node:crypto";
import { isIP } from "node:net";

const maxSubmissions = 5;
const windowSeconds = 10 * 60;
const maxLocalClients = 10_000;
const localCounts = new Map<string, number>();
let localWindowEndsAt = 0;

// Track the count and expiry atomically across server instances.
const redisLimit = `
  local count = redis.call("INCR", KEYS[1])
  if count == 1 then
    redis.call("EXPIRE", KEYS[1], ARGV[1])
  end
  if count > tonumber(ARGV[2]) then
    return math.max(1, redis.call("TTL", KEYS[1]))
  end
  return 0
`;

function checkLocalLimit(key: string): number {
  const now = Date.now();
  if (now >= localWindowEndsAt) {
    localCounts.clear();
    localWindowEndsAt = now + windowSeconds * 1000;
  }

  const count = localCounts.get(key) ?? 0;
  if (count >= maxSubmissions || (count === 0 && localCounts.size >= maxLocalClients)) {
    return Math.ceil((localWindowEndsAt - now) / 1000);
  }
  localCounts.set(key, count + 1);
  return 0;
}

async function checkSharedLimit(url: string, token: string, form: string, ip: string) {
  const client = createHmac("sha256", token).update(ip).digest("hex");
  const environment = process.env.VERCEL_ENV || "local";
  const key = `vista-kids-dental:forms:${environment}:${form}:${client}`;
  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(["EVAL", redisLimit, 1, key, windowSeconds, maxSubmissions]),
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(1500),
  });
  if (!response.ok) throw new Error("Rate limit store request failed");

  const { result } = await response.json();
  if (typeof result !== "number" || !Number.isInteger(result) || result < 0) {
    throw new Error("Invalid rate limit result");
  }
  return result;
}

export async function limitFormSubmission(req: Request, form: "contact" | "appointments") {
  // Only use the client IP header when Vercel is responsible for setting it.
  const forwardedIp = process.env.VERCEL === "1" ? req.headers.get("x-vercel-forwarded-for")?.trim() : undefined;
  const ip = forwardedIp && isIP(forwardedIp) ? forwardedIp : "unknown";
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  let retryAfter: number;
  try {
    retryAfter = url && token
      ? await checkSharedLimit(url, token, form, ip)
      : checkLocalLimit(`${form}:${ip}`);
  } catch {
    // Keep accepting legitimate requests under a local limit if Redis is unavailable.
    console.warn("Form rate limit store unavailable");
    retryAfter = checkLocalLimit(`${form}:${ip}`);
  }

  if (retryAfter === 0) return null;

  return new Response("Too many form submissions. Please wait a few minutes and try again.", {
    status: 429,
    headers: {
      "Cache-Control": "no-store",
      "Retry-After": String(retryAfter),
    },
  });
}
