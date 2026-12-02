# folios

A static, independently maintainable rebuild of Ajay Titus's Portio portfolio, designed for Cloudflare Pages.

## Current status

**Deployed static baseline.** The repository contains an Astro application with MDX content collections, typed publication rules, shared layouts/components, local Space Grotesk and JetBrains Mono variable fonts, token-based styles, a real 404, RSS, sitemap, and a lockfile. It deploys from GitHub through Cloudflare Workers static assets at <https://folios.ajaytitus1386.workers.dev>. The two optional features remain disabled behind feature flags.

## Start here

- [Quick reference](docs/quick-reference.md)
- [Icon usage](docs/icons.md)
- [Radio plan](docs/radio-plan.md)
- [Hero solar system tweak guide](docs/hero-solar-system.md)
- [Product requirements](docs/PRD.md)
- [Implementation plan](docs/implementation-plan.md)
- [Framework, styling, and content research](docs/research/tech-stack.md)
- [Proposed architecture decision](docs/decisions/0001-static-local-first.md)
- [Repository and implementation structure](docs/architecture.md)
- [MDX authoring contract](docs/content-model.md)
- [Design interpretation and provenance](docs/design/README.md)
- [Portio migration inventory](docs/migration.md)
- [Cloudflare Pages deployment plan](docs/deployment.md)
- [Milestones and unresolved decisions](docs/roadmap.md)

## Source references

- Legacy application: `../Portio` (reference only; not modified).
- Design export: `../stitch_analog_sci_fi_portfolio_redesign`.
- A local snapshot of the supplied design export is retained in `docs/design/reference/` so this repository does not depend on sibling directories. It is reference material, not production HTML.

## Repository conventions

- Independent Git repository on `main`, published at <https://github.com/ajaytitus1386/folios>. Use short-lived branches and pull requests for changes so Cloudflare can build previews.
- Keep source content, local assets, design references, and implementation documentation in Git.
- Never commit secrets, generated output, or dependencies. Commit `package-lock.json` when created.
- Prefer one-purpose changes and ordinary descriptive commits; no mandatory commit tooling.
- No license is assigned yet; see open decisions before publishing assets/code.

## Next implementation step

Use [docs/quick-reference.md](docs/quick-reference.md) for day-to-day edits. Replace the sample draft content with approved projects and content entries, verify the site identity and contact details in `src/data/site.ts`, add local licensed fonts, and implement the full visual design against the supplied reference. Keep the proposed solar-system hero and radio player behind feature flags until the baseline is reviewed.
