import { ArchiveProjectCard } from "@/components/projects/ArchiveProjectCard";
import { FeaturedProjectCard } from "@/components/projects/FeaturedProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Project } from "@/types/content";

/**
 * Presentational sections shared by the home page and /projects.
 * They receive data as props — pages decide what to fetch, sections only render.
 */

export function FeaturedProjects({ projects, eyebrow = "01 / selected work" }: { projects: Project[]; eyebrow?: string }) {
  return (
    <section aria-labelledby="featured-title">
      <SectionHeading
        id="featured-title"
        eyebrow={eyebrow}
        title="Featured case studies"
        description="Operations problems I turned into products, plus the engineering behind them: the problem, how I designed it, how it was rolled out, and the trade-offs."
      />
      <ul className="grid gap-4 sm:grid-cols-2">
        {projects.map((project, i) => (
          <li key={project.slug}>
            <FeaturedProjectCard project={project} position={i + 1} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ArchiveProjects({ projects, eyebrow = "02 / more work" }: { projects: Project[]; eyebrow?: string }) {
  return (
    <section aria-labelledby="archive-title">
      <SectionHeading
        id="archive-title"
        eyebrow={eyebrow}
        title="Client work & other builds"
        description="Production sites for clients, a published mobile app, and projects I built to learn."
      />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <li key={project.slug}>
            <ArchiveProjectCard project={project} />
          </li>
        ))}
      </ul>
    </section>
  );
}
