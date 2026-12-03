import type { SkillGroup } from "@/types/content";

export const skills: SkillGroup[] = [
  {
    category: "Product & Ops",
    skills: ["Workflow mapping", "Requirements writing", "Approval & permission design", "User training & rollout", "Logistics operations"],
  },
  { category: "Backend", skills: ["Node.js", "Express", "NestJS", "Java", "Spring Boot", "REST API design"] },
  { category: "Data", skills: ["Complex SQL", "Redash dashboards", "MySQL", "Firebase", "Supabase", "Appwrite"] },
  { category: "Frontend", skills: ["TypeScript", "React", "Next.js", "Tailwind CSS"] },
  { category: "AI", skills: ["Gemini API", "OpenAI API", "Pinecone", "RAG"] },
  { category: "DevOps", skills: ["Docker", "AWS", "CI/CD pipelines", "Netlify / Vercel"] },
  { category: "Mobile", skills: ["Flutter", "Dart"] },
  { category: "Tools", skills: ["Google Apps Script", "Git", "Postman", "Jira", "Figma"] },
];
