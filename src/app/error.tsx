"use client";

import Link from "next/link";
import { useEffect } from "react";

import { Container } from "@/components/ui/Container";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

/**
 * Catches unexpected runtime errors in any page so visitors see a friendly
 * screen instead of a blank one. Details stay in the console/logs; only the
 * opaque digest is shown, which can be matched against server logs.
 */
export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Container className="flex flex-col items-start gap-4 py-32">
      <p className="font-mono text-sm text-accent">500: something broke</p>
      <h1 className="text-3xl font-semibold tracking-tight">This page hit an unexpected error.</h1>
      <p className="text-muted">Try again. If it keeps happening, the rest of the site should still work.</p>
      <div className="flex gap-3">
        <button
          type="button"
          onClick={reset}
          className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-bg hover:opacity-90"
        >
          Try again
        </button>
        <Link href="/" className="rounded-lg border border-border px-4 py-2 text-sm font-medium hover:border-accent/60">
          Go home
        </Link>
      </div>
      {error.digest ? <p className="font-mono text-xs text-muted">ref: {error.digest}</p> : null}
    </Container>
  );
}
