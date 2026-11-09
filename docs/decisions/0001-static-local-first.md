# ADR 0001: Static output and local-first content

- Date: 2026-11-08
- Status: **Proposed — pending owner review**

## Context

The rebuild replaces a Gatsby portfolio with the supplied analog sci-fi design. The owner prioritizes simplicity, self-dependence, MDX projects/posts, and Cloudflare Pages. The application does not require authenticated or request-time behavior.

## Proposed decision

Use Astro static output, official MDX integration, typed build-time content collections, native CSS, local SVG/images/fonts, and npm. Deploy the resulting `dist/` directory to Cloudflare Pages. Do not install a Cloudflare server adapter or frontend framework by default. Keep identity/experience as local structured data and project/post bodies as local MDX. Contact uses email and verified profiles, not a form backend.

## Consequences

- Content and primary navigation remain usable without JavaScript or external runtime services.
- Standard files and Git are the editing/publishing workflow; no separate CMS operational burden.
- Pages deployment is simple, and output is portable to another static host.
- Publishing requires a rebuild; scheduled content becomes public only after a build at/after its date.
- The owner maintains package updates and build tooling. This is not zero-dependency development.
- MDX is executable trusted repository content, not a safe format for untrusted uploads.
- Small enhancements can use local scripts. Introducing React, a utility framework, APIs, telemetry, or form processing requires a demonstrated need and a new decision.

## Alternatives

Eleventy is attractive with plain Markdown but adds MDX setup. Hugo is attractive if MDX is dropped. Next static export retains unnecessary React/application surface for current needs. Keeping Gatsby retains the plugin/query complexity we aim to remove. Tailwind is viable build-time CSS, but native CSS is sufficient for this design.

See [research and official sources](../research/tech-stack.md). This decision is not yet implemented.
