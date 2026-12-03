import Link from "next/link";

import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container className="flex flex-col items-start gap-4 py-32">
      <p className="font-mono text-sm text-accent">404 — route not found</p>
      <h1 className="text-3xl font-semibold tracking-tight">This page doesn&apos;t exist (yet).</h1>
      <p className="text-muted">
        Try the command menu — press <kbd className="rounded border border-border px-1.5 font-mono text-xs">/</kbd> —
        or head back home.
      </p>
      <Link href="/" className="font-mono text-sm text-muted hover:text-accent">
        ← cd ~
      </Link>
    </Container>
  );
}
