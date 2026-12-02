# Content entries

Add content entry MDX here. Each entry highlights a video or post published on another platform and keeps a short local write-up.

1. Copy `docs/templates/post.mdx` to a lowercase kebab-case filename.
2. Keep `draft: true` while editing; drafts appear only in `npm run dev`.
3. Use a real quoted `publishedAt` date in `YYYY-MM-DD` form.
4. Set `platform` to `youtube`, `linkedin`, or `website`, and add the original `externalUrl`.
5. Store thumbnail images in a same-named directory and point `cover` at one.
6. Set `draft: false` only when the entry is ready to publish.
7. Run `npm run check` and `npm run build` before committing.

The loader matches top-level `*.mdx` only, so this README and nested asset folders are excluded. Future-dated entries are excluded from production builds until the date passes. See `docs/quick-reference.md` for the short workflow.
