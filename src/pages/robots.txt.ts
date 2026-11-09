import type { APIRoute } from "astro";
import { site } from "../data/site";

export const GET: APIRoute = ({ site: configuredSite }) => {
  const origin = configuredSite ?? new URL(site.url);
  const sitemap = new URL("sitemap-index.xml", origin).href;

  return new Response(`User-agent: *\nAllow: /\nSitemap: ${sitemap}\n`, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
