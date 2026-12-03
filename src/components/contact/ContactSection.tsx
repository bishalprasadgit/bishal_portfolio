import { CopyEmailButton } from "@/components/contact/CopyEmailButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { gmailComposeUrl, mailtoUrl } from "@/lib/contact";
import type { Profile } from "@/types/content";

interface ContactSectionProps {
  profile: Profile;
  eyebrow: string;
}

/**
 * Several ways to reach out, because a bare mailto: link silently does
 * nothing on machines without a configured email app.
 */
export function ContactSection({ profile, eyebrow }: ContactSectionProps) {
  const linkedin = profile.socials.find((s) => s.platform === "linkedin");
  const linkClass =
    "rounded-lg border border-border px-4 py-2 text-sm font-medium transition-colors hover:border-accent/60 hover:text-accent";

  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-24">
      <SectionHeading
        id="contact-title"
        eyebrow={eyebrow}
        title="Have an ops problem worth solving?"
        description="I'm happy to talk about roles, projects, or a messy workflow you'd like to turn into a tool."
      />
      <div className="rounded-xl border border-border bg-surface p-6">
        <CopyEmailButton email={profile.email} />
        <div className="mt-5 flex flex-wrap gap-3">
          <a href={gmailComposeUrl(profile.email)} target="_blank" rel="noopener noreferrer" className={linkClass}>
            Write in Gmail ↗
          </a>
          <a href={mailtoUrl(profile.email)} className={linkClass}>
            Open email app
          </a>
          {linkedin ? (
            <a href={linkedin.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
              Message on LinkedIn ↗
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
