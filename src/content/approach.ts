import type { ApproachStep } from "@/types/content";

/** The loop behind every ops tool I build — shown as "How I work" on the home page. */
export const approach: ApproachStep[] = [
  {
    title: "Sit with the ops team",
    description:
      "Shadow the people doing the work and find where time, money or accuracy is leaking: manual calculations, approvals in chat, reports rebuilt by hand.",
    output: "Problem statement",
  },
  {
    title: "Map the real flow",
    description:
      "Document the workflow as it actually runs: who does what, which data they need, where the exceptions are. That becomes the requirements.",
    output: "Workflow map + requirements",
  },
  {
    title: "Design & build the tool",
    description:
      "Turn the flow into a product with role-based access, validations and an audit trail, backed by clean APIs and SQL that holds up on real data.",
    output: "Shipped product",
  },
  {
    title: "Roll out, train, iterate",
    description:
      "Train the team on the new tool, watch where they get stuck, and keep refining until the tool is simply how the work gets done.",
    output: "Adoption",
  },
];
