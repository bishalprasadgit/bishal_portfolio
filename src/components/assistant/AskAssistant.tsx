"use client";

import { useEffect, useRef, useState } from "react";

import { CHAT_LIMITS, type ChatMessage, type ChatResponseBody } from "@/types/assistant";

const SUGGESTIONS = [
  "What ops problems has he solved with software?",
  "How does he roll out a new tool to the ops team?",
  "Tell me about Nexus.",
  "How can I contact him?",
];

/**
 * Chat UI only — no secrets, no model logic. It talks to /api/chat and
 * renders replies as plain text (React escapes it, so no HTML injection).
 */
export function AskAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  // Keep the latest message in view.
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, pending]);

  // Cancel any in-flight request if the component unmounts.
  useEffect(() => () => abortRef.current?.abort(), []);

  async function send(text: string) {
    const content = text.trim().slice(0, CHAT_LIMITS.maxMessageLength);
    if (!content || pending) return;

    const history: ChatMessage[] = [...messages, { role: "user", content }];
    setMessages(history);
    setInput("");
    setError(null);
    setPending(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: history.slice(-CHAT_LIMITS.maxHistory) }),
        signal: controller.signal,
      });
      const data = (await res.json()) as ChatResponseBody;
      if ("reply" in data) {
        setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
      } else {
        setError(data.error);
      }
    } catch (err) {
      if ((err as Error).name !== "AbortError") setError("Couldn't reach the assistant. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface">
      <div
        ref={scrollRef}
        className="flex max-h-[420px] min-h-[220px] flex-col gap-4 overflow-y-auto p-5"
        role="log"
        aria-live="polite"
        aria-label="Conversation"
      >
        {messages.length === 0 ? (
          <div>
            <p className="text-sm text-muted">
              Ask anything about Bishal&apos;s experience, projects or skills. Try one of these:
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <li key={s}>
                  <button
                    type="button"
                    onClick={() => void send(s)}
                    className="rounded-full border border-border px-3 py-1.5 text-sm text-muted transition-colors hover:border-accent/60 hover:text-text"
                  >
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          messages.map((m, i) => (
            <div key={i} className={m.role === "user" ? "self-end" : "self-start"}>
              <p className="sr-only">{m.role === "user" ? "You said:" : "Assistant said:"}</p>
              <p
                className={`max-w-[85ch] rounded-lg px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                  m.role === "user" ? "bg-accent-soft text-text" : "bg-surface-2 text-text"
                }`}
              >
                {m.content}
              </p>
            </div>
          ))
        )}
        {pending ? (
          <p className="self-start font-mono text-sm text-muted" aria-label="Assistant is typing">
            <span className="animate-pulse">thinking…</span>
          </p>
        ) : null}
      </div>

      {error ? (
        <p role="alert" className="border-t border-border px-5 py-2 text-sm text-red-400">
          {error}
        </p>
      ) : null}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          void send(input);
        }}
        className="flex items-center gap-3 border-t border-border p-3"
      >
        <label htmlFor="assistant-input" className="sr-only">
          Your question
        </label>
        <span aria-hidden="true" className="pl-2 font-mono text-accent">
          &gt;
        </span>
        <input
          id="assistant-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          maxLength={CHAT_LIMITS.maxMessageLength}
          placeholder="Ask about Bishal's work…"
          autoComplete="off"
          className="h-10 flex-1 bg-transparent text-sm outline-none placeholder:text-muted"
        />
        <button
          type="submit"
          disabled={pending || !input.trim()}
          className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-bg transition-opacity hover:opacity-90 disabled:opacity-40"
        >
          Ask
        </button>
      </form>

      <p className="border-t border-border px-5 py-2 text-xs text-muted">
        AI answers can be wrong. Questions are processed by Google Gemini — please don&apos;t share personal
        information.
      </p>
    </div>
  );
}
