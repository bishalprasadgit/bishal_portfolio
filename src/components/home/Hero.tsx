import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/ui/Container";
import type { Profile } from "@/types/content";

interface HeroProps {
  profile: Profile;
}

/**
 * Left: who you are in one sentence + clear calls to action.
 * Right: a "whoami" card that shows the same facts the way an engineer would —
 * memorable without needing animation.
 */
export function Hero({ profile }: HeroProps) {
  const fullName = `${profile.firstName} ${profile.lastName}`;

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      {/* Subtle grid backdrop — decorative only. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] [background-size:48px_48px] opacity-30 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)]"
      />

      <Container className="relative grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <Image
              src={profile.avatar}
              alt={fullName}
              width={56}
              height={56}
              priority
              className="h-14 w-14 rounded-full border-2 border-accent/60 object-cover"
            />
            <p className="font-mono text-sm text-muted">
              {profile.title} · {profile.location}
            </p>
          </div>

          <h1 id="hero-title" className="mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            Hi, I&apos;m {profile.firstName}.{" "}
            <span className="text-muted">I build the tools operations teams run on.</span>
          </h1>

          <p className="mt-5 max-w-xl text-lg text-pretty text-muted">{profile.tagline}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/projects"
              className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-bg transition-opacity hover:opacity-90"
            >
              View my work
            </Link>
            <a
              href="#ask"
              className="rounded-lg border border-accent/50 px-4 py-2 text-sm font-medium text-accent transition-colors hover:bg-accent-soft"
            >
              Ask my AI
            </a>
            <a
              href="#contact"
              className="rounded-lg border border-border px-4 py-2 text-sm font-medium transition-colors hover:border-accent/60"
            >
              Get in touch
            </a>
            {profile.resumeUrl ? (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg px-4 py-2 text-sm font-medium text-muted transition-colors hover:text-text"
              >
                Resume ↗
              </a>
            ) : null}
          </div>
        </div>

        <WhoAmICard profile={profile} />
      </Container>
    </section>
  );
}

function WhoAmICard({ profile }: HeroProps) {
  const rows: [string, string][] = [
    ["name", `${profile.firstName} ${profile.lastName}`],
    ["role", `${profile.title} (SDE)`],
    ["based", profile.location],
  ];

  return (
    <figure className="rounded-xl border border-border bg-surface font-mono text-sm shadow-2xl shadow-black/40">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-border" />
        <span className="h-2.5 w-2.5 rounded-full bg-border" />
        <span className="h-2.5 w-2.5 rounded-full bg-border" />
        <span className="ml-2 text-xs text-muted">whoami.json</span>
      </div>
      <figcaption className="sr-only">Summary of {profile.firstName}&apos;s profile</figcaption>
      <pre className="overflow-x-auto p-5 leading-relaxed">
        <code>
          <span className="text-muted">{"{"}</span>
          {"\n"}
          {rows.map(([key, value]) => (
            <span key={key}>
              {"  "}
              <span className="text-accent">&quot;{key}&quot;</span>
              <span className="text-muted">: </span>
              <span>&quot;{value}&quot;</span>
              <span className="text-muted">,</span>
              {"\n"}
            </span>
          ))}
          {"  "}
          <span className="text-accent">&quot;focus&quot;</span>
          <span className="text-muted">: [</span>
          {"\n"}
          {profile.focusAreas.map((area, i) => (
            <span key={area}>
              {"    "}&quot;{area}&quot;
              <span className="text-muted">{i < profile.focusAreas.length - 1 ? "," : ""}</span>
              {"\n"}
            </span>
          ))}
          {"  "}
          <span className="text-muted">],</span>
          {"\n  "}
          <span className="text-accent">&quot;open_to_work&quot;</span>
          <span className="text-muted">: </span>
          <span className="text-accent">{String(profile.openToWork)}</span>
          {"\n"}
          <span className="text-muted">{"}"}</span>
        </code>
      </pre>
    </figure>
  );
}
