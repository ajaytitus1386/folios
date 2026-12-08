# MDX project and content contract

Status: implemented in `src/content.config.ts`, with shared publication/sort rules in `src/lib/content.ts`. Templates remain in `docs/templates/`, outside loaded collections so they can never accidentally publish. See [quick-reference.md](quick-reference.md) for the short authoring workflow.

## File organization and stable URLs

Use one top-level MDX document per item and a same-named asset directory:

```text
src/content/projects/
  harper.mdx
  harper/
    cover.webp
    dashboard.webp
src/content/posts/
  resilient-interfaces.mdx
  resilient-interfaces/
    architecture.svg
```

Each collection's glob loader uses `pattern: '*.mdx'`, not a recursive Markdown glob; this excludes README files and nested assets. The file basename is the public `id` (e.g. `harper`), restricted by validation to lowercase kebab-case `[a-z0-9]+(?:-[a-z0-9]+)*`. Routes are `/projects/harper/` and `/content/resilient-interfaces/`. Do not put `slug` or `layout` in frontmatter: use collection layouts and one filename-derived URL policy. Renaming a published file changes its URL and requires an explicit redirect. Validate uniqueness in each collection/output route namespace; do not silently allow a loader override to mask collisions.

## Shared metadata

| Field | Requirement |
| --- | --- |
| `title` | Required nonempty human-readable string. |
| `description` | Required nonempty summary; recommend 80–180 characters, review actual search/social output. |
| `draft` | Boolean, default `true` as a safe authoring choice; explicitly set `false` to publish. |
| `cover` | Optional local path resolved using schema `image()`; never a remote URL. |
| `coverAlt` | Required meaningful text if a cover exists; reject orphan alt text without a cover. |

Shared schemas should be strict enough to reject unknown/misspelled metadata fields. If using schema defaults, test their behavior with MDX frontmatter. Every imported image also needs an appropriate alt description; decorative SVG can use empty alt/`aria-hidden` intentionally.

## Project metadata

| Field | Requirement |
| --- | --- |
| `role` | Required string identifying the author's responsibility. |
| `status` | Required enum: `active`, `completed`, or `archived`; describes the project, not proof that an external site is available. |
| `stack` | Nonempty array of technologies, replacing Portio's pipe-separated string. |
| `tags` | String array, default empty; trimmed lowercase tags, no duplicate values. No auto-generated taxonomy pages in v1. |
| `featured` | Boolean, default false. |
| `order` | Nonnegative integer, default 100; explicit ascending order, then title and ID for deterministic ties. |
| `year` | Optional integer, only if verified; do not invent precise dates from screenshot text. |
| `category` | Optional short label shown in the homepage bento, such as `Creative tool` or `AI platform`. |
| `descriptor` | Optional muted label opposite the category, such as `Open source` or `Multiplayer`. |
| `bento` | Optional homepage tile size: `feature` (two of three columns) or `standard` (one column); defaults to `standard`. |
| `accent` | Optional bento accent: `cyan`, `teal`, `amber`, `bone`, or `coral`; defaults to `cyan`. |
| `gallery` | Optional array of `{ src, alt }` local images for the bento background slideshow. The first image is the no-JavaScript fallback. Falls back to one shared placeholder when empty. |
| `liveUrl`, `repoUrl` | Optional absolute HTTPS URLs. Omit missing links rather than using `#` or placeholder destinations. |

Body sections: context/problem, role and scope, constraints, approach and tradeoffs, outcomes, lessons. Outcomes may be qualitative; never fabricate numbers. Homepage selects featured published projects; project index and generated detail routes share the same publication predicate. The bento crossfades gallery images every 5.6 seconds, pauses on hover/focus, and does not auto-advance under reduced motion. The five current homepage projects are placeholder drafts: they render only in `npm run dev` until their copy is approved and `draft: false` is set.

## Content metadata

| Field | Requirement |
| --- | --- |
| `publishedAt` | Required quoted ISO date `YYYY-MM-DD`; validate calendar validity, not just a regex or permissive date coercion. |
| `updatedAt` | Optional quoted ISO date, not earlier than publication and not in the future for public entries. |
| `platform` | Enum: `youtube`, `linkedin`, or `website`; selects the CTA icon and label. Defaults to `website`. |
| `externalUrl` | Required absolute HTTPS URL to the original platform post or video. Opens in a new tab. |
| `cover` | Optional local image used as the right-side thumbnail; falls back to a platform-icon tile. |

Interpret publication dates as calendar dates in `site.timeZone` (`Asia/Kolkata`), not the visitor's timezone. Content sorts by publication descending, then ID. A future-dated entry is excluded even if `draft: false`. Capture one build-time date key for all queries, so a post dated today is visible for the whole local day and route/feed/index/sitemap decisions cannot diverge around midnight. Tags are intentionally not part of the content schema or row display. The homepage limits the section to the three newest entries; the archive lists everything visible. `externalUrl` is the platform CTA, while the title links to the local write-up.

Body sections are editorially flexible. Start with ordinary Markdown; add reusable `.astro` components only when Markdown cannot express the content. Use fenced code blocks with language labels for build-time highlighting. Avoid raw HTML with arbitrary inline scripts, unnecessary JSX logic, and embedded remote resources.

## Rendering and publication

1. Build-time collections are defined in `src/content.config.ts` with `glob` from `astro/loaders`, using the current schema APIs supported by the locked release.
2. Read via `getCollection()` from `astro:content`; validate the shared authoring and URL invariants.
3. Centralize public selection: project `draft === false`; content `draft === false && publishedAt <= build cutoff`.
4. `getStaticPaths()` uses only public entries, not all entries with a hidden card. Indexes, homepage selections, RSS, sitemap, related content, and public search indexes (if added later) must use the same policy.
5. Render with `const { Content, headings } = await render(entry)` and `<Content />`. Collections do not generate routes themselves.
6. Resolve frontmatter images through `image()` and render via Astro image components. MDX body image paths are relative to that document; verify generated dimensions and output.
7. Use `.prose`-bounded global typography for rendered Markdown, not assumptions that scoped layout styles automatically reach MDX children.

MDX compiles executable code. Only trusted repository authors may submit it; do not build arbitrary public user input as MDX. Validate changes through review. Scheduled publication requires another build at/after the date; no automatic build scheduler is included in v1.

## Required implementation tests

- Invalid metadata, impossible dates, duplicate/public URL collisions, and cover-without-alt fail checks.
- Draft project/content and future content have no generated detail HTML, list cards, sitemap, or feed entry.
- Content sorts correctly; project order ties are deterministic, including an explicit `order: 0`.
- Empty collections render honest empty states and valid feeds/sitemaps without placeholder content.
- Project without live/repository link renders no fake CTA; missing optional cover is supported.
- Local image/MDX component imports resolve in a clean build; assets do not rely on `../Portio` or sibling references.
