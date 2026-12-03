/** Shared between the chat UI and the API route (types only — no runtime code). */

export type ChatRole = "user" | "assistant";

export interface ChatMessage {
  role: ChatRole;
  content: string;
}

export interface ChatRequestBody {
  messages: ChatMessage[];
}

export type ChatResponseBody = { reply: string } | { error: string };

export const CHAT_LIMITS = {
  /** Max characters in a single message. */
  maxMessageLength: 500,
  /** Max messages of history sent per request. */
  maxHistory: 10,
} as const;
