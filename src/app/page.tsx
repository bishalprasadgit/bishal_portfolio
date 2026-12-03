import Link from "next/link";

import { AskAssistant } from "@/components/assistant/AskAssistant";
import { ContactSection } from "@/components/contact/ContactSection";
import { ApproachSection } from "@/components/home/ApproachSection";
import { Hero } from "@/components/home/Hero";
import { ArchiveProjects, FeaturedProjects } from "@/components/projects/ProjectSections";
import { PersonJsonLd } from "@/components/seo/PersonJsonLd";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getApproach, getArchiveProjects, getFeaturedProjects, getProfile } from "@/lib/content";

const ARCHIVE_PREVIEW_COUNT = 3;

export default function HomePage() {
  const profile = getProfile();
  const featured = getFeaturedProjects();
  const archive = getArchiveProjects();

  return (
    <>
      <PersonJsonLd profile={profile} />
      <Hero profile={profile} />

      <Container className="flex flex-col gap-24">
        <ApproachSection steps={getApproach()} eyebrow="01 / how i work" />

        <FeaturedProjects projects={featured} eyebrow="02 / selected work" />

        <section id="ask" aria-labelledby="ask-title" className="scroll-mt-24">
          <SectionHeading
            id="ask-title"
            eyebrow="03 / ask my ai"
            title="Skip the scrolling, just ask"
            description="An AI assistant that answers from this site's content: my experience, projects and skills."
          />
          <AskAssistant />
        </section>

        <div>
          <ArchiveProjects projects={archive.slice(0, ARCHIVE_PREVIEW_COUNT)} eyebrow="04 / more work" />
          {archive.length > ARCHIVE_PREVIEW_COUNT ? (
            <Link
              href="/projects"
              className="mt-8 inline-flex font-mono text-sm text-muted transition-colors hover:text-accent"
            >
              See all {archive.length} projects →
            </Link>
          ) : null}
        </div>

        <ContactSection profile={profile} eyebrow="05 / contact" />
      </Container>
    </>
  );
}
