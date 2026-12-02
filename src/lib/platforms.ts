export type ContentPlatform = "youtube" | "linkedin" | "website";

export const contentPlatformLabel: Record<ContentPlatform, string> = {
  youtube: "YouTube",
  linkedin: "LinkedIn",
  website: "Website",
};

export const contentPlatformCta: Record<ContentPlatform, string> = {
  youtube: "Watch on YouTube",
  linkedin: "Read on LinkedIn",
  website: "Visit original",
};
