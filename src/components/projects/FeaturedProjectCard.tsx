import Link from "next/link";

import { TechList } from "@/components/ui/TechList";
import type { Project } from "@/types/content";

interface FeaturedProjectCardProps {
  project: Project;
  /** Display position, shown as 01, 02… */
  position: number;
}

/**
 * Text-first card: the story (problem → system) matters more than a screenshot
 * for backend and confidential work. The whole card is one link target.
 */
export function FeaturedProjectCard({ project, position }: FeaturedProjectCardProps) {
  return (
    <article className="group relative flex h-full flex-col rounded-xl border border-border bg-surface p-6 transition-colors hover:border-accent/50">
      <div className="flex items-center justify-between font-mono text-xs text-muted">
        <span>{String(position).padStart(2, "0")}</span>
        <span className="flex items-center gap-2">
          {project.confidential ? (
            <span className="rounded border border-border px-1.5 py-0.5">internal</span>
          ) : null}
          {project.category}
        </span>
      </div>

      <h3 className="mt-4 text-lg font-semibold tracking-tight">
        <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
          {project.title}
        </Link>
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{project.summary}</p>

      <div className="mt-6 flex items-end justify-between gap-4">
        <TechList items={project.stack} max={4} />
        <span
          aria-hidden="true"
          className="shrink-0 font-mono text-sm text-muted transition-all group-hover:translate-x-0.5 group-hover:text-accent"
        >
          →
        </span>
      </div>

      {/* Keyboard focus ring for the stretched link. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-xl ring-accent group-has-[a:focus-visible]:ring-2"
      />
    </article>
  );
}
