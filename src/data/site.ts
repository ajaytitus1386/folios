export interface NavItem {
  label: string;
  href: string;
}

export type SocialIconName = "github" | "linkedin" | "dribbble";
export type SocialAccent = "bone" | "teal" | "coral";

export interface SocialLink {
  label: string;
  href: string;
  icon: SocialIconName;
  accent: SocialAccent;
}

export const site = {
  name: "Ajay Titus",
  title: "Ajay Titus",
  description: "Selected projects, experiments, and content by Ajay Titus.",
  tagline: "Hello there",
  intro:
    "I've worked on high-performance web apps and backend systems that have served thousands of live users. Occaisonally, I like to pen down my thoughts and create content.",
  about:
    "I care about clear interfaces, maintainable systems, and the small details that make software feel considered. This site collects selected projects and content.",
  // Replace with the approved production origin. Keep astro.config.mjs in sync.
  url: "https://folios.ajaytitus1386.workers.dev",
  // Calendar dates are interpreted in the author's timezone, not the visitor's.
  timeZone: "Asia/Kolkata",
  // Verify these contact details before publishing.
  email: "ajaytitus1386@gmail.com",
  social: [
    {
      label: "GitHub",
      href: "https://github.com/ajaytitus1386",
      icon: "github",
      accent: "bone",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/ajay-titus-563b7718b/",
      icon: "linkedin",
      accent: "teal",
    },
    {
      label: "Dribbble",
      href: "https://dribbble.com/a_titus",
      icon: "dribbble",
      accent: "coral",
    },
  ] satisfies SocialLink[],
  nav: [
    { label: "Home", href: "/#top" },
    { label: "EXP", href: "/#experience" },
    { label: "Projects", href: "/#projects" },
    { label: "Content", href: "/#content" },
    { label: "Contact", href: "/#contact" },
  ] satisfies NavItem[],
} as const;

export const features = {
  // About is the central star; Experience, Projects, Content, and Contact orbit.
  solarSystem: true,
  // Requires curated stations and a privacy review before enabling.
  radio: false,
} as const;
