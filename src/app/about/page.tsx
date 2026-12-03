import type { Metadata } from "next";
import Image from "next/image";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechList } from "@/components/ui/TechList";
import { getExperience, getProfile, getSkills } from "@/lib/content";
import { formatDuration, formatRange } from "@/lib/format";

export const metadata: Metadata = {
  title: "About",
  description: "About Bishal Prasad — background, experience, skills and how this site is built.",
  alternates: { canonical: "/about" },
};

const BUILT_WITH = [
  { label: "Framework", value: "Next.js App Router, React Server Components, TypeScript (strict)" },
  { label: "Styling", value: "Tailwind CSS v4 with design tokens" },
  { label: "Content", value: "Typed data files behind a server-only access layer, validated at build time" },
  { label: "AI assistant", value: "Gemini, called from a server route with validation, rate limiting and origin checks" },
  { label: "Security", value: "Content-Security-Policy, HSTS and hardened headers; secrets never reach the browser" },
  { label: "Delivery", value: "GitHub Actions CI (lint, type-check, build) · Docker image · Netlify" },
];

export default function AboutPage() {
  const profile = getProfile();
  const experience = getExperience();
  const skills = getSkills();

  return (
    <Container className="flex flex-col gap-24 py-20">
      {/* Intro */}
      <section className="grid items-start gap-10 md:grid-cols-[1fr_280px]" aria-labelledby="about-title">
        <div className="max-w-2xl">
          <p className="font-mono text-xs tracking-wider text-accent uppercase">~/about</p>
          <h1 id="about-title" className="mt-2 text-4xl font-semibold tracking-tight">
            Engineering for the people who run operations.
          </h1>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
            {profile.bio.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>
        </div>
        <figure className="overflow-hidden rounded-2xl border border-border bg-surface">
          <Image
            src={profile.portrait}
            alt={`${profile.firstName} ${profile.lastName} at the Victoria Memorial, Kolkata`}
            width={900}
            height={1201}
            sizes="(min-width: 768px) 280px, 100vw"
            priority
            className="aspect-[3/4] w-full object-cover"
          />
          <figcaption className="border-t border-border px-4 py-2 font-mono text-xs text-muted">
            📍 Victoria Memorial, Kolkata
          </figcaption>
        </figure>
      </section>

      {/* Experience */}
      <section aria-labelledby="experience-title">
        <SectionHeading id="experience-title" eyebrow="01 / experience" title="Where I've worked" />
        <ol className="relative space-y-10 border-l border-border pl-8">
          {experience.map((job) => (
            <li key={job.id} className="relative">
              <span
                aria-hidden="true"
                className="absolute top-1.5 -left-[37px] h-2.5 w-2.5 rounded-full border-2 border-bg bg-accent"
              />
              <p className="font-mono text-xs text-muted">
                {formatRange(job.start, job.end)}
                {job.end ? ` · ${formatDuration(job.start, job.end)}` : ""}
              </p>
              <h3 className="mt-1 text-lg font-semibold">
                {job.role} <span className="text-muted">· {job.company}</span>
              </h3>
              <p className="text-sm text-muted">
                {[job.employmentType, job.location, job.workMode].filter(Boolean).join(" · ")}
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-muted marker:text-accent">
                {job.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <div className="mt-4">
                <TechList items={job.tech} />
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Skills */}
      <section aria-labelledby="skills-title">
        <SectionHeading id="skills-title" eyebrow="02 / toolkit" title="What I work with" />
        <dl className="grid gap-4 sm:grid-cols-2">
          {skills.map((group) => (
            <div key={group.category} className="rounded-xl border border-border bg-surface p-5">
              <dt className="font-mono text-xs tracking-wider text-accent uppercase">{group.category}</dt>
              <dd className="mt-3">
                <TechList items={group.skills} />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* How this site is built */}
      <section aria-labelledby="colophon-title">
        <SectionHeading
          id="colophon-title"
          eyebrow="03 / under the hood"
          title="How this site is built"
          description="This portfolio is a small production system in itself."
        />
        <dl className="divide-y divide-border rounded-xl border border-border bg-surface">
          {BUILT_WITH.map((row) => (
            <div key={row.label} className="grid gap-1 p-4 sm:grid-cols-[160px_1fr] sm:gap-4">
              <dt className="font-mono text-xs text-muted">{row.label}</dt>
              <dd className="text-sm">{row.value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </Container>
  );
}
