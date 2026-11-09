# Stack research

Research date: 2026-11-08. Sources are official documentation linked below. This is a recommendation, not an installed or benchmarked application. Exact package versions must be selected together and locked during scaffolding; avoid copying version-specific tutorials blindly.

## Decision criteria

Prioritize static portability, local MDX authoring, small dependency/configuration surface, low browser JavaScript, straightforward images/styles, and maintainability by one owner. Hosting and content must not depend on live APIs. Familiarity with React from Portio does not by itself justify shipping a React application.

## Static site frameworks

| Option | MDX/content support | Static hosting and maintenance | Assessment |
| --- | --- | --- | --- |
| **Astro** | Official MDX integration, schema-validated build-time collections, Astro components directly in MDX without React | Static output by default; scoped CSS and build-time image pipeline; `dist/` is portable | **Recommended:** best fit for requested MDX and bespoke design. Framework/content APIs still need deliberate upgrades. |
| **Eleventy** | Excellent Markdown/data workflow; MDX needs explicit extension configuration. Official MDX recipe uses compiler + React JSX runtime + server rendering; alternative Node loader lacks frontmatter support | Simple HTML/CSS deployment, optional asset tooling | Strong runner-up if plain Markdown replaces MDX. Less turnkey for this specific requirement. |
| **Hugo** | Native Markdown/shortcodes/render hooks, not native MDX in documented content formats | Fast binary-based generator; themes and asset pipelines can add tools | Strong self-contained alternative if MDX is negotiable; otherwise requires a non-native pipeline. |
| **Next.js static export** | `@next/mdx`, React, and App Router MDX component mapping; YAML frontmatter needs extra processing | `output: 'export'` produces `out/`; dynamic routes require static parameters; default image optimizer, ISR, server actions and request-dependent features unavailable | More framework and configuration than needed; useful only if a richer React product is genuinely planned. |
| Existing Gatsby baseline | Existing GraphQL/Markdown/image plugins and React components | Portio currently has many plugins plus animation/icon/carousel libraries | Migration source, not recommended rebuild baseline. Reusing this architecture would miss the simplification goal. |

No quantitative speed/dependency claims are made without an actual build comparison.

## Styling systems

| Option | Benefits | Costs / decision |
| --- | --- | --- |
| **Native CSS + custom properties + Astro scoped styles** | No extra styling dependency; explicit semantic tokens; platform Grid/Flexbox, media queries, focus/reduced-motion support | Some manual conventions needed. **Recommended** for this small custom design. |
| Tailwind via build-time Vite plugin | Fast utility composition, static CSS output, close to design export vocabulary; no production JS runtime needed | Extra build dependency and utility conventions. Reasonable if owner prefers it, but not required for design fidelity. Modern integration is `@tailwindcss/vite`, not a copied CDN script or legacy Astro Tailwind integration. |
| Sass | Familiar to Portio, supports mixins | Extra compiler; native CSS handles current needs. Defer unless concrete repetition justifies it. |
| CSS Modules / CSS-in-JS / UI kit | Encapsulation or ready components | Astro already scopes styles; no need for a second system or React styling runtime. Kits could constrain the supplied visual direction. |

Use global semantic tokens, base styles, a `.prose` stylesheet for MDX, and scoped component rules. Ordinary scoped selectors do not automatically reach all rendered MDX descendants. Use an imported prose stylesheet or explicit `:global()` descendant rules. Keep decorative animation CSS-only and reduced-motion aware.

## Proposed complete stack

- Astro in explicit static mode; TypeScript for configuration/helpers.
- Official `@astrojs/mdx`; build-time content collections with schemas.
- Native CSS and local SVG; no React/Vue/Svelte integration initially.
- Local images through `astro:assets`; static WOFF2 with font licenses; no image/font API at runtime.
- npm, a committed `package-lock.json`, pinned Node version compatible with the selected Astro release. Current machine reports Node `24.19.0`; verify host availability before selecting the pin.
- `astro check` + TypeScript as development checks; Prettier/Astro plugin only if adopted consistently. Add sitemap/RSS official packages when those outputs are implemented.
- Start with focused content/output checks and manual browser tests. Add browser-test tooling only when it verifies real behavior; do not install a large testing stack for empty scaffolding.
- Cloudflare Pages serves `dist/` with no Cloudflare adapter, Functions, database, or Workers runtime.

## Current content API findings

Use `src/content.config.ts`, `defineCollection`, and the `glob` loader from `astro/loaders`. Current docs use `z` from `astro/zod`; confirm imports against the locked release. Query with `getCollection`, render with `render(entry)` from `astro:content`, and render the returned `Content` component. Avoid legacy tutorials using `entry.render()` or assuming every entry has an entry-level `slug` property.

Collections do not create pages automatically. Static detail pages need `getStaticPaths()`. Entries have IDs; choose a deterministic filename-based URL policy rather than mixing loader IDs and legacy frontmatter slugs. Explicit sorting, draft filtering, scheduled-post filtering, and collision validation belong in shared content helpers. MDX can import `.astro` components directly, so JSX syntax does not require React here.

Schema `image()` resolves local paths relative to the content file into metadata suitable for `Image`/`Picture` from `astro:assets`. Keep optimizable images in `src/`; `public/` copies files unchanged. Static image transformations occur at build time. Use only build-time collections; runtime/live collection MDX/image limitations are irrelevant to this design.

See [content model](../content-model.md) for the authoring and publishing contract.

## Cloudflare findings and caveats

- Pages build: `npm run build`, output `dist`, repository root for an independent folios repository.
- Pin Node with numeric `.node-version` or `NODE_VERSION`; do not rely only on `package.json` engines. Pages v3 does not use engines to select Node and does not accept Node codenames as pins.
- Top-level `404.html` prevents Pages' default SPA fallback. Generate it from `src/pages/404.astro` and verify real unknown-URL behavior in preview.
- Static Astro does not need `@astrojs/cloudflare`; examples configured for SSR/Workers add scope this app does not need.
- Current documentation recommends Workers for new Cloudflare projects, but Pages remains documented and suitable for the user's explicit static Pages requirement. This plan does not silently switch hosting products.
- At research time relevant Pages Free limits include 500 builds/month, one concurrent build, a 20-minute build timeout, 20,000 files, and 25 MiB per asset. Recheck the current plan before launch; image variants also count as files.
- Self-dependence is at runtime and content/build inputs: initial npm installation still needs a package registry, and deploying still depends on the hosting provider. Output can be moved to any ordinary static host.

## Official sources

### Framework and content

- [Astro MDX](https://docs.astro.build/en/guides/integrations-guide/mdx/)
- [Astro collections](https://docs.astro.build/en/guides/content-collections/)
- [Astro glob loader](https://docs.astro.build/en/reference/content-loader-reference/#glob-loader)
- [Astro content API](https://docs.astro.build/en/reference/modules/astro-content/)
- [Astro images](https://docs.astro.build/en/guides/images/)
- [Astro installation / Node requirements](https://docs.astro.build/en/install-and-setup/)
- [Eleventy MDX](https://www.11ty.dev/docs/languages/mdx/)
- [Eleventy assets](https://www.11ty.dev/docs/assets/)
- [Hugo content formats](https://gohugo.io/content-management/formats/)
- [Hugo asset pipeline](https://gohugo.io/hugo-pipes/introduction/)
- [Next MDX](https://nextjs.org/docs/app/guides/mdx)
- [Next static exports](https://nextjs.org/docs/app/guides/static-exports)

### Styling

- [Astro styles and MDX styling behavior](https://docs.astro.build/en/guides/styling/)
- [Tailwind Vite integration](https://tailwindcss.com/docs/installation/using-vite)
- [Next CSS](https://nextjs.org/docs/app/getting-started/css)

### Deployment

- [Pages Astro guide](https://developers.cloudflare.com/pages/framework-guides/deploy-an-astro-site/)
- [Pages build image and Node selection](https://developers.cloudflare.com/pages/configuration/build-image/)
- [Pages serving and 404 behavior](https://developers.cloudflare.com/pages/configuration/serving-pages/)
- [Pages limits](https://developers.cloudflare.com/pages/platform/limits/)
- [Astro Cloudflare hosting guidance](https://docs.astro.build/en/guides/deploy/cloudflare/)
