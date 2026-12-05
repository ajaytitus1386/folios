export interface EducationRecord {
  institute: string;
  degree: string;
  startYear: Date;
  endYear: Date;
  description: string;
  highlights: string[];
  location: string;
}

export type SkillIcon = "web" | "systems" | "ai";

export interface SkillGroup {
  icon: SkillIcon;
  title: string;
  description: string;
  skills: string[];
}

// Verify every qualification before publishing.
export const education: EducationRecord = {
  institute: "Vellore Institute of Technology",
  degree: "Bachelor of Technology in Computer Science and Engineering",
  startYear: new Date(2019, 0, 1),
  endYear: new Date(2023, 0, 1),
  description:
    "Graduated with Honours, with a focus on real-time software systems and product architecture. I had the opportunity to work on hardware integrated projects and hackathons sharpened my communication and team-management skills.",
  highlights: [
    "Member, CodeChef VIT Chapter",
    "Selected for Saitama University Summer Program (2022)",
  ],
  location: "Vellore, Tamil Nadu, India",
};

export const skillGroups: SkillGroup[] = [
  {
    icon: "web",
    title: "Fullstack & Modern Web",
    description:
      "Marketing sites, blogs, and CMS-backed platforms — customer-facing web apps and internal dashboards built on maintainable components and practical content workflows.",
    skills: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Node.js",
      "WordPress",
    ],
  },
  {
    icon: "systems",
    title: "Languages & Infrastructure",
    description:
      "Backend services and data layers: relational and document stores, API design, and deployment across Kubernetes, AWS, and Cloudflare.",
    skills: [
      "Python",
      "PostgreSQL",
      "Kubernetes",
      "Cloudflare",
      "AWS",
      "MongoDB",
    ],
  },
  {
    icon: "ai",
    title: "AI Data & Retrieval",
    description:
      "Retrieval and tool-calling pipelines for LLM apps: embedding, indexing, vector search, and model routing.",
    skills: ["LangChain", "Weaviate", "Qdrant", "OpenRouter", "Composio MCP"],
  },
];
