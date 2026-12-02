import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { site } from "../data/site";
import { getVisiblePosts } from "../lib/content";
import { contentPath } from "../lib/routes";

export async function GET(context: APIContext) {
  const posts = await getVisiblePosts();

  return rss({
    title: site.title,
    description: site.description,
    site: context.site ?? new URL(site.url),
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.publishedAt,
      link: contentPath(post.id),
    })),
    customData: "<language>en-us</language>",
  });
}
