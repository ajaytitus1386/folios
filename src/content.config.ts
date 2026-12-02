import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const tags = z
  .array(z.string().trim().min(1))
  .default([])
  .transform((values) => [...new Set(values.map((value) => value.toLowerCase()))]);

const shared = {
  title: z.string().trim().min(1),
  description: z.string().trim().min(1).max(300),
  draft: z.boolean().default(true),
  cover: z.any().optional(),
  coverAlt: z.string().trim().min(1).optional(),
};

const projects = defineCollection({
  loader: glob({
    base: "./src/content/projects",
    pattern: "*.mdx",
  }),
  schema: ({ image }) =>
    z
      .object({
        ...shared,
        cover: image().optional(),
        tags,
        role: z.string().trim().min(1),
        status: z.enum(["active", "completed", "archived"]),
        stack: z.array(z.string().trim().min(1)).min(1),
        featured: z.boolean().default(false),
        order: z.number().int().nonnegative().default(100),
        year: z.number().int().min(1900).max(2100).optional(),
        category: z.string().trim().min(1).optional(),
        descriptor: z.string().trim().min(1).optional(),
        bento: z.enum(["feature", "standard"]).default("standard"),
        accent: z.enum(["cyan", "teal", "amber", "bone", "coral"]).default("cyan"),
        gallery: z
          .array(
            z
              .object({
                src: image(),
                alt: z.string().trim().min(1),
              })
              .strict(),
          )
          .default([]),
        liveUrl: z
          .url()
          .refine((value) => value.startsWith("https://"), {
            message: "liveUrl must use HTTPS",
          })
          .optional(),
        repoUrl: z
          .url()
          .refine((value) => value.startsWith("https://"), {
            message: "repoUrl must use HTTPS",
          })
          .optional(),
      })
      .strict()
      .superRefine((data, context) => {
        if (data.cover && !data.coverAlt) {
          context.addIssue({
            code: "custom",
            path: ["coverAlt"],
            message: "coverAlt is required when cover is set",
          });
        }
        if (!data.cover && data.coverAlt) {
          context.addIssue({
            code: "custom",
            path: ["coverAlt"],
            message: "coverAlt cannot be set without cover",
          });
        }
      }),
});

const posts = defineCollection({
  loader: glob({
    base: "./src/content/posts",
    pattern: "*.mdx",
  }),
  schema: ({ image }) =>
    z
      .object({
        ...shared,
        cover: image().optional(),
        publishedAt: z.coerce.date(),
        updatedAt: z.coerce.date().optional(),
        platform: z.enum(["youtube", "linkedin", "website"]).default("website"),
        externalUrl: z
          .url()
          .refine((value) => value.startsWith("https://"), {
            message: "externalUrl must use HTTPS",
          }),
      })
      .strict()
      .superRefine((data, context) => {
        if (data.cover && !data.coverAlt) {
          context.addIssue({
            code: "custom",
            path: ["coverAlt"],
            message: "coverAlt is required when cover is set",
          });
        }
        if (!data.cover && data.coverAlt) {
          context.addIssue({
            code: "custom",
            path: ["coverAlt"],
            message: "coverAlt cannot be set without cover",
          });
        }
        if (
          data.updatedAt &&
          data.updatedAt.getTime() < data.publishedAt.getTime()
        ) {
          context.addIssue({
            code: "custom",
            path: ["updatedAt"],
            message: "updatedAt cannot be earlier than publishedAt",
          });
        }
      }),
});

export const collections = { projects, posts };
