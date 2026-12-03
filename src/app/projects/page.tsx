import type { Metadata } from "next";

import { ArchiveProjects, FeaturedProjects } from "@/components/projects/ProjectSections";
import { Container } from "@/components/ui/Container";
import { getArchiveProjects, getFeaturedProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description: "Case studies and projects by Bishal Prasad — backend systems, full-stack apps, AI and client work.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <Container className="flex flex-col gap-24 py-20">
      <header className="max-w-2xl">
        <p className="font-mono text-xs tracking-wider text-accent uppercase">~/projects</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight">Things I&apos;ve built</h1>
        <p className="mt-4 text-lg text-muted">
          Start with the case studies — they show how I think about systems. The rest is client work and builds
          from along the way.
        </p>
      </header>

      <FeaturedProjects projects={getFeaturedProjects()} />
      <ArchiveProjects projects={getArchiveProjects()} />
    </Container>
  );
}
