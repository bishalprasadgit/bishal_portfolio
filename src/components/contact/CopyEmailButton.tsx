"use client";

import { useEffect, useRef, useState } from "react";

interface CopyEmailButtonProps {
  email: string;
}

type Status = "idle" | "copied" | "failed";

/**
 * The one contact option that always works: copy the address.
 * If the Clipboard API is blocked, the email stays visible and selectable.
 */
export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [status, setStatus] = useState<Status>("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), 2500);
  }

  const label = status === "copied" ? "Copied ✓" : status === "failed" ? "Select & copy manually" : "Copy email";

  return (
    <div className="flex flex-wrap items-center gap-3">
      <code className="rounded-lg border border-border bg-surface-2 px-3 py-2 font-mono text-sm select-all">
        {email}
      </code>
      <button
        type="button"
        onClick={() => void copy()}
        className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-bg transition-opacity hover:opacity-90"
      >
        {label}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {status === "copied" ? "Email address copied to clipboard" : ""}
      </span>
    </div>
  );
}
