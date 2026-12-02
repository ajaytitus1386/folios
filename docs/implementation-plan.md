# Implementation plan

- Status: draft for owner review
- Date: 2026-11-08
- Baseline: [PRD](PRD.md), [architecture](architecture.md), [content model](content-model.md), [deployment plan](deployment.md), and [ADR 0001](decisions/0001-static-local-first.md)
- Current state: Phase 1 baseline implemented on 2026-11-09. Astro, MDX collections, typed publication helpers, routes, 404, RSS, sitemap, tokens, shared components, local Space Grotesk/JetBrains Mono variable fonts, and draft samples are in place. The CSS/SVG solar-system hero is implemented and enabled on 2026-11-18; visual tuning remains. Phase 2 visual refinement, approved content, and deployment remain pending.
- Day-to-day map: [quick-reference.md](quick-reference.md)

## 1. Outcome

Ship a small, portable static portfolio with:

- Astro static output, MDX projects/posts, and native CSS.
- No required runtime service for reading, navigation, projects, posts, or contact.
- Local fonts, images, SVGs, and a genuine `404.html`.
- A developer workflow simple enough to maintain without a CMS or application server.
- Optional, clearly bounded extensions: a CSS/SVG 2.5D solar-system hero and a user-initiated radio player.

The two proposed features are **not v1 blockers**. They are designed here so the scaffold does not have to be reworked later.

## 2. Delivery sequence

| Phase | Deliverable | Exit condition |
| --- | --- | --- |
| 0 | Owner decisions and content inputs | Stack, design conflicts, domain, component-library choice, and feature scope are confirmed. |
| 1 | Runnable static/content baseline | `npm run check` and `npm run build` pass; home, indexes, detail routes, and 404 render from MDX. |
| 2 | Styling system | Semantic tokens, local fonts, global base, prose styles, and responsive shell are in place. |
| 3 | Content and components | Approved projects/posts migrated; shared Astro components and MDX components implemented. |
| 4 | Quality pass | Accessibility, keyboard, reduced-motion, links, images, responsive, and performance checks pass. |
| 5 | Cloudflare preview | Pages preview serves `dist/`, direct URLs work, unknown URLs return 404, and assets resolve. |
| 6 | Optional features | Solar system and radio are implemented behind flags after v1, each with its own acceptance criteria. |

No dates are assumed. Work in short-lived branches and keep each phase reviewable.

## 3. Target structure

```text
folios/
  astro.config.mjs
  tsconfig.json
  package.json
  package-lock.json
  .node-version
  src/
    content.config.ts
    content/
      projects/
        harper.mdx
        harper/              # local images for one project
      posts/
        example.mdx
        example/             # local images for one post
    data/
      site.ts                # identity, nav, contact, flags
      experience.ts
      hero.ts                # proposed solar-system data
      radio.ts               # proposed radio configuration
    lib/
      content.ts             # publish predicate, sorting, build cutoff
      routes.ts              # URL construction
      format.ts              # dates, reading time if adopted
    layouts/
      BaseLayout.astro
      ProjectLayout.astro
      PostLayout.astro
    components/
      SiteHeader.astro
      SiteFooter.astro
      SectionHeading.astro
      ProjectCard.astro
      ProjectGrid.astro
      ContentList.astro
      hero/
        SolarSystem.astro    # feature flag off by default
        SolarBody.astro
      radio/
        RadioPlayer.astro    # feature flag off by default
      mdx/
        Callout.astro
        Figure.astro
      ui/                    # native primitives
      shadcn/                # optional generated React islands, if approved
    scripts/
      radio.ts               # client behavior for the optional player
    styles/
      tokens.css
      fonts.css
      global.css
      prose.css
    pages/
      index.astro
      projects/index.astro
      projects/[id].astro
      posts/index.astro
      posts/[id].astro
      404.astro
      rss.xml.ts
  public/
    fonts/
    favicon.svg
    social/default.png
    robots.txt
    _headers
    _redirects              # only verified legacy redirects
```

Remove `public/README.md` before the first production build. Astro copies `public/` unchanged, and that planning marker must not be deployed.

## 4. Phase 1: static scaffold

### 4.0 Preconditions

Before changing the filesystem:

- Commit or otherwise preserve the current planning foundation so a failed scaffold cannot erase it.
- Confirm the design token interpretation and rounded-panel decision.
- Confirm that shadcn/React/Tailwind is off for the baseline.
- Choose a supported numeric Node version and verify it locally and in the Pages build image.
- Identify the production origin; it can remain a documented placeholder until DNS is ready, but canonical metadata must not ship with a placeholder.

### 4.1 Scaffold without overwriting planning docs

The existing directory contains docs and reserved source directories. Do not run a generator that can replace `README.md` or the docs tree.

1. Create a temporary minimal Astro project beside `folios`.
2. Copy only the generated `package.json`, `astro.config.mjs`, `tsconfig.json`, and minimal `src/pages` shell into `folios`.
3. Keep the existing `docs/`, `src/content/`, `src/components/`, `src/layouts/`, `src/lib/`, `src/pages/`, `src/styles/`, and `public/` plans.
4. Delete generated sample content, starter assets, and any generated README that conflicts with this repository.

### 4.2 Packages and scripts

Start with the smallest compatible set:

- `astro`
- `@astrojs/mdx`
- `@astrojs/check`
- `typescript`
- `@astrojs/rss` and `@astrojs/sitemap` when those outputs are implemented

Do not add React, Tailwind, Sass, a CSS-in-JS runtime, or a UI library during the baseline phase.

Planned scripts:

```json
{
  "scripts": {
    "dev": "astro dev",
    "check": "astro check",
    "build": "npm run check && astro build",
    "preview": "astro preview"
  }
}
```

Use `npm ci` in clean installs and commit `package-lock.json`. Pin Node with a numeric `.node-version`; the local machine currently reports `24.19.0`. Confirm that exact version is available in the Pages build image before committing it. Do not rely only on `package.json` engines.

### 4.3 Astro configuration

`astro.config.mjs` owns only cross-cutting configuration:

```js
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";

export default defineConfig({
  output: "static",
  site: "https://example.com", // replace with the approved production origin
  integrations: [mdx()],
});
```

- `site` must match `src/data/site.ts` and the production domain.
- Do not add `@astrojs/cloudflare`; this is a static build.
- Add sitemap/React/Tailwind integrations only in the phase that needs them.

### 4.4 Content baseline

1. Implement `src/content.config.ts` with `glob` loaders matching top-level `*.mdx` only.
2. Implement shared publication and sort helpers in `src/lib/content.ts`:
   - Project public: `draft === false`.
   - Post public: `draft === false` and `publishedAt <= build cutoff`.
   - One build-time cutoff used by routes, indexes, homepage, RSS, and sitemap.
   - Deterministic sort: project `order`, then title, then ID; post `publishedAt` descending, then ID.
3. Implement `getStaticPaths()` from the same public selection used by indexes.
4. Render with `render(entry)` from `astro:content`; do not use legacy `entry.render()`.
5. Add a genuine `src/pages/404.astro` so the build emits top-level `dist/404.html`.
6. Add an honest empty state for zero published posts or projects. Do not ship template content as real content.

Drafts should be visible only in `npm run dev` with a visible “Draft” badge. `astro build` must always exclude them. Future-dated posts follow the same rule.

### 4.5 Baseline acceptance

- Clean install, `npm run check`, and `npm run build` succeed.
- One published project and one published post render at their canonical URLs.
- Draft and future content produce no public HTML, cards, feed entries, or sitemap entries.
- Unknown routes produce `dist/404.html`, not a homepage fallback.
- `dist/` contains no `../Portio` references or remote content dependencies.

## 5. Phase 2: styling system

### 5.1 Token ownership

`src/styles/tokens.css` is the single source of truth for visual constants:

```css
:root {
  /* Palette: pending owner confirmation of DESIGN.md vs screenshot */
  --color-canvas: #101419;
  --color-surface: #1c2025;
  --color-surface-raised: #262a30;
  --color-text: #e0e2ea;
  --color-text-muted: #bbc9c9;
  --color-accent: #95fbff;
  --color-accent-strong: #5ce1e6;
  --color-amber: #ffb77a;
  --color-border: #3c4949;

  --font-sans: "Space Grotesk", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;

  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-12: 3rem;
  --space-16: 4rem;

  --radius-sm: 0.375rem;
  --radius-md: 0.75rem;
  --radius-lg: 1.25rem;

  --duration-fast: 120ms;
  --duration-base: 240ms;
  --ease-standard: cubic-bezier(0.2, 0, 0, 1);

  --z-header: 20;
  --z-radio: 30;
}
```

Verify actual contrast after choosing final color pairs. The export’s AAA claim is not evidence.

### 5.2 Global, prose, and component layers

- `global.css`: reset, body background/text, link behavior, focus-visible ring, skip link, selection, reduced-motion rules.
- `fonts.css`: local `@font-face` declarations and `font-display: swap`; preload only critical weights.
- `prose.css`: headings, lists, blockquotes, tables, inline code, fenced code, figures, and links inside `.prose`.
- Component-specific geometry lives in Astro scoped styles or a component-adjacent stylesheet.
- Use `:global()` only when styling rendered MDX descendants inside a scoped parent.
- Prefer CSS Grid/Flexbox and fluid `clamp()` values over a utility framework.
- Breakpoints are documented constants: `48rem`, `64rem`, and `80rem`. Keep them consistent because CSS custom properties cannot be used in media queries.

### 5.3 Local assets

- Put WOFF2 files and font licenses in `public/fonts/`.
- Keep optimizable article/project images under `src/content/`; use `public/` only for stable assets such as favicons and the social image.
- Use inline SVG or local SVG files for icons and the orbital graphic. Do not add an icon font or CDN.
- Self-host the two typefaces shown in the design. Confirm license files and asset rights before publishing.

## 6. Phase 3: component system

### 6.1 Native Astro components first

Use small, composable `.astro` components:

- Primitives: `ButtonLink`, `Tag`, `Panel`, `SectionHeading`.
- Patterns: `ProjectCard`, `ProjectGrid`, `ContentList`, `ExperienceTimeline`.
- Layout: `BaseLayout`, `ProjectLayout`, `PostLayout`.
- MDX-only: `Callout`, `Figure`.

Conventions:

- Define a typed `Props` interface in frontmatter.
- Use `class:list` for variants and state.
- Use slots for composition instead of boolean props for arbitrary content.
- Use CSS custom properties for per-instance geometry or tone.
- Keep global data in `src/data/`, content in `src/content/`, and presentation in `src/components/`.
- Do not fetch third-party content from a presentational component.

Example extension pattern:

```astro
---
interface Props {
  title: string;
  eyebrow?: string;
  tone?: "cyan" | "amber" | "neutral";
}

const { title, eyebrow, tone = "cyan" } = Astro.props;
---

<section class:list={["panel", `panel--${tone}`]}>
  {eyebrow && <p class="eyebrow">{eyebrow}</p>}
  <h2>{title}</h2>
  <slot />
</section>

<style>
  .panel {
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    padding: var(--space-6);
  }
  .panel--amber { --panel-accent: var(--color-amber); }
  .panel--cyan { --panel-accent: var(--color-accent); }
</style>
```

To extend it, add a documented variant to the union, add matching CSS, and add a usage example. Do not fork a second near-identical component.

### 6.2 shadcn as an optional island layer

shadcn/ui is a copy-in component registry, not a dependency-free Astro component kit. The current official Astro setup still requires React and Tailwind CSS. That changes the bundle and dependency profile, so it is **not enabled by default**.

Use it only if all of these are true:

- A component is genuinely interactive or has a nontrivial accessible primitive.
- Native HTML (`<details>`, `<dialog>`, form controls) or a small Astro component is not sufficient.
- The owner accepts React, Tailwind, and the additional client JavaScript.
- The JS budget is updated and measured.

Integration path in a branch, after owner approval:

```bash
npx astro add react
npx astro add tailwind
npx shadcn@latest init
npx shadcn@latest add button
```

Then:

1. Add the `@/*` path alias if it is not already present.
2. Configure `components.json` to place generated components under `src/components/shadcn`, keeping native components separate.
3. Add a token bridge in `global.css` so shadcn’s semantic variables (`--background`, `--foreground`, `--primary`, etc.) resolve to the existing `--color-*` tokens. Do not create a second palette.
4. Wrap interactive primitives in a `.tsx` island. Static/presentational pieces can render without a client directive, but they still use React source.
5. Hydrate only what needs it: `client:visible` or `client:idle` for below-fold widgets; `client:load` only for an above-fold control that cannot wait.
6. Keep generated source in Git and edit it directly when extending. Review CLI diffs rather than accepting them blindly.
7. Re-measure compressed JS and CSS. If the homepage budget is exceeded, replace the component with native HTML/CSS.

Extending a generated component:

1. Add it with the CLI, then edit the copied file under `src/components/shadcn`.
2. Keep the generated `data-slot` attributes and focus/keyboard behavior.
3. Add variants through the existing variant helper or a small `class:list`-style conditional, not a second button/card implementation.
4. Preserve the token bridge. Use semantic classes or CSS variables instead of hard-coded colors.
5. Test the island with JavaScript disabled, keyboard-only, and reduced motion. Presentational pieces should still render meaningful static HTML.
6. Re-run the build and inspect the actual client bundle before committing.

Example boundary:

```astro
---
import { StationPicker } from "../components/shadcn/StationPicker";
---

<StationPicker client:visible />
```

Do not use shadcn for the page shell, hero layout, project cards, prose, or static navigation. Those stay native Astro/CSS.

If React is undesirable, use an Astro-native copy-in library or copy accessible patterns manually. Do not install a component library “just in case.”

## 7. Phase 4: MDX authoring

### 7.1 Add or edit a project

1. Copy `docs/templates/project.mdx` to `src/content/projects/<kebab-case-name>.mdx`.
2. Keep `draft: true` until the content is reviewed.
3. Put project images in `src/content/projects/<kebab-case-name>/`.
4. Fill the required metadata: `title`, `description`, `role`, `status`, `stack`, `order`, `featured`.
5. Add optional `cover` and `coverAlt`, `year`, `liveUrl`, and `repoUrl` only when verified.
6. Write the body with the standard sections: context, role/scope, constraints, approach/tradeoffs, outcomes, lessons.
7. Run `npm run dev`; the draft is visible only in development with a Draft badge.
8. Run `npm run check` and `npm run build`.
9. Set `draft: false`, rebuild, inspect `/projects/<name>/`, the project index, and the homepage if `featured: true`.
10. Commit the MDX and its local assets together.

Filename rules:

- Lowercase kebab-case only: `[a-z0-9]+(?:-[a-z0-9]+)*`.
- The filename is the public ID and URL. Do not add a `slug` frontmatter field.
- Renaming a published file changes its URL. Add a verified redirect in `public/_redirects` in the same change.

Example frontmatter:

```yaml
---
title: "Project title"
description: "A specific summary of the problem, contribution, and outcome."
draft: true
tags: ["typescript", "design-systems"]
role: "Sole designer and developer"
status: completed
stack: ["Astro", "TypeScript", "CSS"]
featured: true
order: 10
cover: "./project-title/cover.webp"
coverAlt: "Describe what the cover image shows"
liveUrl: "https://example.com"
repoUrl: "https://github.com/example/project"
---
```

Remove any optional field that is not true or does not exist. Do not use `#` as a placeholder link.

### 7.2 Add or edit a content entry

1. Copy `docs/templates/post.mdx` to `src/content/posts/<kebab-case-name>.mdx`.
2. Set a real `publishedAt` date in `YYYY-MM-DD` form, a platform, an external HTTPS URL, and keep `draft: true`.
3. Put thumbnail images in `src/content/posts/<kebab-case-name>/`.
4. Write the local summary and notes in ordinary Markdown first. Add a reusable MDX component only when Markdown cannot express it.
5. Run `npm run dev`; drafts are local-only.
6. Set `draft: false`, run `npm run check` and `npm run build`, and inspect `/content/<name>/`.
7. If the entry is corrected later, add `updatedAt`; do not silently rewrite `publishedAt` unless the content is being republished.

Posts sort newest-first. A future `publishedAt` is excluded even when `draft: false`. There is no scheduler; a new build is required after the date passes.

### 7.3 Images and MDX components

- Frontmatter `cover` uses the schema `image()` helper and must resolve to a local path relative to the MDX file.
- Inline images use normal Markdown with a relative path and meaningful alt text.
- Import an Astro component at the top of the MDX file and use it as a component. No React integration is needed for `.astro` components.
- Keep remote images, iframes, and embedded scripts out of MDX by default. They create runtime privacy and availability dependencies.
- MDX is executable, trusted repository content. Do not compile arbitrary user-supplied MDX.

Example:

```mdx
import Callout from "../../components/mdx/Callout.astro";

![Architecture diagram](./project-title/architecture.webp)

<Callout tone="amber">
  This is an implementation note, not a verified performance claim.
</Callout>
```

## 8. Phase 5: Cloudflare Pages

### 8.1 Project settings

| Setting | Value |
| --- | --- |
| Repository | The independent `folios` repository once a remote is approved |
| Production branch | `main` |
| Root directory | Blank or `/` when this folder is the repository root; `folios` only if a parent repository is chosen |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node version | Numeric value matching `.node-version` |
| Environment variables | None for the static baseline |
| Adapter/Functions | None |

### 8.2 Required deployment checks

- Confirm `dist/404.html` exists at the top level. Without it, Pages may treat the site as an SPA and serve the homepage for unknown paths.
- Do not add a catch-all rewrite to `index.html`.
- Test direct navigation and refresh on nested project/post URLs.
- Verify local fonts, images, favicon, and social image load with no CDN requests.
- Add `public/_headers` with tested basics: `X-Content-Type-Options: nosniff`, a suitable `Referrer-Policy`, and a minimal `Permissions-Policy`. Do not add a restrictive CSP until the built output, inline styles, and scripts are audited.
- Set the approved production domain in Astro `site`, canonical tags, sitemap, RSS, and social metadata. Preview hostnames are not canonical.
- Prevent preview deployments from being indexed without blocking production.
- Use Pages deployment history for rollback; keep the matching Git revision.

### 8.3 Optional CI

If GitHub is selected, add a workflow that runs `npm ci`, `npm run check`, and `npm run build`. Let Pages perform deployment from `main`; do not add a second deployment mechanism unless it is deliberately chosen.

## 9. Implemented feature A: 2.5D solar-system hero

Status: enabled. See [hero-solar-system.md](hero-solar-system.md) for the current tuning guide.

### 9.1 Intent

Replace the static orbital hero with five clearly labeled solar bodies that link to real destinations. “2.5D” means layered depth, projected ellipses, and CSS/SVG motion, not WebGL or a 3D engine.

Current mapping, editable in one file:

| Body | Label | Destination |
| --- | --- | --- |
| Star | About | `/#about` |
| Planet | Experience | `/#experience` |
| Planet | Projects | `/#projects` |
| Moon | Content | `/#content` |
| Probe | Contact | `/#contact` |

Each destination must already exist. Use real anchors, not JavaScript-only handlers.

### 9.2 Data contract

`src/data/hero.ts` holds the four bodies and their geometry:

```ts
export type HeroBody = {
  id: string;
  label: string;
  href: string;
  kind: "star" | "planet" | "moon" | "probe";
  x: `${number}%`;
  y: `${number}%`;
  size: "sm" | "md" | "lg";
  depth: number;
  description: string;
};

export const heroBodies: HeroBody[] = [
  // Four entries; edited by the owner without touching the component.
];
```

`src/data/site.ts` owns the feature flag:

```ts
export const features = {
  solarSystem: false,
  radio: false,
} as const;
```

### 9.3 Implementation

- `SolarSystem.astro` renders a container with an `aria-hidden` decorative orbit layer and a list of real links.
- `SolarBody.astro` renders the body visual and its visible text label.
- Position links with percentages or CSS custom properties from `heroBodies`; keep the hit targets stable.
- Use an inline SVG for orbit rings and CSS `transform`/`perspective` for depth. Do not animate the link targets across the screen; moving click targets are a usability problem. Animate only decorative rings or a subtle background drift.
- Make the container responsive with `aspect-ratio` and a max inline size. Below `60rem`, use the solar system as a scaled, slightly blurred background behind the hero copy; mark its links inert and rely on the header drawer for navigation.
- Add an optional pointer-parallax script only after the static version works. Disable it for touch and `prefers-reduced-motion`.
- If the flag is off, render the simpler static hero illustration. Do not ship dead links or an empty interactive shell.

### 9.4 Accessibility and performance

- Each body is a keyboard-focusable link with a visible focus ring and a text label.
- Do not rely on hover, pointer position, color, or animation alone.
- Hide purely decorative rings from assistive technology.
- Respect `prefers-reduced-motion`; stop all continuous animation.
- Avoid large SVG filters, blur stacks, and offscreen animation. The hero should not block first paint.
- No new runtime dependency is required. If a 3D engine is requested later, treat it as a separate scope and performance decision.

### 9.5 Acceptance

- Four links map to the four intended destinations.
- Tab order is logical; focus is always visible; labels are readable.
- Mobile fallback is usable at 320px width.
- Reduced-motion mode has no animation.
- Links still work with JavaScript disabled.
- No layout shift or horizontal overflow; no console errors.

## 10. Proposed feature B: radio player

### 10.1 Intent

A persistent, user-initiated audio player for calming deep-space, ambient, and lofi stations. It should not autoplay, block reading, or become a required part of the page.

### 10.2 Provider choice

Use the open-source [Radio Browser API](https://api.radio-browser.info/) as the metadata/discovery layer. It requires no API key, is free to use, and currently returns `Access-Control-Allow-Origin: *`, so browser requests work. It is a volunteer service with no uptime guarantee. Do not make the build depend on it.

The player should use a curated station list rather than broad random search:

- Prefer ambient, space, chillout, lofi, and downtempo stations.
- Exclude talk, news, sports, and stations with broken checks.
- Prefer HTTPS MP3/AAC streams; avoid HLS unless browser support is deliberately handled.
- Keep a small local fallback list with direct stream URLs and station homepages.
- Show station attribution and a link to the station’s homepage.

### 10.3 Configuration

`src/data/radio.ts`:

```ts
export const radio = {
  enabled: false,
  apiBase: "https://all.api.radio-browser.info",
  fallbackApiBases: ["https://de1.api.radio-browser.info"],
  tags: ["ambient", "space", "chillout", "lofi", "downtempo"],
  maxStations: 6,
  defaultVolume: 0.6,
  stations: [
    {
      uuid: "REPLACE_WITH_STATION_UUID",
      label: "Deep Space One",
      fallbackUrl: "REPLACE_WITH_HTTPS_STREAM",
      homepage: "https://somafm.com/deepspaceone/",
    },
  ],
} as const;
```

The exact station UUIDs and fallback URLs are owner-approved content. Do not commit a large scraped station database.

### 10.4 Behavior

- Render the player shell only when the radio flag is enabled.
- Load no API data and no audio on page load. Fetch station metadata only after the visitor opens the player or presses play.
- Use `<audio preload="none">`; call `play()` only inside a user gesture. Handle the rejected promise.
- Fetch `/json/stations/byuuid?uuids=...` for curated stations; use `url_resolved`, `lastcheckok`, and `codec`, and require the resolved URL to start with `https:` for production. Fall back to the local `fallbackUrl` if the API fails.
- When playback starts, call `/json/url/<stationuuid>` to count the click and retrieve the current URL, as the API requests. Treat a failure as non-fatal.
- Show `idle`, `loading`, `playing`, `paused`, and `error` states. Never display a fake “now playing” label.
- Provide play/pause, station selection, volume, mute, minimize/close, and a link to the station homepage.
- Keep the player fixed but compact. On mobile, respect safe-area insets and do not cover the footer or primary controls.
- Remember the chosen station and volume in `sessionStorage` only; do not set cookies or add analytics.

### 10.5 Persistence across pages

The baseline behavior persists while scrolling on one page. A normal Astro navigation reloads the document and stops audio.

If cross-page playback is required, make it a separate decision:

- Use Astro’s client router and persist the audio element with `transition:persist`; or
- Keep the radio as a single-page feature.

If the first option is approved, use Astro’s router rather than adding a separate SPA router or a large state library solely for the player.

### 10.6 Privacy, failure, and rights

- The player makes third-party requests only after user interaction. Add a short notice that station metadata and audio come from Radio Browser and the station host, and that those hosts receive the visitor’s IP address.
- If the API and fallback both fail, show an honest error and an external station link. Do not silently loop or fake playback.
- ICY song titles are not reliably available cross-origin; show station name and attribution, not a fabricated track title.
- Station streams and music are third-party content. Link to the station homepage and do not download, rehost, or claim ownership.
- The feature changes the “no third-party requests” baseline. Record the exception in the PRD and review it before enabling the flag.

### 10.7 Acceptance

- No autoplay and no network request before user action.
- Play, pause, station change, volume, mute, and close work by keyboard and pointer.
- API failure falls back or shows a clear error.
- No console errors; no layout shift; no content hidden behind the dock.
- Works on mobile widths and respects reduced-motion preferences.
- The player is absent from the build when the flag is off.

## 11. Quality gates

| Area | Gate |
| --- | --- |
| Build | Clean install, `npm run check`, and `npm run build` pass with the pinned Node version. |
| Content | Drafts, future posts, invalid dates, duplicate IDs, missing required fields, and cover-without-alt fail or are excluded correctly. |
| Routes | Indexes, detail routes, homepage, RSS, sitemap, and 404 use the same publication policy. |
| Accessibility | Semantic landmarks, heading order, skip link, visible focus, descriptive links, alt text, labels, and reduced-motion behavior. |
| Responsive | 320, 375, 768, 1024, and 1440 CSS px; no page-level horizontal overflow. |
| Performance | Homepage JS and CSS stay within the PRD budgets; no remote font/icon requests; images have dimensions. |
| Deployment | Direct URL refresh works; unknown URL returns 404; local assets resolve; preview is not indexed. |

Manual checks are required; automated Lighthouse or axe results are evidence, not a certification claim.

## 12. Developer quick reference

### Where to change values

| What | File | Notes |
| --- | --- | --- |
| Production origin | `astro.config.mjs` and `src/data/site.ts` | Keep both identical; used by canonicals, RSS, and sitemap. |
| Name, role, description, email, social links | `src/data/site.ts` | Use verified facts only. |
| Navigation labels/destinations | `src/data/site.ts` | Anchors must exist; pages must be generated. |
| Experience entries | `src/data/experience.ts` | No generated or unverified metrics. |
| Feature flags | `src/data/site.ts` | `solarSystem`, `radio`; both off by default. |
| Solar-body labels, links, positions | `src/data/hero.ts` | Four bodies; keep targets real. |
| Radio API, tags, stations, fallback URLs | `src/data/radio.ts` | Curated and owner-approved. |
| Colors, type, spacing, radii, motion | `src/styles/tokens.css` | Change tokens first; avoid one-off hex values. |
| Base typography and focus styles | `src/styles/global.css` | Keep reduced-motion and focus rules. |
| MDX typography | `src/styles/prose.css` | Scope to `.prose`. |
| Local fonts and licenses | `public/fonts/` and `src/styles/fonts.css` | Preload only critical weights. |
| Project metadata/body | `src/content/projects/*.mdx` | Filename is the URL; drafts stay local. |
| Content metadata/body | `src/content/posts/*.mdx` | Dates are quoted `YYYY-MM-DD`; include `platform` and `externalUrl`. |
| Publication/sort policy | `src/lib/content.ts` | One source for all public surfaces. |
| Schema fields | `src/content.config.ts` | Update docs and templates when fields change. |
| Sitemap/RSS | `src/pages/rss.xml.ts` and sitemap config | Filter with the same public helpers. |
| 404 page | `src/pages/404.astro` | Verify `dist/404.html`. |
| Security headers | `public/_headers` | Test after deploy; do not add an unaudited CSP. |
| Legacy redirects | `public/_redirects` | Only for verified old URLs. |
| Node version | `.node-version` and Pages settings | Numeric and consistent. |
| Build/deploy settings | Cloudflare Pages dashboard | `npm run build`, output `dist`. |

### Common commands

```bash
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

### Do not edit by hand

- `dist/`, `.astro/`, `node_modules/`, and generated image variants.
- `package-lock.json` without running npm.
- `docs/design/reference/`: it is an archive, not application code.
- `public/README.md`: remove it rather than deploying it.

## 13. Open decisions

| Decision | Proposed default | Impact if changed |
| --- | --- | --- |
| shadcn/ui | Off; native Astro/CSS first | Adds React, Tailwind, client JS, and a second styling vocabulary. |
| Solar-body mapping | About, Projects, Content, Contact | Changes hero data and link destinations only. |
| Solar-system animation | Decorative only; stable links | Moving links would require a usability review. |
| Radio API | Radio Browser with curated stations and fallbacks | A different provider or self-hosted API needs a new plan. |
| Cross-page audio | Same-page playback in v1 | Persistent audio needs a client router or `transition:persist`. |
| Radio privacy notice | Required before enabling | Third-party requests change the no-tracker baseline. |
| Production domain | Owner-provided | Blocks canonical, RSS, sitemap, and DNS finalization. |
| Palette/corners | Screenshot/frontmatter palette with restrained radii | Changes token values and component geometry. |
| Component library | Native first; shadcn only if justified | Affects dependency and performance budgets. |

## 14. Definition of done

- The static build is reproducible from a clean clone with the pinned Node version.
- Home, projects, posts, contact, 404, RSS, sitemap, robots, and local assets work from `dist/`.
- No unverified identity, employment, project, or performance claims are published.
- No draft or future content leaks into public output.
- Accessibility, responsive, reduced-motion, and performance checks are recorded.
- Cloudflare Pages preview passes direct URL, 404, asset, header, and mobile checks.
- The owner approves the domain, content, design interpretation, licensing, and optional feature scope.
- The solar system and radio implementations remain behind flags until separately accepted.

## 15. Sources

- [Astro content collections](https://docs.astro.build/en/guides/content-collections/)
- [Astro images](https://docs.astro.build/en/guides/images/)
- [Astro React integration](https://docs.astro.build/en/guides/integrations-guide/react/)
- [shadcn/ui Astro installation](https://ui.shadcn.com/docs/installation/astro)
- [Radio Browser API](https://api.radio-browser.info/)
- [Cloudflare Pages Astro guide](https://developers.cloudflare.com/pages/framework-guides/deploy-an-astro-site/)
- [Cloudflare Pages serving and 404 behavior](https://developers.cloudflare.com/pages/configuration/serving-pages/)
- [Cloudflare Pages build image and Node selection](https://developers.cloudflare.com/pages/configuration/build-image/)
