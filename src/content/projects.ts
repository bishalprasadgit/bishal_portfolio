import type { Project } from "@/types/content";

/**
 * Featured case studies lead with operations problems solved by products.
 *
 * `outcome` is optional: the "Outcome" section only appears once you add one.
 * Add real numbers when you have them (time saved, errors reduced, daily users)
 * — e.g. outcome: "Used daily by 20+ ops staff; trip costing went from ~15 min to under 1 min."
 * The build fails if any content contains the text "TODO", so placeholders can never go live.
 */
export const projects: Project[] = [
  // ───────────────────────── Featured ─────────────────────────
  {
    slug: "nexus",
    title: "Nexus: Logistics Operations Platform",
    summary:
      "An internal product that moves trip costing, expense approval and vendor onboarding out of spreadsheets and chat into one auditable workflow, built around how the logistics team actually works.",
    category: "Ops product",
    tier: "featured",
    order: 1,
    stack: ["Node.js", "React", "SQL", "Bitbucket Pipelines"],
    links: {},
    confidential: true,
    caseStudy: {
      problem:
        "Trip costs were estimated by hand, expenses could be approved by people who shouldn't approve them, new vendors could be used before anyone checked them, and getting a full picture of a trip with its expenses meant stitching exports together. Every gap cost the team time and made numbers hard to trust.",
      approach: [
        "Sat with the logistics team to map each flow end to end: trip creation, costing, expenses, vendor onboarding and reporting.",
        "Turned the team's rules into product logic instead of tribal knowledge, so the tool enforces the process rather than relying on memory.",
        "Started from the existing Trip Cost Estimator and deployed it as a new standalone application, so the live system kept running untouched.",
      ],
      architecture: [
        "Standalone web app and API, deployed on its own URL and sharing the existing database during the transition.",
        "Role-based access: only logistics users can approve trip expenses.",
        "Vendor lifecycle: Pending Approval → Approved / Rejected by a BU Admin, with a mandatory rejection reason; unapproved vendors can't be used.",
        "Fuel cost from actual GPS distance and a configurable default fuel efficiency, with a review step before trip completion; edits need a remark and the final cost is tagged to the trip.",
        "Estimated distance calculated over the real route (Start → Pickup → Drop → End) and carried into costs and reports.",
        "CSV export of trips with every expense mapped to its trip ID, respecting the filters the user has selected.",
        "CI/CD through Bitbucket Pipelines.",
      ],
      decisions: [
        {
          title: "Reuse the database, isolate the deployment",
          detail:
            "Sharing the database avoided a risky data migration, while a separate deployment meant zero impact on the application the team relies on every day.",
        },
        {
          title: "Actual GPS distance over estimates for fuel cost",
          detail:
            "Estimates are useful for planning, but paying on them drifts from reality. Using GPS distance with a human review step keeps costs accurate without losing flexibility.",
        },
        {
          title: "Every manual override leaves a trail",
          detail:
            "Edits to calculated costs and vendor rejections both require a reason, so finance and ops can always answer “why is this number different?”.",
        },
      ],
      rollout: [
        "Walked the ops team through each workflow on real trips before switching over.",
        "Kept the existing module names and flows familiar so the team didn't have to relearn their day.",
        "Collected feedback from daily use and turned recurring friction into the next set of fixes.",
      ],
    },
  },
  {
    slug: "ops-reporting-automation",
    title: "Ops Reporting & Automation",
    summary:
      "A set of dashboards, reports and automations that replaced manual daily data work: trip-lifecycle bottleneck reporting, one-click data refreshes, cross-region payment updates and reliable WhatsApp notifications.",
    category: "Ops automation",
    tier: "featured",
    order: 2,
    stack: ["SQL", "Redash", "Google Apps Script", "WhatsApp API"],
    links: {},
    confidential: true,
    caseStudy: {
      problem:
        "The ops team spent time every day pulling data, pasting it into sheets and working out where trips were getting delayed. Reports went stale, numbers differed between people, and some automated notifications silently failed.",
      approach: [
        "Asked the team which questions they answer every day, then built a report or automation for each one instead of a generic dashboard.",
        "Kept the tools inside what the team already uses (Redash and Google Sheets) so adoption needed no new habits.",
      ],
      architecture: [
        "Trip-lifecycle report in Redash: SQL with CTEs that measures average time between each stage from start to completion, filterable by trip type and business unit.",
        "Google Apps Script automations that pull Redash results into Sheets with one click from a custom menu, create missing sheets automatically and log every run.",
        "Reusable functions that update payment details consistently across regional business units.",
        "WhatsApp notification workflow that switches to approved template messages when a chat has been inactive for over 24 hours, so notifications still go out.",
      ],
      decisions: [
        {
          title: "Measure transitions, not just totals",
          detail:
            "Breaking a trip into stage-to-stage durations shows exactly where delays happen, which a single “total time” number hides.",
        },
        {
          title: "Secrets out of code",
          detail: "API keys live in Script Properties, never in the script itself, so sheets can be shared safely.",
        },
        {
          title: "New query, not a modified one",
          detail: "Built reports as new queries rather than changing ones other people depend on, to avoid breaking existing dashboards.",
        },
      ],
      rollout: [
        "Shared each report with the people who asked the question and showed them how to use the filters.",
        "Iterated on the output, e.g. adding in-transit time and clearer stage names, based on how the team actually read the data.",
      ],
    },
  },
  {
    slug: "ecommerce-backend",
    title: "eCommerce Backend",
    summary:
      "A layered, object-oriented REST backend with a service layer, DTOs and reusable base classes, built for maintainability first.",
    category: "Backend",
    tier: "featured",
    order: 3,
    stack: ["Node.js", "Express", "MySQL", "OOP"],
    links: {},
    caseStudy: {
      problem:
        "Typical Express tutorials put business logic straight in route handlers, which collapses as features grow. The aim was an architecture that stays clean at scale.",
      approach: [
        "Split the code into controllers, services and data-access layers with one responsibility each.",
        "Used DTOs to validate and shape data at the API boundary, separate from database entities.",
        "Created BaseController and BaseService classes so common CRUD behaviour is written once.",
      ],
      architecture: [
        "Request → Controller (HTTP only) → Service (business rules) → Repository (MySQL).",
        "DTOs at the edges; entities internal.",
        "API contract verified with Postman collections.",
      ],
      decisions: [
        {
          title: "DTOs separate from entities",
          detail:
            "Keeps database structure private and prevents over-posting: clients can only send the fields a DTO allows.",
        },
        {
          title: "Inheritance for shared CRUD",
          detail: "Base classes remove repeated code while each module can still override behaviour.",
        },
      ],
    },
  },
  {
    slug: "ai-chatbot",
    title: "AI Chatbot with Vector Search",
    summary:
      "A retrieval-augmented chatbot that answers from its own knowledge base using Gemini and Pinecone vector search.",
    category: "AI",
    tier: "featured",
    order: 4,
    stack: ["Next.js", "React", "Gemini API", "Pinecone"],
    image: "/images/projects/aichatbot.png",
    links: { live: "https://aichatbotbybishal.vercel.app/" },
    caseStudy: {
      problem:
        "General-purpose LLMs answer confidently but don't know your specific data. The goal was a chatbot grounded in a defined knowledge base.",
      approach: [
        "Embedded source documents and stored them in Pinecone.",
        "At query time, retrieved the most relevant chunks and passed them to Gemini as context.",
        "Built a chat UI with typing animation, dark mode and timestamped history.",
      ],
      architecture: [
        "Next.js frontend with a server-side route that holds the API keys.",
        "Embedding → vector search (Pinecone) → prompt assembly → Gemini completion.",
      ],
      decisions: [
        {
          title: "RAG over fine-tuning",
          detail:
            "Retrieval keeps answers current and grounded without retraining a model whenever the source content changes.",
        },
      ],
    },
  },

  // ───────────────────────── Archive ─────────────────────────
  {
    slug: "dating-app",
    title: "Dating App Platform",
    summary:
      "Flutter app, React admin panel and Node.js backend with OTP auth, real-time chat and gift-to-unlock messaging.",
    category: "Full-stack",
    tier: "archive",
    order: 10,
    stack: ["Node.js", "Flutter", "React", "Appwrite", "Firebase"],
    links: {},
  },
  {
    slug: "grocery-app",
    title: "Needz: Grocery App",
    summary: "The Play Store app behind NeedZ India, the hyperlocal grocery delivery startup I co-founded.",
    category: "Mobile",
    tier: "archive",
    order: 11,
    stack: ["Flutter", "Dart", "Firebase", "Spring Boot", "MySQL"],
    image: "/images/projects/needz.png",
    links: { live: "https://play.google.com/store/apps/details?id=com.needzindia.fresh_mart" },
  },
  {
    slug: "ah-helpline",
    title: "Ah Helpline",
    summary: "A support platform for IGNOU students with academic resources and personalised guidance.",
    category: "Client work",
    tier: "archive",
    order: 12,
    stack: ["React", "Tailwind CSS", "Java", "Spring Boot", "MySQL"],
    image: "/images/projects/ahhelpline.png",
    links: { live: "https://ahhelpline.com/" },
  },
  {
    slug: "rathi-overseas",
    title: "Rathi Overseas",
    summary: "Responsive corporate website for a global trade company.",
    category: "Client work",
    tier: "archive",
    order: 13,
    stack: ["Next.js", "Tailwind CSS", "Node.js"],
    image: "/images/projects/rathi.png",
    links: { live: "https://rathioverseas.com/" },
  },
  {
    slug: "vast-exim",
    title: "Vast Exim",
    summary: "Corporate site for a rice-export business, focused on performance and global reach.",
    category: "Client work",
    tier: "archive",
    order: 14,
    stack: ["Next.js", "Tailwind CSS", "Node.js"],
    image: "/images/projects/vast.png",
    links: { live: "https://www.vastgroup.co.in/" },
  },
  {
    slug: "certificate-system",
    title: "Certificate Generator",
    summary: "Generates downloadable PDF certificates with QR codes for verification.",
    category: "Full-stack",
    tier: "archive",
    order: 15,
    stack: ["React", "Firebase", "html2pdf.js", "QR codes"],
    links: {},
  },
  {
    slug: "danam",
    title: "Danam",
    summary: "A platform for students to donate and share books and study resources.",
    category: "Full-stack",
    tier: "archive",
    order: 16,
    stack: ["React", "Vite", "Tailwind CSS", "Express", "Node.js"],
    image: "/images/projects/danam.png",
    links: { live: "https://danam.vercel.app/" },
  },
  {
    slug: "wynk-clone",
    title: "Wynk Music Clone",
    summary: "A frontend recreation of the Wynk Music web app.",
    category: "Frontend",
    tier: "archive",
    order: 17,
    stack: ["React", "Tailwind CSS"],
    image: "/images/projects/wynk.png",
    links: { live: "https://wynk-clone-by-bishal-prasad.netlify.app/" },
  },
];
