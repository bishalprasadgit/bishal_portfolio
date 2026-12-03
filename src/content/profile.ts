import type { Profile } from "@/types/content";

// To show a "Resume" button: put the PDF in /public and set resumeUrl to e.g. "/Bishal-Prasad-Resume.pdf".
export const profile: Profile = {
  firstName: "Bishal",
  lastName: "Prasad",
  title: "Software Development Engineer",
  tagline:
    "I turn day-to-day operations problems into products: I map the workflow with the ops team, design and build the tool, then stay with them until it's how the work gets done.",
  location: "Bangalore, India",
  email: "bishal.prasad3787@gmail.com",
  avatar: "/images/profile-avatar.jpg",
  portrait: "/images/profile.jpg",
  bio: [
    "I'm a Software Development Engineer who works where software meets operations. At Ninjacart I sit close to the logistics team: trips, vehicles, vendors, expenses, payments, and the data that ties them together.",
    "I've been shipping software since 2020: first as co-founder of NeedZ India, a hyperlocal grocery delivery startup, then as a full-stack developer at Sutantra Technologies building web applications for business operations, and now at Ninjacart.",
    "Most of what I build starts as an operational headache: an approval that lives in chat messages, a cost that's calculated by hand, a report someone rebuilds every morning. I sit with the people doing the work, map the real flow (not the one in the document), and design a tool around it, with the right permissions, validations and audit trail from day one.",
    "Shipping is only half the job. I stay with the ops team after launch, train them on the tool, watch where they get stuck, and keep iterating until the tool is simply how the work gets done.",
    "My engineering foundation is backend architecture: layered services, DTOs, clear boundaries, and SQL that holds up on real data. Lately I've also been building with LLMs, where they genuinely save someone time.",
  ],
  focusAreas: ["Ops tooling & workflow design", "Next.js + Node.js / NestJS", "SQL, reporting & automation", "LLM integration"],
  resumeUrl: null,
  openToWork: true,
  socials: [
    { platform: "github", label: "GitHub", href: "https://github.com/bishalprasadgit" },
    { platform: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/thebishalprasad" },
    { platform: "x", label: "X / Twitter", href: "https://twitter.com/thebishalprasad" },
    { platform: "email", label: "Email", href: "mailto:bishal.prasad3787@gmail.com" },
  ],
};
