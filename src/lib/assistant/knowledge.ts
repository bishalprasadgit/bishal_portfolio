import "server-only";

import { getApproach, getArchiveProjects, getExperience, getFeaturedProjects, getProfile, getSkills } from "@/lib/content";
import { formatRange } from "@/lib/format";

/**
 * Turns the site's content into a plain-text knowledge base for the model.
 *
 * Why not a vector database (RAG)? The whole portfolio is a few thousand
 * tokens, so sending all of it is cheaper, simpler and more accurate than
 * retrieval. Switch to RAG only if the content grows by orders of magnitude.
 *
 * Unfinished placeholders (lines containing "TODO") are excluded so the
 * assistant never repeats them.
 */
const isPublishable = (text: string) => !text.includes("TODO");

let cached: string | undefined;

export function getKnowledgeBase(): string {
  if (cached) return cached;

  const profile = getProfile();
  const lines: string[] = [];

  lines.push("## Profile");
  lines.push(`Name: ${profile.firstName} ${profile.lastName}`);
  lines.push(`Title: ${profile.title}`);
  lines.push(`Location: ${profile.location}`);
  lines.push(`Contact email: ${profile.email}`);
  lines.push(`Open to new roles: ${profile.openToWork ? "yes" : "not currently"}`);
  lines.push(`Summary: ${profile.tagline}`);
  lines.push(...profile.bio);
  lines.push(`Current focus areas: ${profile.focusAreas.join(", ")}`);

  lines.push("", "## How he works (his process for every ops tool)");
  getApproach().forEach((s, i) => lines.push(`${i + 1}. ${s.title}: ${s.description}`));

  lines.push("", "## Experience");
  for (const job of getExperience()) {
    const meta = [formatRange(job.start, job.end), job.employmentType, job.location, job.workMode].filter(Boolean).join(", ");
    lines.push(`### ${job.role} at ${job.company} (${meta})`);
    lines.push(...job.highlights.filter(isPublishable).map((h) => `- ${h}`));
    lines.push(`Tech: ${job.tech.join(", ")}`);
  }

  lines.push("", "## Skills");
  for (const group of getSkills()) lines.push(`${group.category}: ${group.skills.join(", ")}`);

  lines.push("", "## Featured projects (case studies)");
  for (const p of getFeaturedProjects()) {
    lines.push(`### ${p.title} [${p.category}]${p.confidential ? " (internal tool — no further details are public)" : ""}`);
    lines.push(p.summary);
    lines.push(`Stack: ${p.stack.join(", ")}`);
    if (p.links.live) lines.push(`Live: ${p.links.live}`);
    const cs = p.caseStudy;
    if (cs) {
      lines.push(`Problem: ${cs.problem}`);
      lines.push(...cs.approach.map((a) => `Approach: ${a}`));
      lines.push(...cs.architecture.map((a) => `Architecture: ${a}`));
      lines.push(...cs.decisions.map((d) => `Decision — ${d.title}: ${d.detail}`));
      lines.push(...(cs.rollout ?? []).map((r) => `Rollout: ${r}`));
      if (cs.outcome) lines.push(`Outcome: ${cs.outcome}`);
    }
  }

  lines.push("", "## Other projects");
  for (const p of getArchiveProjects()) {
    lines.push(`- ${p.title} [${p.category}]: ${p.summary} Stack: ${p.stack.join(", ")}.${p.links.live ? ` Live: ${p.links.live}` : ""}`);
  }

  cached = lines.filter(isPublishable).join("\n");
  return cached;
}
