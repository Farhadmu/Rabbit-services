import crypto from "node:crypto";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const ID_ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";

export function generateUniqueBookingId(): string {
  const bytes = crypto.randomBytes(6);
  let suffix = "";
  for (let i = 0; i < bytes.length; i++) {
    suffix += ID_ALPHABET[bytes[i] % ID_ALPHABET.length];
  }
  return `RS-${suffix}`;
}

export function generateEventId(): string {
  return `EVT-${crypto.randomBytes(6).toString("hex").toUpperCase()}`;
}

function getTrackingPepper(): string {
  const pepper = process.env.TRACKING_SECRET_PEPPER?.trim();
  if (pepper) return pepper;
  if (process.env.NODE_ENV === "production") {
    throw new Error("TRACKING_SECRET_PEPPER must be configured in production.");
  }
  return "dev-only-tracking-pepper-not-for-production";
}

export function hashTrackingSecret(bookingId: string, normalizedPhone: string): string {
  const pepper = getTrackingPepper();
  return crypto
    .createHmac("sha256", pepper)
    .update(`${bookingId.toUpperCase()}:${normalizedPhone}`)
    .digest("hex");
}

export function verifyTrackingSecret(
  bookingId: string,
  normalizedPhone: string,
  storedHash: string
): boolean {
  const candidate = hashTrackingSecret(bookingId, normalizedPhone);
  const a = Buffer.from(candidate, "hex");
  const b = Buffer.from(storedHash, "hex");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

/**
 * Extract client IP safely: prefer x-real-ip, then the LAST entry of x-forwarded-for, else "unknown".
 */
export function getClientIp(req: { headers: { get(name: string): string | null } }): string {
  const realIp = req.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  const xff = req.headers.get("x-forwarded-for");
  if (xff) {
    const parts = xff
      .split(",")
      .map((p) => p.trim())
      .filter(Boolean);
    if (parts.length > 0) {
      return parts[parts.length - 1];
    }
  }

  return "unknown";
}

// --- Rate Limiting (Upstash Redis when configured, pruned in-memory fallback otherwise) ---
const rateLimitMap = new Map<string, { timestamps: number[]; windowMs: number }>();
let warnedInMemoryProd = false;
const upstashLimiters = new Map<string, Ratelimit>();

function getUpstashRatelimit(maxRequests: number, windowMs: number): Ratelimit | null {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!url || !token) return null;

  const cacheKey = `${maxRequests}:${windowMs}`;
  const existing = upstashLimiters.get(cacheKey);
  if (existing) return existing;

  const redis = new Redis({ url, token });
  const seconds = Math.max(1, Math.ceil(windowMs / 1000));
  const limiter = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(maxRequests, `${seconds} s`),
    prefix: "rabbit-rl",
  });
  upstashLimiters.set(cacheKey, limiter);
  return limiter;
}

function pruneExpiredKeys(now: number) {
  for (const [key, entry] of rateLimitMap.entries()) {
    const active = entry.timestamps.filter((t) => now - t < entry.windowMs);
    if (active.length === 0) {
      rateLimitMap.delete(key);
    } else if (active.length !== entry.timestamps.length) {
      rateLimitMap.set(key, { timestamps: active, windowMs: entry.windowMs });
    }
  }
}

export async function checkRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number,
  options?: { peekOnly?: boolean }
): Promise<{ allowed: boolean; retryAfterSec: number }> {
  const upstash = getUpstashRatelimit(maxRequests, windowMs);
  if (upstash) {
    if (options?.peekOnly) {
      const rem = await upstash.getRemaining(key);
      if (rem.remaining <= 0) {
        const retryAfterSec = Math.max(1, Math.ceil((rem.reset - Date.now()) / 1000));
        return { allowed: false, retryAfterSec };
      }
      return { allowed: true, retryAfterSec: 0 };
    }
    const res = await upstash.limit(key);
    if (!res.success) {
      const retryAfterSec = Math.max(1, Math.ceil((res.reset - Date.now()) / 1000));
      return { allowed: false, retryAfterSec };
    }
    return { allowed: true, retryAfterSec: 0 };
  }

  if (process.env.NODE_ENV === "production" && !warnedInMemoryProd) {
    warnedInMemoryProd = true;
    console.warn(
      "[rate-limit] UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN not set; using in-memory rate limiter in production."
    );
  }

  const now = Date.now();
  pruneExpiredKeys(now);

  const entry = rateLimitMap.get(key);
  const timestamps = entry ? entry.timestamps.filter((t) => now - t < windowMs) : [];

  if (timestamps.length >= maxRequests) {
    const oldest = timestamps[0];
    const retryAfterSec = Math.max(1, Math.ceil((windowMs - (now - oldest)) / 1000));
    rateLimitMap.set(key, { timestamps, windowMs });
    return { allowed: false, retryAfterSec };
  }

  if (!options?.peekOnly) {
    timestamps.push(now);
    rateLimitMap.set(key, { timestamps, windowMs });
  }

  return { allowed: true, retryAfterSec: 0 };
}
