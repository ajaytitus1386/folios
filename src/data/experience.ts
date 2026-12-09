import type { ContentPlatform } from "@/lib/platforms";

export interface ExperienceLink {
  label: string;
  href: string;
  type: ContentPlatform;
}

export interface ExperiencePeerNote {
  quote: string;
  name: string;
  role: string;
  /** Optional public path or absolute URL. Falls back to initials. */
  avatar?: string;
  /** Optional full LinkedIn profile URL. */
  linkedin?: string;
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
  peerNotes?: ExperiencePeerNote[];
}

// Work history only. Education lives in src/data/about.ts.
// Copy and metrics are sourced from the owner's September 2023 resume and
// Tars role notes. Verify dates and claims before publishing.
//
// Peer notes are optional. To add a photo or profile link, set `avatar` to a
// public path such as "/avatars/name.webp" (or an absolute URL) and `linkedin`
// to the full profile URL. Quote text is plain; the UI adds quotation marks.
// Replace the placeholder copy before publishing.
export const experience: ExperienceEntry[] = [
  {
    role: "Fullstack Developer",
    organization: "Tarsense Technologies",
    location: "Bengaluru, IN",
    start: "11/2023",
    end: "07/2026",
    summary:
      "At Tars, I worked across 3 engineering subteams and frequently was the go-between for the Marketing, Sales, and Customer Support teams. I owned the company website and its blog, which was more than 1,000 article pages across 3 platforms, built the AI Tool library and OAuth System within the internal admin dashboard, and maintained the customer-facing app used by hundreds of people each day.",
    highlights: [
      "Brought company website load times under 3 seconds achieving positive Core Web Vitals score for 80 percentile of visitors.",
      "Mentored 4 interns across the engineering team.",
      "Delivered work for Tata Telecom, Vodafone Qatar, and BITS Pilani.",
    ],
    peerNotes: [
      {
        quote:
          "Ajay's quality of work is honestly among the best in the entire engineering team. His attention to quality is excellent, and I really appreciate this standard - it's one of his strongest assets.",
        name: "Vinit Agrawal",
        role: "Founder, CTO",
        linkedin: "https://www.linkedin.com/in/vinitagr"
      },
    ],
    stack: ["Next.js", "AWS", "Convex", "VectorDB", "Docker"],
    link: [{ label: "Website", href: "https://hellotars.com/", type: "website" }, {label: "Linkedin", href: "https://www.linkedin.com/company/tars", type: "linkedin"}],
  },
  {
    role: "Frontend Developer",
    organization: "Edvora",
    location: "Noida, IN",
    start: "11/2022",
    end: "04/2023",
    summary:
      "At Edvora, I worked on every piece of the app from the Homepage, Timeline Feed, Classrooms, Meet, and Lectures of its multi-tenant learning product with paying customers. The system was built by hand with Chakra UI and Redux, and I spearheaded the task of adding multi-language support. Any time not spent on feature development was instead spent on fixing dozens of bugs scattered throughout the legacy codebase.",
    highlights: [
      "Closed 166 bug tickets — an average of 32 per month — within an Agile workflow.",
      "Added i18n and l10n support to the all 5 suites of the application, reaching 50 paying customers.",
      "Fixed duplicated, stacked React components to bring app page loads within 2 seconds.",
    ],
    peerNotes: [
      {
        quote:
          "During his time at Edvora, Ajay was consistent and attentive to detail in his work.",
        name: "Rahul Jha",
        role: "Lead Engineer",
        linkedin: "https://www.linkedin.com/in/rahulj-642/"
      },
    ],
    stack: ["Next.js", "Chakra UI", "Redux", "Jira"],
    link: [{ label: "LinkedIn", href: "https://www.linkedin.com/company/edvora/", type: "linkedin" }],
  },
  {
    role: "Frontend Intern",
    organization: "Trademarkia",
    location: "Chennai, IN",
    start: "05/2022",
    end: "07/2022",
    summary:
      "Trademarkia was my first experience working with a large and sensitive codebase alongside a team of 6 other developers; I helped build the frontend for a prototype trademark search engine that aggregates 5 global trademark repositories. I made the search, dashboard, and admin pages responsive; and integrated the attorney admin panel with the backend APIs used to process customer requests.",
    highlights: [
      "Built frontend features for a prototype search engine aggregating 5 global trademark repositories.",
      "Introduced responsive design across Search, Dashboard, and supporting pages.",
      "Integrated frontend and backend APIs for the attorney admin panel used to process customer requests.",
    ],
    peerNotes: [
      {
        quote:
          "I found that Ajay always completed his work on time and was ready to make the changes at the oddest of hours within the strictest deadlines. During the period of his internship with us, he had been exposed to different processes and was found diligent, hardworking and inquisitive.",
        name: "Navaneetha Krishnan",
        role: "Human Resource Manager",
        linkedin: "https://www.linkedin.com/in/navaneetha-72607311a/"
      },
    ],
    stack: ["Next.js", "Tailwind CSS", "MongoDB", "Turbo"],
    link: [{ label: "Website", href: "https://www.trademarkia.in/", type: "website" }, {label: "LinkedIn", href: "https://in.linkedin.com/company/trademarkia", type: "linkedin"}],
  },
];
