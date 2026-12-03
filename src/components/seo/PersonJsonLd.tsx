import { siteConfig } from "@/config/site";
import type { Profile } from "@/types/content";

interface PersonJsonLdProps {
  profile: Profile;
}

/**
 * schema.org Person data so search engines can show a proper profile
 * (name, title, links) for searches like "Bishal Prasad".
 *
 * Security: the JSON is built only from our own typed content, and "<" is
 * escaped so no string can ever close the <script> tag early.
 */
export function PersonJsonLd({ profile }: PersonJsonLdProps) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: `${profile.firstName} ${profile.lastName}`,
    jobTitle: profile.title,
    description: profile.tagline,
    url: siteConfig.url,
    image: `${siteConfig.url}${profile.avatar}`,
    address: { "@type": "PostalAddress", addressLocality: profile.location },
    knowsAbout: profile.focusAreas,
    sameAs: profile.socials.filter((s) => s.platform !== "email").map((s) => s.href),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
