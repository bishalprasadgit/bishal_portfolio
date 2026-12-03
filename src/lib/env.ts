import "server-only";

import { z } from "zod";

/**
 * Server-side environment, validated once on first use.
 * Parsed lazily (not at import time) so the site still builds and runs
 * without AI keys — the assistant simply reports that it's unavailable.
 */
const serverEnvSchema = z.object({
  GEMINI_API_KEY: z.string().min(1).optional(),
  GEMINI_MODEL: z.string().min(1).default("gemini-3.5-flash-lite"),
});

export type ServerEnv = z.infer<typeof serverEnvSchema>;

let cached: ServerEnv | undefined;

export function getServerEnv(): ServerEnv {
  if (!cached) {
    const parsed = serverEnvSchema.safeParse(process.env);
    if (!parsed.success) {
      // Fail loudly in logs, never leak details to clients.
      throw new Error(`Invalid server environment: ${z.prettifyError(parsed.error)}`);
    }
    cached = parsed.data;
  }
  return cached;
}
