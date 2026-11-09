# Post content

Add original post MDX here.

1. Copy `docs/templates/post.mdx` to a lowercase kebab-case filename.
2. Keep `draft: true` while editing; drafts appear only in `npm run dev`.
3. Use a real quoted `publishedAt` date in `YYYY-MM-DD` form.
4. Store article images in a same-named directory.
5. Set `draft: false` only when the article is ready to publish.
6. Run `npm run check` and `npm run build` before committing.

The loader matches top-level `*.mdx` only, so this README and nested asset folders are excluded. Future-dated posts are excluded from production builds until the date passes. See `docs/quick-reference.md` for the short workflow.
