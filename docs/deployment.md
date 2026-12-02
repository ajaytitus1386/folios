# Cloudflare Pages deployment plan

Status: deployed on 2026-12-02. The Astro baseline builds into `dist/` and is served by Cloudflare Workers static assets, with Git-integrated builds on every push to `main`. Production URL: <https://folios.ajaytitus1386.workers.dev>.

## Static hosting boundary

Use Astro static output (`output: 'static'`) and let Cloudflare serve the generated `dist/`. Cloudflare now recommends Workers with static assets for new projects, and the dashboard's "Connect to Git" flow creates a Worker even for a purely static site. No adapter, Pages Functions, server runtime, or database is required.

## Current build contract

1. Compatible Astro/MDX/check packages are installed and `package-lock.json` is committed.
2. `.node-version` pins `24.19.0`, and the first Cloudflare build accepted it via the Pages/Workers build image.
3. `package.json` declares matching engines for developer feedback, but Pages v3 does not select Node from engines. A numeric `NODE_VERSION` setting is an alternative; keep any duplicate pin consistent.
4. `dev`, `check`, `build`, and `preview` scripts exist. `build` runs `astro check` before `astro build`.
5. Run `npm ci`, `npm run check`, and `npm run build` on a clean clone before deploying. Dependencies need registry access at installation; production content/fonts/images must not be fetched from remote services during the build.

## Git-integrated build settings

| Setting | Value |
| --- | --- |
| Git repository | `ajaytitus1386/folios` |
| Production branch | `main` |
| Root directory | Repository root (blank or `/`), **not** `folios` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node | `.node-version` pins `24.19.0`; no dashboard override needed |
| Application secrets | None required for static content |

Pull requests receive Cloudflare preview deployments. Keep previews out of search results and treat the `workers.dev` hostname as a preview/initial origin until a custom domain is attached.

## Routes and error handling

- Create `src/pages/404.astro` and verify **top-level `dist/404.html`** exists. Without this, Pages assumes SPA routing and may serve the homepage for unknown paths.
- No `/* /index.html 200` catch-all rewrite.
- Choose trailing-slash behavior consistently; test direct project/post URLs, reloads, and external deep links.
- Use `public/_redirects` only for verified legacy URLs. Existing Portio appears to be primarily homepage-based; inspect actual deployed URL usage before inventing mappings.

## Domain, metadata, and previews

Production currently uses `https://folios.ajaytitus1386.workers.dev`; `astro.config.mjs` and `src/data/site.ts` are set to that origin so canonical, sitemap, feed, and social URLs are absolute and consistent. Attach a custom domain in Cloudflare before treating the site as final, then update both origins together. Preview deployment hostnames are not production canonical origins; keep previews out of search results without blocking production.

## Assets and headers

- Fonts, images, icons, default social image, favicon, and any approved résumé PDF must be local and appropriately licensed.
- Use build-time image transforms; verify Pages asset/file limits before adding large media. At research time the per-file limit is 25 MiB.
- Add tested `public/_headers` policies: `X-Content-Type-Options: nosniff`, a suitable `Referrer-Policy`, and a minimal `Permissions-Policy` as appropriate.
- Do not blindly enable a restrictive CSP: Astro may inline CSS/scripts. Audit final output and choose hashes/externalization or compatible policy. Do not weaken CSP globally without understanding the tradeoff.
- Cache fingerprinted assets long-term; avoid immutable caching on HTML and stable filenames that can change. Review Pages defaults first.

## Preview acceptance

- [ ] Fresh npm install/check/build succeeds with the selected Node pin.
- [ ] Output contains all intended routes, `404.html`, metadata, sitemap, robots, feed, and local assets.
- [ ] No draft/future detail HTML, feed/sitemap/list entries, or unverified placeholders.
- [ ] Unknown URL returns HTTP 404 rather than homepage 200.
- [ ] Direct nested route reload works; links and fonts/images resolve.
- [ ] No CDN/font/API requests are needed for core page rendering.
- [ ] Keyboard/reduced-motion/mobile and Lighthouse checks complete.
- [ ] Preview indexing behavior and production canonical domain are correct.
- [ ] Domain/DNS verified before traffic switch; prior deployment available for rollback.

## Rollback and portability

Use Pages deployment history to restore the last known good deployment; retain the matching Git revision. Revert source changes through ordinary Git history rather than rewriting shared history. A clean `dist/` build should also work on a generic static file host. No platform-specific application runtime should need migration.

## Official references

- https://developers.cloudflare.com/pages/framework-guides/deploy-an-astro-site/
- https://developers.cloudflare.com/pages/configuration/build-image/
- https://developers.cloudflare.com/pages/configuration/serving-pages/
- https://developers.cloudflare.com/pages/configuration/headers/
- https://developers.cloudflare.com/pages/platform/limits/
- https://docs.astro.build/en/guides/deploy/cloudflare/
