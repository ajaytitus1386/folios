# Quick reference

Short map for day-to-day edits after the Astro scaffold.

## Commands

```bash
npm ci          # clean install from the lockfile
npm run dev     # local site; drafts are visible here
npm run check   # Astro/TypeScript/content checks
npm run build   # checks + static build into dist/
npm run preview # preview the built dist/
```

Use `npm run build` before committing content or component changes.

## What lives where

| I want to... | Put it here |
| --- | --- |
| Add a reusable page component | `src/components/` |
| Add a low-level UI primitive | `src/components/ui/` |
| Add a component used inside MDX | `src/components/mdx/` |
| Add a UI icon | `@lucide/astro`; see [icons](icons.md) |
| Add the optional solar-system hero | `src/components/hero/` |
| Change the header, drawer, or floating dock | `src/components/SiteHeader.astro` |
| Build or restyle the experience timeline | `src/components/experience/ExperienceTimeline.astro` |
| Add the optional radio player | `src/components/radio/` and `src/scripts/radio.ts` |
| Add a page or route | `src/pages/` |
| Add a shared page shell | `src/layouts/` |
| Add site identity, nav, contact, feature flags | `src/data/site.ts` |
| Add verified work history | `src/data/experience.ts` |
| Add education and skill groups | `src/data/about.ts` |
| Configure the optional solar hero | `src/data/hero.ts` |
| Change the whole solar-system scale | `--solar-scale` in `src/styles/tokens.css` |
| Configure the optional radio stations | `src/data/radio.ts` |
| Add global design tokens | `src/styles/tokens.css` |
| Add base element styles | `src/styles/global.css` |
| Style rendered MDX | `src/styles/prose.css` |
| Add local fonts | `public/fonts/` + `src/styles/fonts.css` |
| Add a project | `src/content/projects/<name>.mdx` |
| Add a content entry | `src/content/posts/<name>.mdx` |
| Change publication/sort rules | `src/lib/content.ts` |
| Change metadata fields | `src/content.config.ts` |
| Change production URL metadata | `astro.config.mjs` + `src/data/site.ts` |
| Change Cloudflare headers | `public/_headers` |
| Change Node pin | `.node-version` |

## Add a component

1. Create a focused `.astro` file in `src/components/` (or the relevant subfolder).
2. Define a typed `Props` interface in the frontmatter.
3. Use `class:list` for variants and slots for composition.
4. Keep layout/content copy out of the component when it belongs in `src/data/` or MDX.
5. Put component geometry in the component's scoped `<style>` block.
6. Use global tokens from `tokens.css`; do not hard-code a new palette.
7. Add a usage example on the page that needs it.

Small example:

```astro
---
interface Props {
  title: string;
  tone?: "cyan" | "amber";
}

const { title, tone = "cyan" } = Astro.props;
---

<section class:list={["panel", `panel--${tone}`]}>
  <h2>{title}</h2>
  <slot />
</section>
```

Promote a component into `src/components/` when it is reused. Keep one-off markup in the page until then. Do not create a second near-identical card/button.

### Add a component inside MDX

1. Create the component under `src/components/mdx/`.
2. Import it at the top of the MDX file with a path relative to that MDX file.
3. Use it in the body.

```mdx
import Callout from "../../components/mdx/Callout.astro";

<Callout tone="amber" title="Implementation note">
  This is a note, not a verified result.
</Callout>
```

No React integration is needed for `.astro` components.

### Add an icon

Use the installed `@lucide/astro` package:

```astro
---
import { ChevronDown, ArrowUpRight } from "@lucide/astro";
---

<ChevronDown size={16} stroke-width={1.5} />
<ArrowUpRight size={16} stroke-width={1.5} />
```

Icons inherit `currentColor`, are inline SVG, and are tree-shaken by named import. For icon-only controls, label the button or link, not the icon. Full instructions are in [icons.md](icons.md).

### shadcn and other component libraries

The baseline deliberately has no React, Tailwind, or shadcn. Do not add them for static layout.

If a genuinely interactive component justifies the cost, read the [implementation plan section on shadcn](implementation-plan.md#62-shadcn-as-an-optional-island-layer) first. The short version:

- shadcn's Astro path currently adds React and Tailwind.
- Put generated code under `src/components/shadcn/`, separate from native components.
- Use it only inside a hydrated island; static sections stay `.astro`.
- Map shadcn's semantic variables to the existing `--color-*` tokens.
- Hydrate with `client:visible` or `client:idle`, not `client:load` by default.
- Re-measure the JS budget before keeping it.

## Add or change styles

### Design tokens

Edit `src/styles/tokens.css` for colors, fonts, spacing, radii, shadows, motion, and z-index. Change the token, not every usage.

Add a new token only when it has a semantic role. Prefer `--color-accent` over a new one-off cyan.

### Global styles

Edit `src/styles/global.css` for resets, body defaults, links, focus, skip links, layout utilities, and reduced motion. Keep accessibility rules here.

### MDX prose

Edit `src/styles/prose.css` for headings, lists, code, tables, quotes, and images inside `.prose`. Rendered MDX descendants may need `:global()` when styled from a scoped parent.

### Component styles

Keep component-specific rules in that component's `<style>` block. Prefer CSS Grid/Flexbox and the shared spacing tokens.

### Fonts

Space Grotesk and JetBrains Mono are installed as local variable WOFF2 files in `public/fonts/`, with OFL notices beside them.

- The family stacks live in `src/styles/tokens.css`.
- The `@font-face` rules and Unicode ranges live in `src/styles/fonts.css`.
- The Latin files are preloaded in `src/layouts/BaseLayout.astro`.
- Latin Extended files load only when needed.
- To add another family, put the licensed WOFF2 file and notice in `public/fonts/`, add a token stack, add `@font-face` rules, and preload only the critical file.

The site never requests a remote font.

Breakpoints currently used in the scaffold: `40rem`, `48rem`, `60rem`, `64rem`, and `80rem`. Keep new responsive rules consistent with those values.

## Add a project

1. Copy `docs/templates/project.mdx` to `src/content/projects/<kebab-case>.mdx`.
2. Keep `draft: true` while editing.
3. Add images under `src/content/projects/<kebab-case>/`.
4. Fill the required frontmatter:

```yaml
---
title: "Project title"
description: "A specific summary of the problem, contribution, and outcome."
draft: true
tags: ["typescript", "design-systems"]
role: "Your verified contribution"
status: completed
stack: ["Astro", "TypeScript", "CSS"]
featured: false
order: 100
---
```

Optional fields: `cover`, `coverAlt`, `year`, `liveUrl`, `repoUrl`, `category`, `descriptor`, `bento`, `accent`, `gallery`. Only add `liveUrl` or `repoUrl` when the link works and uses HTTPS. If you add `cover`, `coverAlt` is required. Use `bento` (`feature` or `standard`) and `accent` (`cyan`, `teal`, `amber`, `bone`, or `coral`) to shape its homepage tile.

5. Run `npm run dev`; the draft appears with a Draft badge.
6. Replace the template body with the real case study.
7. Set `draft: false` when it is approved.
8. Run `npm run check` and `npm run build`.

The filename becomes the URL: `/projects/<kebab-case>/`. Do not add a `slug` frontmatter field. If you rename a published file, add a redirect in `public/_redirects`.

`featured: true` adds it to the homepage bento. `order` sorts it; lower numbers appear first. The first featured project should use `bento: feature` so it spans two of the three homepage columns.

## Add a content entry

Content highlights videos and posts published elsewhere, with a short write-up stored locally.

1. Copy `docs/templates/post.mdx` to `src/content/posts/<kebab-case>.mdx`.
2. Keep `draft: true` while editing.
3. Use a real quoted date, an external HTTPS URL, and the matching platform:

```yaml
---
title: "Content title"
description: "A useful summary of the post or video."
draft: true
publishedAt: "2026-11-09"
platform: youtube # youtube | linkedin | website
externalUrl: "https://www.youtube.com/watch?v=..."
cover: ./content-title/thumbnail.webp
coverAlt: "Describe the thumbnail"
---
```

4. Store images under `src/content/posts/<kebab-case>/`.
5. Run `npm run dev` to preview `/content/<kebab-case>/`.
6. Set `draft: false` and run `npm run check` and `npm run build`.

The homepage shows the three newest entries. Each row displays the date, title, summary, platform CTA, and a thumbnail; tags are not shown. `cover` supplies the thumbnail and falls back to a platform icon when absent. `externalUrl` opens in a new tab, while the title links to the local write-up. The detail page repeats the external CTA.

Content sorts newest first. A future `publishedAt` is excluded from production even when `draft: false`. Use `updatedAt` for a later correction; do not silently rewrite the publication date.

## Images

- Put optimizable images beside the content file.
- Use Markdown images in MDX, for example:

```md
![Meaningful alt text](./project-name/diagram.webp)
```

- Use frontmatter `cover` for a project card or content thumbnail; add `coverAlt`.
- Use `public/` only for stable assets such as the favicon, social image, fonts, and headers.
- Do not use remote image URLs in content.

## Add or change site data

`src/data/site.ts` owns:

- Name, title, description, intro, about copy.
- Production URL placeholder.
- Email and social links, including each link's `icon` and `accent`.
- Primary navigation.
- `features.solarSystem` and `features.radio`.

Keep the URL identical in `src/data/site.ts` and `astro.config.mjs`.

### Contact links

`site.social` drives the contact card. Each entry has a label, URL, `icon`, and `accent`:

| Platform | Icon | Accent |
| --- | --- | --- |
| GitHub | `github` | `bone` |
| LinkedIn | `linkedin` | `teal` |
| Dribbble | `dribbble` | `coral` |

The matching classes live in `src/pages/index.astro` (`contact-link--bone`, `contact-link--teal`, `contact-link--coral`). Brand icons come from `SocialIcon.astro`. The drawer shows GitHub and LinkedIn icon links, while the footer intentionally filters `site.social` to GitHub only. Update the filters in `src/components/SiteHeader.astro` or `src/components/SiteFooter.astro` if that changes.

`src/data/experience.ts` owns the work timeline: role, organization, location, dates, summary, expandable highlights, stack chips, and optional peer notes. Keep entries newest-first and omit education, which lives in `src/data/about.ts`. Add only facts you can support; the current summaries and metrics come from the owner's resume and Tars role notes and still need owner verification.

`src/data/hero.ts` owns the four optional solar bodies. Keep each `href` pointed at a real section or page.

`src/data/radio.ts` owns the optional API base, tags, and curated station list. Do not enable `features.radio` until the stations, fallback URLs, attribution, and privacy notice are approved.

## Experience timeline

`src/components/experience/ExperienceTimeline.astro` renders the newest-first roles from `src/data/experience.ts`. A small scroll listener fills the left rail through `--timeline-progress` and marks nodes active as cards enter view. Each card uses a native `<details>` element for its extended bullet list, with a height/opacity transition on open and close. The newest role is open by default, and reduced-motion visitors get the fully drawn rail plus instant toggles.

Add an optional `link: { label, href }` to a role to show a small external-link button beside the organization. Education stays in the About section and `src/data/about.ts`. The native details fallback still opens and closes without JavaScript.

Each role can also include `peerNotes: [{ quote, name, role }]`, rendered as a card footer by `src/components/experience/PeerNotes.astro`; the component handles one or more notes. A note can set `avatar` to a public path such as `/avatars/name.webp` (or an absolute URL) and `linkedin` to a full profile URL. Missing avatars fall back to initials and missing LinkedIn values render no icon. Replace the current placeholder notes and get each person's approval before publishing; do not invent quotes.

## Projects bento

`src/components/projects/ProjectBento.astro` renders the homepage tiles from featured project MDX. Tile size and accent come from each project's `bento` and `accent` fields; `category` and `descriptor` supply the two top-row labels. The layout is three columns at desktop: one `feature` tile spans two columns, and every `standard` tile is 1x1.

The card media is a full-bleed background slideshow. Copy sits in the lower foreground with a transparent-to-solid gradient. With no gallery, every tile uses the shared `src/assets/projects/bento-placeholder.webp` (4:3), loaded lazily. Add images to a project's `gallery` array to replace it:

```yaml
gallery:
  - src: "./canvex/slide-01.webp"
    alt: "Canvex workspace showing a drawing canvas"
  - src: "./canvex/slide-02.webp"
    alt: "Canvex tool palette and layer controls"
```

Relative paths resolve beside the MDX file. The first slide is what renders without JavaScript; the remaining slides lazy-load. The slideshow crossfades every 5.6 seconds, pauses on hover/focus, and does not auto-advance under reduced motion. `cover` remains the archive and detail-page image.

The footer always has `Inspect` (case study). `Live` only appears when that project has a `liveUrl`; add one to show the second CTA.

The bento intentionally omits draft and status chrome. The five current entries (`canvex`, `harper`, `dudo`, `screendle`, `folio`) are lorem-ipsum drafts and stay out of production builds until `draft: false` is set. The archive at `/projects/` keeps using `ProjectGrid.astro` and still marks drafts.

### Change a card's accent

Set `accent` in that project's MDX. The values map to existing design tokens in `ProjectBento.astro`:

| Value | Token | Color |
| --- | --- | --- |
| `cyan` | `--color-accent` | `#95fbff` |
| `teal` | `--color-accent-strong` | `#5ce1e6` |
| `amber` | `--color-amber` | `#ffb77a` |
| `bone` | `--body-projects` | `#c6d595` |
| `coral` | `--color-danger` | `#ffb4ab` |

Current assignments: Canvex `cyan`, Harper `amber`, Dudo `bone`, Screendle `coral`, Folio `teal`.

To add another token-backed accent, add its name to the `accent` enum in `src/content.config.ts`, add a `.bento-card--accent-<name>` block in `ProjectBento.astro` with `--card-accent`, `--card-border`, and `--card-soft`, then set `accent: <name>` in the MDX.

## Add a page

1. Create `src/pages/<route>.astro` (or `src/pages/<route>/index.astro`).
2. Wrap it in `src/layouts/BaseLayout.astro`.
3. Use `SectionHeading`, `ButtonLink`, and existing components.
4. Add the route to `site.nav` if it belongs in the header.
5. Add the page link to `public/_redirects` only if it replaces an old public URL.
6. Run `npm run check` and `npm run build`.

Dynamic content routes live in `src/pages/projects/[...id].astro` and `src/pages/content/[...id].astro`. They generate pages from the content collections; do not create a file per route.

## Header and drawer

`src/components/SiteHeader.astro` owns the brand, desktop navigation, radio waveform mark, mobile menu button, and the `<dialog>` drawer.

- Above `64rem`, the five nav links sit inline in the header.
- At or below `64rem`, the links move into the drawer. The brand, waveform, and menu button stay in the header.
- The drawer has no visible title; its accessible name is `Menu`. It contains the mono nav links, the email address, and GitHub/LinkedIn icon links at the bottom.
- The drawer is a native modal `<dialog>`: focus moves to the close button, Escape and backdrop clicks close it, and the page scroll is locked while it is open.
- After 400px of scroll the header floats. On desktop it docks near the bottom edge; on small screens it becomes a compact full-width dock. The mobile dock reserves safe-area space at the bottom.
- The radio waveform is a status mark. It will become the compact player control when `features.radio` ships; the drawer already has a conditional radio slot (`data-drawer-radio`).

To change the breakpoint, update the `64rem` media queries and the mobile `changeHeaderMobile` keyframes in `SiteHeader.astro`. Keep the drawer toggle's `aria-controls` pointed at `#site-drawer`.

## Publication rules

- `draft: true` is the safe default.
- Drafts appear in `npm run dev`; archive cards carry a Draft badge while the homepage bento omits it.
- Production builds include only `draft: false`.
- Content entries also require `publishedAt` on or before the build date in `site.timeZone` (`Asia/Kolkata`).
- The same predicate drives indexes, detail routes, homepage cards, RSS, and sitemap.
- Change the policy in `src/lib/content.ts`, not in individual pages.

## Optional features

`features.solarSystem` is enabled; `features.radio` is still off in `src/data/site.ts`.

### Solar-system hero

About is the central star; Experience, Projects, Content, and Contact orbit outward. Orbit lines are static SVG and bodies move with CSS motion paths. Edit positions, speeds, phases, labels, and links in `src/data/hero.ts`.

Each body has a palette-derived material color and surface treatment. Directional shading rotates with the orbit so the dark side faces outward; the binary nodes share one shade calculation. Experience is a binary pair: two probe-sized copper nodes connected by a faint cyan tether, spinning locally while its center follows the solar orbit. Orbits use individual tilt angles, including near-vertical planes. The component pauses the body and binary spin on hover/focus, shows only one name tag in a top layer above all bodies, and switches to static positions for reduced motion.

Orbit planes also depth-sort against the central star. Bodies on the lower half of the tilted orbit render above the sun; bodies on the upper half render behind it. The plane z-index is calculated from the same orbit angle, with the plain orbit-order z-index kept as a fallback.

Below `60rem`, the solar system is centered behind the hero copy as a scaled-up, slightly blurred background. It is inert and removed from the tab order there; the header drawer is the labeled navigation path. The foreground copy and the scroll cue sit above it.

Use `--solar-scale` in `src/styles/tokens.css` to resize the complete system. For individual changes, edit orbit `rx`/`ry`/`tilt` in `src/data/hero.ts` or a body’s disc rule in `SolarSystem.astro`. See [hero solar system](hero-solar-system.md) for the tweak points and acceptance checks.

### Radio player

Set `features.radio: true` only after adding curated stations to `src/data/radio.ts`. The shell loads no audio or API data until the visitor presses play. Station streams, fallback URLs, attribution, and the privacy notice need approval. Cross-page persistence is not enabled by default. See [implementation plan section 10](implementation-plan.md#10-proposed-feature-b-radio-player).

## Cloudflare Pages

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Output directory | `dist` |
| Root directory | Blank/`/` when `folios` is the repository root |
| Node | Numeric value matching `.node-version` |
| Adapter | None |

Check that `dist/404.html` exists and that unknown URLs return 404, not the homepage. Do not add an SPA catch-all. Use the production domain in `astro.config.mjs` and `src/data/site.ts` before launch.

## Do not edit or commit

- `dist/`, `.astro/`, and `node_modules/`.
- `package-lock.json` by hand; change dependencies through npm.
- `docs/design/reference/`; it is an archive, not app code.
- Planning README files under `public/`; the directory is deployed as-is.
- The sample `example-project.mdx` and `example-post.mdx` are drafts for layout preview. Delete or replace them when real content exists.

## Related docs

- [Implementation plan](implementation-plan.md)
- [Architecture](architecture.md)
- [Content model](content-model.md)
- [Deployment plan](deployment.md)
- [Roadmap](roadmap.md)
