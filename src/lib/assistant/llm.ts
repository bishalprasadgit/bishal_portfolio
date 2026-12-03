import "server-only";

import type { ChatMessage } from "@/types/assistant";

/**
 * Provider-agnostic interface. The API route depends on this, not on Gemini,
 * so switching to OpenAI (or anything else) means adding one adapter file.
 */
export interface LlmClient {
  generateReply(input: { system: string; messages: ChatMessage[] }): Promise<string>;
}

/** Thrown for any upstream/provider failure. Message is for logs only. */
export class LlmError extends Error {
  constructor(
    message: string,
    readonly kind: "unavailable" | "blocked" | "upstream",
  ) {
    super(message);
    this.name = "LlmError";
  }
}
