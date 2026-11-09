export interface RadioStation {
  uuid: string;
  label: string;
  homepage: string;
  fallbackUrl?: string;
}

// The Radio Browser API is open source and requires no key. Keep the station
// list curated and add a local fallback URL for every station you enable.
export const radio = {
  apiBase: "https://all.api.radio-browser.info",
  fallbackApiBases: ["https://de1.api.radio-browser.info"],
  tags: ["ambient", "space", "chillout", "lofi", "downtempo"],
  maxStations: 6,
  defaultVolume: 0.6,
  stations: [] as RadioStation[],
} as const;
