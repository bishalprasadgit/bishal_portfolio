import "server-only";

/**
 * Best-effort client IP for rate limiting. Hosts set different headers;
 * the first entry of x-forwarded-for is the original client.
 */
export function getClientIp(req: Request): string {
  const h = req.headers;
  return (
    h.get("x-nf-client-connection-ip") ?? // Netlify
    h.get("x-real-ip") ??
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown"
  );
}

/**
 * Rejects cross-site calls: browsers always send Origin on POST,
 * so a missing or foreign origin means the request didn't come from this site.
 */
export function isSameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}
