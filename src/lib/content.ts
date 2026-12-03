import "server-only";

import { approach } from "@/content/approach";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { skills } from "@/content/skills";
import type { ApproachStep, ExperienceEntry, Profile, Project, SkillGroup } from "@/types/content";

/**
 * The only module UI code imports content from.
 * Keeping access behind functions means the source (TS files today,
 * a CMS or database tomorrow) can change without touching components.
 */

function assertValidProjects(list: Project[]): void {
  const seen = new Set<string>();
  for (const p of list) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.slug)) {
      throw new Error(`Invalid project slug "${p.slug}" — use lowercase kebab-case.`);
    }
    if (seen.has(p.slug)) throw new Error(`Duplicate project slug "${p.slug}".`);
    seen.add(p.slug);
    if (p.tier === "featured" && !p.caseStudy) {
      throw new Error(`Featured project "${p.slug}" needs a caseStudy.`);
    }
    for (const url of Object.values(p.links)) {
      if (url && !url.startsWith("https://")) {
        throw new Error(`Project "${p.slug}" has a non-HTTPS link: ${url}`);
      }
    }
  }
}

/**
 * Publishing guard: placeholder text must never reach the live site.
 * Scans every string in every content file; the build fails with the
 * exact location if it finds "TODO" (case-insensitive) or "lorem ipsum".
 */
function assertNoPlaceholders(source: string, value: unknown, path = source): void {
  if (typeof value === "string") {
    if (/\btodo\b|lorem ipsum/i.test(value)) {
      throw new Error(`Placeholder text found in ${path}: "${value.slice(0, 80)}" — replace it before publishing.`);
    }
  } else if (Array.isArray(value)) {
    value.forEach((v, i) => assertNoPlaceholders(source, v, `${path}[${i}]`));
  } else if (value && typeof value === "object") {
    for (const [key, v] of Object.entries(value)) assertNoPlaceholders(source, v, `${path}.${key}`);
  }
}

assertValidProjects(projects);
assertNoPlaceholders("profile", profile);
assertNoPlaceholders("experience", experience);
assertNoPlaceholders("projects", projects);
assertNoPlaceholders("skills", skills);
assertNoPlaceholders("approach", approach);

const byOrder = (a: Project, b: Project) => a.order - b.order;

export function getProfile(): Profile {
  return profile;
}

export function getApproach(): ApproachStep[] {
  return approach;
}

export function getSkills(): SkillGroup[] {
  return skills;
}

export function getExperience(): ExperienceEntry[] {
  // Current role first, then most recent end date.
  return [...experience].sort((a, b) => (b.end ?? "9999").localeCompare(a.end ?? "9999"));
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.tier === "featured").sort(byOrder);
}

export function getArchiveProjects(): Project[] {
  return projects.filter((p) => p.tier === "archive").sort(byOrder);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Slugs that get their own case-study page (used by generateStaticParams). */
export function getFeaturedProjectSlugs(): string[] {
  return projects.filter((p) => p.tier === "featured").map((p) => p.slug);
}
