import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { getFeaturedProjectSlugs } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = siteConfig.nav.map((item) => ({
    url: `${siteConfig.url}${item.href === "/" ? "" : item.href}`,
    lastModified: now,
  }));
  const projectRoutes = getFeaturedProjectSlugs().map((slug) => ({
    url: `${siteConfig.url}/projects/${slug}`,
    lastModified: now,
  }));
  return [...staticRoutes, ...projectRoutes];
}
