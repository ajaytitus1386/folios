export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export const site = {
  name: "Ajay Titus",
  title: "Ajay Titus — Engineer and builder",
  description: "Selected projects, experiments, and writing by Ajay Titus.",
  tagline: "Engineer, builder, and occasional writer.",
  intro:
    "I build thoughtful web software and write about the decisions behind it.",
  about:
    "I care about clear interfaces, maintainable systems, and the small details that make software feel considered. This site collects selected projects and writing.",
  // Replace with the approved production origin. Keep astro.config.mjs in sync.
  url: "https://example.com",
  // Verify these contact details before publishing.
  email: "ajaytitus1386@gmail.com",
  social: [
    {
      label: "GitHub",
      href: "https://github.com/ajaytitus1386",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/ajay-titus-563b7718b/",
    },
    {
      label: "Dribbble",
      href: "https://dribbble.com/a_titus",
    },
  ] satisfies SocialLink[],
  nav: [
    { label: "Home", href: "/#top" },
    { label: "About", href: "/#about" },
    { label: "Projects", href: "/projects/" },
    { label: "Writing", href: "/posts/" },
    { label: "Contact", href: "/#contact" },
  ] satisfies NavItem[],
} as const;

export const features = {
  // Enable only after the static baseline is approved.
  solarSystem: false,
  // Requires curated stations and a privacy review before enabling.
  radio: false,
} as const;
