import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

// Keep this origin synchronized with src/data/site.ts.
export default defineConfig({
  site: "https://example.com",
  output: "static",
  trailingSlash: "always",
  integrations: [mdx(), sitemap()],
});
