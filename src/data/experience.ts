import type { ContentPlatform } from "@/lib/platforms";

export interface ExperienceLink {
  label: string;
  href: string;
  type: ContentPlatform;
}

export interface ExperienceEntry {
  role: string;
  organization: string;
  location: string;
  start: string;
  end?: string;
  summary: string;
  highlights?: string[];
  stack?: string[];
  link?: ExperienceLink[];
}

// Work history only. Education lives in src/data/about.ts.
// Roles and dates come from the existing portfolio. Copy and metrics are
// drafted from the design reference and must be verified before publishing.
export const experience: ExperienceEntry[] = [
  {
    role: "Fullstack Developer",
    organization: "Tarsense Technologies",
    location: "Bengaluru, IN",
    start: "11/2023",
    summary:
      "At Tars, I worked on with each development subteam and every other non-technical team such as the Marketing, Sales and Customer Support teams during my time there. My responsibilities were focused on the maintenance and success of the Company Website including Blogs and over a 1000 article pages, development of the Internal Admin Dashboard and its AI Tools, lastly the customer facing Web Application which served hundreds of users per day.",
    highlights: [
      "Redesigned the entire website at multiple stages and optimzied load times to less than 3 seconds.",
      "Architected an AI Agent Tools library and OAuth based system to authenticate end-users.",
      "Mentored 4 interns in various roles of the engineering team.",
      "Worked with clients at Tata Telecom, Vodafone Qatar, BITS Pilani."
    ],
    stack: ["Next.js", "AWS", "Convex", "VectorDB", "Docker"],
    link: [{ label: "Website", href: "https://hellotars.com/", type: "website" }, {label: "Linkedin", href: "https://www.linkedin.com/company/tars", type: "linkedin"}],
  },
  {
    role: "Frontend Developer",
    organization: "Edvora",
    location: "Noida, IN",
    start: "11/2022",
    end: "05/2023",
    summary:
      "Engineered modular, reusable frontend components adhering to strict design token specifications. Accelerated design-to-production workflows by collaborating with product leads, establishing cross-device UI test suites, and resolving frontend rendering bottlenecks.",
    highlights: [
      "Engineered responsive multi-tenant UI modules with strict component isolation",
      "Integrated real-time WebSocket state synchronization",
      "Improved Lighthouse performance scores across core learning suites to 98+",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Redux"],
    link: [{ label: "LinkedIn", href: "https://www.linkedin.com/company/edvora/", type: "linkedin" }],
  },
  {
    role: "Frontend Intern",
    organization: "Trademarkia",
    location: "Chennai, IN",
    start: "05/2022",
    end: "07/2022",
    summary:
      "Constructed high-traffic legal search interfaces, implemented responsive client-side filtering engines, and streamlined user onboarding flows for thousands of active daily registrants.",
    highlights: [
      "Accelerated legal search indexing query rendering by 35%",
      "Refactored legacy DOM tables into virtualized infinite-scroll data grids",
      "Developed automated client-side validation suites",
    ],
    stack: ["JavaScript", "React", "HTML5/CSS3", "REST Integration"],
    link: [{ label: "Website", href: "https://www.trademarkia.in/", type: "website" }, {label: "LinkedIn", href: "https://in.linkedin.com/company/trademarkia", type: "linkedin"}],
  },
];
