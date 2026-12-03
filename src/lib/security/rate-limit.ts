import "server-only";

export interface RateLimitResult {
  allowed: boolean;
  /** Seconds until the caller may retry (0 when allowed). */
  retryAfterSeconds: number;
}

/**
 * Interface first: the route depends on this, so the in-memory version
 * below can be swapped for a Redis-backed one (e.g. Upstash) without
 * touching route code.
 */
export interface RateLimiter {
  check(key: string): RateLimitResult;
}

interface Rule {
  limit: number;
  windowMs: number;
}

/**
 * Sliding-window limiter kept in process memory.
 *
 * Limitation (deliberate, documented): on serverless hosts every instance
 * has its own memory, so limits are per instance, not global. That is fine
 * for a portfolio; use a shared store if traffic or abuse grows.
 */
export function createMemoryRateLimiter(rules: Rule[], maxKeys = 10_000): RateLimiter {
  const hits = new Map<string, number[]>();
  const longestWindow = Math.max(...rules.map((r) => r.windowMs));

  return {
    check(key) {
      const now = Date.now();
      const timestamps = (hits.get(key) ?? []).filter((t) => now - t < longestWindow);

      for (const rule of rules) {
        const inWindow = timestamps.filter((t) => now - t < rule.windowMs);
        if (inWindow.length >= rule.limit) {
          const oldest = inWindow[0] ?? now;
          hits.set(key, timestamps);
          return { allowed: false, retryAfterSeconds: Math.ceil((rule.windowMs - (now - oldest)) / 1000) };
        }
      }

      timestamps.push(now);
      hits.set(key, timestamps);

      // Bound memory: drop the oldest keys if the map grows too large.
      if (hits.size > maxKeys) {
        const firstKey = hits.keys().next().value;
        if (firstKey !== undefined) hits.delete(firstKey);
      }
      return { allowed: true, retryAfterSeconds: 0 };
    },
  };
}
