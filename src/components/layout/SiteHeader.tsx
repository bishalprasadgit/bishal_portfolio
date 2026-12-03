import Link from "next/link";

import { CommandPalette } from "@/components/command/CommandPalette";
import { NavLinks } from "@/components/layout/NavLinks";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";
import { getCommandItems } from "@/lib/command-items";

/**
 * Server component: builds data on the server and hands only plain props
 * to the two small client islands (NavLinks, CommandPalette).
 * On mobile the nav links are hidden and the palette doubles as the menu.
 */
export function SiteHeader() {
  const commandItems = getCommandItems();

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-bg/80 backdrop-blur-md">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:rounded-md focus:bg-accent focus:px-3 focus:py-1.5 focus:text-bg"
      >
        Skip to content
      </a>
      <Container className="flex h-14 items-center justify-between gap-4">
        <Link href="/" className="font-mono text-sm font-medium" aria-label={`${siteConfig.name} — home`}>
          <span className="text-accent">~/</span>bishal
        </Link>
        <nav aria-label="Main" className="flex items-center gap-3">
          <NavLinks items={siteConfig.nav} />
          <CommandPalette items={commandItems} />
        </nav>
      </Container>
    </header>
  );
}
