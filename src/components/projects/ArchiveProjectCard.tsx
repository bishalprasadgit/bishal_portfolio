import Image from "next/image";

import { TechList } from "@/components/ui/TechList";
import type { Project } from "@/types/content";

interface ArchiveProjectCardProps {
  project: Project;
}

/** Compact card; links straight to the live project when there is one. */
export function ArchiveProjectCard({ project }: ArchiveProjectCardProps) {
  const live = project.links.live;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface transition-colors hover:border-accent/50">
      <div className="relative aspect-[16/9] border-b border-border bg-surface-2">
        {project.image ? (
          <Image
            src={project.image}
            alt={`Screenshot of ${project.title}`}
            fill
            sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-top opacity-80 transition-opacity group-hover:opacity-100"
          />
        ) : (
          <div className="flex h-full items-center justify-center font-mono text-xs text-muted" aria-hidden="true">
            {project.category}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-medium">
            {live ? (
              <a
                href={live}
                target="_blank"
                rel="noopener noreferrer"
                className="after:absolute after:inset-0 focus-visible:outline-none"
              >
                {project.title}
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            ) : (
              project.title
            )}
          </h3>
          {live ? (
            <span aria-hidden="true" className="font-mono text-sm text-muted group-hover:text-accent">
              ↗
            </span>
          ) : null}
        </div>
        <p className="mt-1 flex-1 text-sm text-muted">{project.summary}</p>
        <div className="mt-4">
          <TechList items={project.stack} max={3} />
        </div>
      </div>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-xl ring-accent group-has-[a:focus-visible]:ring-2"
      />
    </article>
  );
}
