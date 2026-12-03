import { Container } from "@/components/ui/Container";
import { getProfile } from "@/lib/content";

export function SiteFooter() {
  const profile = getProfile();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-border">
      <Container className="flex flex-col gap-4 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {profile.firstName} {profile.lastName}. Built with Next.js & TypeScript.
        </p>
        <ul className="flex flex-wrap gap-4">
          {profile.socials.map((social) => {
            const external = social.platform !== "email";
            return (
              <li key={social.platform}>
                <a
                  href={social.href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="transition-colors hover:text-accent"
                >
                  {social.label}
                </a>
              </li>
            );
          })}
        </ul>
      </Container>
    </footer>
  );
}
