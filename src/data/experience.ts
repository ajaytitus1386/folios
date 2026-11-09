export interface ExperienceEntry {
  role: string;
  organization: string;
  start: string;
  end?: string;
  summary: string;
  highlights?: string[];
}

// Add only verified roles, dates, and outcomes.
export const experience: ExperienceEntry[] = [];
