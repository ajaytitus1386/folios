import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

// Keep this origin synchronized with src/data/site.ts.
export default defineConfig({
  site: "https://folios.ajaytitus1386.workers.dev",
  output: "static",
  trailingSlash: "always",
  integrations: [mdx(), sitemap()],
});
