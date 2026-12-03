import type { ExperienceEntry } from "@/types/content";

/**
 * Work history, newest first (the About page sorts it automatically, so
 * order here doesn't matter). To add a role, copy one entry and edit it.
 * Dates are "YYYY-MM"; use end: null for your current role.
 */
export const experience: ExperienceEntry[] = [
  {
    id: "ninjacart",
    company: "Ninjacart",
    role: "Software Development Engineer",
    location: "Bangalore, India",
    employmentType: "Full-time",
    workMode: "On-site",
    start: "2025-04",
    end: null,
    highlights: [
      "Designed and built Nexus, a logistics operations app covering trip cost estimation, expense approval and vendor onboarding, and deployed it alongside the existing system without disrupting live operations.",
      "Turned manual operations rules into product logic: fuel cost from actual GPS distance with a review step before trip completion, route-based estimated distance, and role-based approval workflows with mandatory reasons.",
      "Built operational reporting on Redash (e.g. a trip-lifecycle report measuring time spent between each stage), so the team sees bottlenecks instantly instead of compiling them by hand.",
      "Automated recurring data work with Google Apps Script: one-click refresh of Redash data into Sheets and reusable payment-update functions across regional business units.",
      "Worked closely with the ops team to understand their flows, defined requirements with engineering, and trained users on new tools after launch.",
    ],
    tech: ["Node.js", "React", "SQL", "Redash", "Google Apps Script", "REST APIs", "Jira"],
  },
  {
    id: "sutantra",
    company: "Sutantra Technologies",
    role: "Full Stack Developer",
    location: "Kolkata, India",
    employmentType: "Full-time",
    workMode: "Remote",
    start: "2024-01",
    end: "2025-02",
    highlights: [
      "Developed scalable web applications to optimise business operations and improve the user experience.",
    ],
    tech: ["React.js", "Next.js"],
  },
  {
    id: "needz-india",
    company: "Needz India",
    role: "Co-Founder & Full Stack Developer",
    location: "Hooghly, West Bengal, India",
    employmentType: "Self-employed",
    workMode: "On-site",
    start: "2020-07",
    end: "2022-02",
    highlights: [
      "Co-founded NeedZ India and led the creation and growth of a hyperlocal grocery delivery platform offering fast, reliable access to essential goods.",
      "Built the platform's mobile app and backend, and published the app on the Google Play Store.",
      "Owned project management alongside engineering: planning, prioritising and solving day-to-day problems as the business grew.",
    ],
    tech: ["Flutter", "Dart", "Firebase", "Spring Boot", "MySQL", "Project Management"],
  },
];
