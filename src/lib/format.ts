import { site } from "../data/site";

const dateFormatter = new Intl.DateTimeFormat("en", {
  year: "numeric",
  month: "short",
  day: "numeric",
  timeZone: site.timeZone,
});

const dateKeyFormatter = new Intl.DateTimeFormat("en-CA", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  timeZone: site.timeZone,
});

export function formatDate(date: Date): string {
  return dateFormatter.format(date);
}

export function formatYear(date: Date): string {
  return new Intl.DateTimeFormat("en", {
    year: "numeric",
    timeZone: site.timeZone,
  }).format(date);
}

export function formatDateKey(date: Date): string {
  const parts = dateKeyFormatter.formatToParts(date);
  const part = (type: "year" | "month" | "day") =>
    parts.find((value) => value.type === type)?.value ?? "";

  return `${part("year")}-${part("month")}-${part("day")}`;
}
