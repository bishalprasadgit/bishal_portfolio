import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";

import { CaseStudySection } from "@/components/projects/CaseStudySection";
import { Container } from "@/components/ui/Container";
import { TechList } from "@/components/ui/TechList";
import { getFeaturedProjectSlugs, getFeaturedProjects, getProjectBySlug } from "@/lib/content";
import type { CaseStudy } from "@/types/content";

/**
 * Ordered case-study sections. Optional sections (rollout, outcome, learnings)
 * are simply left out when empty, and numbering adjusts automatically.
 */
function buildSections(cs: CaseStudy): { title: string; content: ReactNode }[] {
  const sections: { title: string; content: ReactNode | null }[] = [
    { title: "The problem", content: <p>{cs.problem}</p> },
    {
      title: "Approach",
      content: (
        <ul className="list-disc space-y-2 pl-5 marker:text-accent">
          {cs.approach.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ul>
      ),
    },
    {
      title: "Architecture",
      content: (
        <ol className="space-y-3">
          {cs.architecture.map((layer, i) => (
            <li key={layer} className="flex gap-4 rounded-lg border border-border bg-surface p-4">
              <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
              <span>{layer}</span>
            </li>
          ))}
        </ol>
      ),
    },
    {
      title: "Key decisions",
      content: (
        <dl className="space-y-6">
          {cs.decisions.map((d) => (
            <div key={d.title} className="border-l-2 border-accent/60 pl-4">
              <dt className="font-medium text-text">{d.title}</dt>
              <dd className="mt-1">{d.detail}</dd>
            </div>
          ))}
        </dl>
      ),
    },
    {
      title: "Rollout & adoption",
      content: cs.rollout?.length ? (
        <ol className="space-y-3">
          {cs.rollout.map((step) => (
            <li key={step} className="flex gap-3">
              <span aria-hidden="true" className="mt-0.5 font-mono text-accent">
                ✓
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      ) : null,
    },
    { title: "Outcome", content: cs.outcome ? <p>{cs.outcome}</p> : null },
    {
      title: "What I'd do differently",
      content: cs.learnings?.length ? (
        <ul className="list-disc space-y-2 pl-5 marker:text-accent">
          {cs.learnings.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      ) : null,
    },
  ];
  return sections.filter((s): s is { title: string; content: ReactNode } => s.content !== null);
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Only featured projects have pages; every other slug is a 404 at build time.
export const dynamicParams = false;

export function generateStaticParams() {
  return getFeaturedProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title: project.title, description: project.summary, type: "article" },
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project || project.tier !== "featured" || !project.caseStudy) notFound();

  const { caseStudy } = project;

  // Previous / next navigation between case studies.
  const featured = getFeaturedProjects();
  const index = featured.findIndex((p) => p.slug === project.slug);
  const next = featured[(index + 1) % featured.length];

  return (
    <Container className="py-16">
      <Link href="/projects" className="font-mono text-sm text-muted transition-colors hover:text-accent">
        ← all projects
      </Link>

      <article className="mt-8">
        <header className="max-w-3xl border-b border-border pb-10">
          <p className="font-mono text-xs tracking-wider text-accent uppercase">
            Case study · {project.category}
            {project.confidential ? " · internal tool" : ""}
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{project.title}</h1>
          <p className="mt-5 text-lg text-muted">{project.summary}</p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <TechList items={project.stack} />
          </div>

          {project.links.live || project.links.source ? (
            <div className="mt-6 flex flex-wrap gap-3">
              {project.links.live ? (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-bg hover:opacity-90"
                >
                  Live site ↗
                </a>
              ) : null}
              {project.links.source ? (
                <a
                  href={project.links.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-border px-4 py-2 text-sm font-medium hover:border-accent/60"
                >
                  Source ↗
                </a>
              ) : null}
            </div>
          ) : null}

          {project.confidential ? (
            <p className="mt-6 rounded-lg border border-border bg-surface p-4 text-sm text-muted">
              This is an internal tool, so there are no screenshots or code. The write-up covers the problem and
              the engineering decisions only.
            </p>
          ) : null}
        </header>

        <div className="mt-12 flex max-w-3xl flex-col gap-14">
          {buildSections(caseStudy).map((section, i) => (
            <CaseStudySection key={section.title} number={String(i + 1).padStart(2, "0")} title={section.title}>
              {section.content}
            </CaseStudySection>
          ))}
        </div>
      </article>

      {next && next.slug !== project.slug ? (
        <nav aria-label="Next case study" className="mt-20 border-t border-border pt-8">
          <Link href={`/projects/${next.slug}`} className="group inline-flex flex-col">
            <span className="font-mono text-xs text-muted">next case study</span>
            <span className="mt-1 text-xl font-semibold transition-colors group-hover:text-accent">
              {next.title} →
            </span>
          </Link>
        </nav>
      ) : null}
    </Container>
  );
}
