export type HeroBodyKind = "star" | "planet" | "moon" | "probe";

export interface HeroBody {
  id: string;
  label: string;
  href: string;
  kind: HeroBodyKind;
  x: `${number}%`;
  y: `${number}%`;
  size: "sm" | "md" | "lg";
  depth: number;
  description: string;
}

// The four bodies are real links. Keep each destination present before enabling
// features.solarSystem in src/data/site.ts.
export const heroBodies: HeroBody[] = [
  {
    id: "about",
    label: "About",
    href: "/#about",
    kind: "star",
    x: "50%",
    y: "48%",
    size: "lg",
    depth: 0,
    description: "The person behind the work",
  },
  {
    id: "projects",
    label: "Projects",
    href: "/projects/",
    kind: "planet",
    x: "78%",
    y: "28%",
    size: "md",
    depth: 0.35,
    description: "Selected case studies",
  },
  {
    id: "writing",
    label: "Writing",
    href: "/posts/",
    kind: "moon",
    x: "22%",
    y: "70%",
    size: "sm",
    depth: 0.55,
    description: "Notes and articles",
  },
  {
    id: "contact",
    label: "Contact",
    href: "/#contact",
    kind: "probe",
    x: "78%",
    y: "74%",
    size: "sm",
    depth: 0.7,
    description: "Start a conversation",
  },
];
