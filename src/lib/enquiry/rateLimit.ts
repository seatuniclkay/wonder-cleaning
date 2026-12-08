import "server-only";
import { rateLimitConfig } from "./config";

/**
 * Simple sliding-window limit per visitor IP, kept in server memory. It stops one visitor
 * flooding the inbox; on multi-instance hosting each instance keeps its own count.
 */
const hits = new Map<string, number[]>();

export function isRateLimited(key: string): boolean {
  const { max, windowMs } = rateLimitConfig();
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);

  if (recent.length >= max) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);

  // Drop stale entries occasionally so the map can't grow without bound.
  if (hits.size > 5_000) {
    for (const [k, times] of hits) if (times.every((t) => now - t >= windowMs)) hits.delete(k);
  }
  return false;
}
