/**
 * Content domain types.
 * UI components depend on these types only, never on raw data files,
 * so content can change (or move to a CMS later) without touching the UI.
 */

export type SocialPlatform = "github" | "linkedin" | "x" | "email";

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  href: string;
}

export interface Profile {
  firstName: string;
  lastName: string;
  /** Short headline shown in the hero. */
  title: string;
  /** One-sentence pitch: what you do and for whom. */
  tagline: string;
  location: string;
  email: string;
  /** Square crop for small round avatars. Path under /public. */
  avatar: string;
  /** Full portrait (3:4) for the About page. Path under /public. */
  portrait: string;
  /** Paragraphs for the About page. */
  bio: string[];
  /** Topics shown as "currently focused on". */
  focusAreas: string[];
  /** Path under /public, or null until a resume PDF is added. */
  resumeUrl: string | null;
  /** Shown publicly in the hero card — set false if you don't want it visible. */
  openToWork: boolean;
  socials: SocialLink[];
}

export type SkillCategory = "Product & Ops" | "Backend" | "Frontend" | "Mobile" | "Data" | "AI" | "DevOps" | "Tools";

export interface SkillGroup {
  category: SkillCategory;
  skills: string[];
}

/** One step of the "how I work" loop shown on the home page. */
export interface ApproachStep {
  title: string;
  description: string;
  /** Concrete artefact this step produces, e.g. "Workflow map". */
  output: string;
}

export type EmploymentType = "Full-time" | "Part-time" | "Contract" | "Freelance" | "Internship" | "Self-employed";
export type WorkMode = "On-site" | "Remote" | "Hybrid";

export interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  location: string;
  employmentType?: EmploymentType;
  workMode?: WorkMode;
  /** ISO year-month, e.g. "2023-07". */
  start: string;
  /** ISO year-month, or null for current role. */
  end: string | null;
  highlights: string[];
  tech: string[];
}

/**
 * Featured = full case study with its own page.
 * Archive  = compact card in the "more projects" grid.
 */
export type ProjectTier = "featured" | "archive";

export type ProjectCategory = "Ops product" | "Ops automation" | "AI" | "Backend" | "Full-stack" | "Mobile" | "Client work" | "Frontend";

export interface ProjectLinks {
  live?: string;
  source?: string;
}

export interface CaseStudy {
  problem: string;
  approach: string[];
  architecture: string[];
  decisions: { title: string; detail: string }[];
  /** How the tool was rolled out: working with the ops team, training, feedback loops. */
  rollout?: string[];
  /** Measurable result. Optional — the section is hidden until you add one. */
  outcome?: string;
  learnings?: string[];
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  category: ProjectCategory;
  tier: ProjectTier;
  /** Lower number = shown first. */
  order: number;
  stack: string[];
  /** Path under /public. */
  image?: string;
  links: ProjectLinks;
  /** Required for featured projects; enforced in lib/content.ts. */
  caseStudy?: CaseStudy;
  /** When true, details are described without screenshots or internal specifics. */
  confidential?: boolean;
}
