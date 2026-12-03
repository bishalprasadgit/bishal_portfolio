/**
 * Site-wide configuration (not personal content).
 */
export const siteConfig = {
  name: "Bishal Prasad",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "Bishal Prasad — Software Development Engineer who turns day-to-day operations problems into products, from workflow design to rollout.",
  keywords: ["Bishal Prasad", "SDE", "software development engineer", "operations tools", "internal tools", "logistics tech", "full-stack", "Node.js", "Next.js", "NestJS", "backend", "AI"],
  nav: [
    { label: "Home", href: "/" },
    { label: "Projects", href: "/projects" },
    { label: "About", href: "/about" },
  ],
} as const;
