export type HeroBodyKind = "star" | "planet" | "binary" | "moon" | "probe";

export interface HeroOrbit {
  rx: number;
  ry: number;
  tilt: number;
  duration: string;
  delay: string;
  start: string;
}

export interface HeroBody {
  id: string;
  label: string;
  href: string;
  kind: HeroBodyKind;
  size: "sm" | "md" | "lg";
  description: string;
  binary?: boolean;
  orbit?: HeroOrbit;
}

// About is the central star. The remaining links orbit outward in section order.
// Orbit radii are percentages of the hero container, not physical distances.
// The increasing gaps mirror the inner-to-outer spacing of the solar system.
export const heroBodies: HeroBody[] = [
  {
    id: "about",
    label: "About",
    href: "/#about",
    kind: "star",
    size: "lg",
    description: "The person behind the work",
  },
  {
    id: "experience",
    label: "Experience",
    href: "/#experience",
    kind: "binary",
    size: "md",
    description: "A working history",
    binary: true,
    orbit: {
      rx: 12,
      ry: 7,
      tilt: -10,
      duration: "40s",
      delay: "-8s",
      start: "20%",
    },
  },
  {
    id: "projects",
    label: "Projects",
    href: "/#projects",
    kind: "planet",
    size: "md",
    description: "Selected case studies",
    orbit: {
      rx: 19,
      ry: 11.5,
      tilt: 22,
      duration: "58s",
      delay: "-20s",
      start: "34%",
    },
  },
  {
    id: "content",
    label: "Content",
    href: "/#content",
    kind: "moon",
    size: "sm",
    description: "Videos, posts, and notes",
    orbit: {
      rx: 30,
      ry: 20,
      tilt: 148,
      duration: "76s",
      delay: "-38s",
      start: "50%",
    },
  },
  {
    id: "contact",
    label: "Contact",
    href: "/#contact",
    kind: "probe",
    size: "sm",
    description: "Start a conversation",
    orbit: {
      rx: 45,
      ry: 15,
      tilt: 24,
      duration: "100s",
      delay: "-70s",
      start: "70%",
    },
  },
];
