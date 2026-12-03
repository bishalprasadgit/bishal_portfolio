import { createGeminiClient } from "@/lib/assistant/gemini";
import { LlmError } from "@/lib/assistant/llm";
import { buildSystemInstruction } from "@/lib/assistant/prompt";
import { chatRequestSchema } from "@/lib/assistant/schema";
import { getServerEnv } from "@/lib/env";
import { createMemoryRateLimiter } from "@/lib/security/rate-limit";
import { getClientIp, isSameOrigin } from "@/lib/security/request";
import type { ChatResponseBody } from "@/types/assistant";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 8_000;

// Module scope: shared by all requests handled by this server instance.
const limiter = createMemoryRateLimiter([
  { limit: 6, windowMs: 60_000 }, // burst: 6 per minute
  { limit: 40, windowMs: 24 * 60 * 60_000 }, // daily cap per IP
]);

function json(body: ChatResponseBody, status: number, headers: Record<string, string> = {}) {
  return Response.json(body, {
    status,
    headers: { "cache-control": "no-store", ...headers },
  });
}

/**
 * POST /api/chat
 * Pipeline: origin check → rate limit → size + content-type check →
 * schema validation → LLM call → safe response. Each step fails closed.
 */
export async function POST(req: Request) {
  // 1. Only accept calls from this site's own pages.
  if (!isSameOrigin(req)) {
    return json({ error: "Forbidden." }, 403);
  }

  // 2. Rate limit before doing any expensive work.
  const { allowed, retryAfterSeconds } = limiter.check(getClientIp(req));
  if (!allowed) {
    return json(
      { error: "You're sending messages too quickly. Please wait a moment." },
      429,
      { "retry-after": String(retryAfterSeconds) },
    );
  }

  // 3. Basic request shape.
  if (!req.headers.get("content-type")?.includes("application/json")) {
    return json({ error: "Unsupported content type." }, 415);
  }
  const raw = await req.text();
  if (raw.length > MAX_BODY_BYTES) {
    return json({ error: "Message is too long." }, 413);
  }

  // 4. Strict schema validation.
  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(raw);
  } catch {
    return json({ error: "Invalid request." }, 400);
  }
  const parsed = chatRequestSchema.safeParse(parsedJson);
  if (!parsed.success) {
    return json({ error: "Invalid request." }, 400);
  }

  // 5. Configuration check — the site works without a key; only the assistant is off.
  const env = getServerEnv();
  if (!env.GEMINI_API_KEY) {
    return json({ error: "The assistant isn't configured right now. Please email Bishal instead." }, 503);
  }

  // 6. Call the model.
  try {
    const client = createGeminiClient({ apiKey: env.GEMINI_API_KEY, model: env.GEMINI_MODEL });
    const reply = await client.generateReply({
      system: buildSystemInstruction(),
      messages: parsed.data.messages,
    });
    return json({ reply }, 200);
  } catch (err) {
    // Log details server-side; return only a generic message.
    console.error("[api/chat]", err);
    if (err instanceof LlmError && err.kind === "blocked") {
      return json({ reply: "I can only answer questions about Bishal's work and experience." }, 200);
    }
    return json({ error: "The assistant is unavailable right now. Please try again shortly." }, 502);
  }
}
