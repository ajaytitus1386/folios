# Cloudflare Pages deployment plan

Status: implementation checklist. The Astro baseline builds into `dist/` locally, but no Pages project, remote, domain, or deployment has been created.

## Static hosting boundary

Use Astro static output (`output: 'static'`) and upload/serve `dist/`. Do not add `@astrojs/cloudflare`, Pages Functions, a Workers server, or `wrangler` configuration solely to host static files. Current guidance may recommend Workers for new projects; Pages remains the explicitly requested target and is documented for this workflow.

## Current build contract

1. Compatible Astro/MDX/check packages are installed and `package-lock.json` is committed.
2. `.node-version` pins `24.19.0` locally. Verify that version is available in the Pages build image before the first deployment.
3. `package.json` declares matching engines for developer feedback, but Pages v3 does not select Node from engines. A numeric `NODE_VERSION` setting is an alternative; keep any duplicate pin consistent.
4. `dev`, `check`, `build`, and `preview` scripts exist. `build` runs `astro check` before `astro build`.
5. Run `npm ci`, `npm run check`, and `npm run build` on a clean clone before deploying. Dependencies need registry access at installation; production content/fonts/images must not be fetched from remote services during the build.

## Git-integrated Pages settings

| Setting | Value |
| --- | --- |
| Git repository | New independent folios repository; remote provider/name to be confirmed |
| Production branch | `main` |
| Root directory | Repository root (blank or `/` in the dashboard), **not** `folios` if this folder is the Git repository root |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node | Numeric version matching the committed pin |
| Application secrets | None required for static content |

If the owner instead chooses a parent repository, the root-directory setting changes to `folios`; do not assume that structure now. Ensure installation uses the committed npm lockfile. Confirm Pages install behavior with build logs rather than adding a second unneeded package manager.

## Routes and error handling

- Create `src/pages/404.astro` and verify **top-level `dist/404.html`** exists. Without this, Pages assumes SPA routing and may serve the homepage for unknown paths.
- No `/* /index.html 200` catch-all rewrite.
- Choose trailing-slash behavior consistently; test direct project/post URLs, reloads, and external deep links.
- Use `public/_redirects` only for verified legacy URLs. Existing Portio appears to be primarily homepage-based; inspect actual deployed URL usage before inventing mappings.

## Domain, metadata, and previews

The production domain is not yet confirmed. Configure Astro's `site` with the approved origin so canonical, sitemap, feed, and social URLs are absolute and consistent. Preview deployment hostnames are not production canonical origins. Ensure previews are not indexed (use appropriate preview-only robots headers or deployment access restrictions), without accidentally blocking production.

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
