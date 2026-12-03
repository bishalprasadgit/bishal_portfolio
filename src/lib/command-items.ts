import "server-only";

import { siteConfig } from "@/config/site";
import { getArchiveProjects, getFeaturedProjects, getProfile } from "@/lib/content";
import type { CommandItem } from "@/types/command";

/**
 * Builds the command palette's item list from content.
 * Lives in lib/ (not in the component) so the palette stays a pure UI piece.
 */
export function getCommandItems(): CommandItem[] {
  const profile = getProfile();

  const pages: CommandItem[] = siteConfig.nav.map((item) => ({
    id: `page:${item.href}`,
    label: item.label,
    group: "Pages",
    action: { type: "navigate", href: item.href },
  }));

  const featured: CommandItem[] = getFeaturedProjects().map((p) => ({
    id: `project:${p.slug}`,
    label: p.title,
    group: "Projects",
    hint: "Case study",
    keywords: [p.category, ...p.stack],
    action: { type: "navigate", href: `/projects/${p.slug}` },
  }));

  // Archive projects open their live link directly (they have no detail page).
  const archive: CommandItem[] = getArchiveProjects()
    .filter((p) => p.links.live)
    .map((p) => ({
      id: `project:${p.slug}`,
      label: p.title,
      group: "Projects",
      hint: p.category,
      keywords: p.stack,
      action: { type: "external", href: p.links.live as string },
    }));

  const links: CommandItem[] = profile.socials
    .filter((s) => s.platform !== "email")
    .map((s) => ({
      id: `link:${s.platform}`,
      label: s.label,
      group: "Links",
      action: { type: "external", href: s.href },
    }));

  const actions: CommandItem[] = [
    {
      id: "action:contact",
      label: "Contact Bishal",
      group: "Actions",
      keywords: ["email", "hire", "message", "get in touch"],
      action: { type: "navigate", href: "/#contact" },
    },
    {
      id: "action:ask-ai",
      label: "Ask my AI assistant",
      group: "Actions",
      keywords: ["chat", "question", "gemini", "bot"],
      action: { type: "navigate", href: "/#ask" },
    },
    {
      id: "action:copy-email",
      label: "Copy email address",
      group: "Actions",
      hint: profile.email,
      keywords: ["contact", "mail", "hire"],
      action: { type: "copy", value: profile.email, successMessage: "Email copied" },
    },
  ];

  if (profile.resumeUrl) {
    actions.push({
      id: "action:resume",
      label: "Open resume",
      group: "Actions",
      keywords: ["cv", "pdf"],
      action: { type: "external", href: profile.resumeUrl },
    });
  }

  return [...pages, ...featured, ...archive, ...links, ...actions];
}
