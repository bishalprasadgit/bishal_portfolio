import "server-only";

import { LlmError, type LlmClient } from "@/lib/assistant/llm";

const GEMINI_BASE_URL = "https://generativelanguage.googleapis.com/v1beta/models";
const REQUEST_TIMEOUT_MS = 15_000;

interface GeminiResponse {
  candidates?: {
    content?: { parts?: { text?: string }[] };
    finishReason?: string;
  }[];
  promptFeedback?: { blockReason?: string };
}

/**
 * Gemini adapter using the REST API directly (no SDK dependency).
 * The key is sent in a header, not the URL, so it never shows up in logs.
 */
export function createGeminiClient(options: { apiKey: string; model: string }): LlmClient {
  const url = `${GEMINI_BASE_URL}/${encodeURIComponent(options.model)}:generateContent`;

  return {
    async generateReply({ system, messages }) {
      let res: Response;
      try {
        res = await fetch(url, {
          method: "POST",
          headers: { "content-type": "application/json", "x-goog-api-key": options.apiKey },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: system }] },
            contents: messages.map((m) => ({
              role: m.role === "assistant" ? "model" : "user",
              parts: [{ text: m.content }],
            })),
            generationConfig: { temperature: 0.4, maxOutputTokens: 400 },
          }),
          signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
          cache: "no-store",
        });
      } catch (err) {
        throw new LlmError(`Gemini request failed: ${(err as Error).message}`, "unavailable");
      }

      if (!res.ok) {
        // Read a little of the body for server logs; never forward it to clients.
        const detail = (await res.text().catch(() => "")).slice(0, 300);
        throw new LlmError(`Gemini HTTP ${res.status}: ${detail}`, res.status === 429 ? "unavailable" : "upstream");
      }

      const data = (await res.json()) as GeminiResponse;

      if (data.promptFeedback?.blockReason) {
        throw new LlmError(`Prompt blocked: ${data.promptFeedback.blockReason}`, "blocked");
      }

      const candidate = data.candidates?.[0];
      const text = candidate?.content?.parts?.map((p) => p.text ?? "").join("").trim();

      if (!text) {
        throw new LlmError(`Empty response (finishReason: ${candidate?.finishReason ?? "unknown"})`, "blocked");
      }
      return text;
    },
  };
}
