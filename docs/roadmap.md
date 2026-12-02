# Roadmap and open decisions

No delivery dates are assumed. This checklist separates the current planning foundation from future application work. Use [quick-reference.md](quick-reference.md) for day-to-day edits. The detailed execution sequence, configuration map, MDX workflow, shadcn caveats, and feature designs are in [implementation-plan.md](implementation-plan.md).

## 0. Planning foundation — completed

- [x] Review local Portio source and supplied design export.
- [x] Initialize an independent `folios` Git repository on `main`.
- [x] Draft PRD, architecture, content model, migration inventory, design interpretation, and deployment plan.
- [x] Compare frameworks/styling/MDX approaches using official documentation.
- [x] Record proposed stack decision and safe authoring templates.
- [x] Draft the phased implementation plan, configuration map, component strategy, and optional feature designs.

## 1. Runnable static/content baseline — implemented, review pending

- [ ] Owner reviews stack, content contract, and design conflicts.
- [x] Install compatible Astro/MDX/TypeScript tooling in this existing directory without replacing documentation.
- [x] Pin Node, generate lockfile, add documented dev/check/build/preview scripts.
- [x] Implement schemas and shared content publication/sort/URL validation helpers.
- [x] Build homepage, indexes, static detail routes, and real 404 with minimal styles.
- [x] Test drafts in development and confirm production builds exclude them; empty collections render honest states.
- [ ] Add automated coverage for future posts, invalid fields/dates, duplicate IDs, and deterministic ordering cases.

## 2. Design and content

- [ ] Confirm palette/corner interpretation; implement semantic tokens and responsive layout. (Initial tokens and responsive shell are in place.)
- [x] Add local licensed Space Grotesk and JetBrains Mono variable fonts with OFL notices.
- [ ] Finish the full visual implementation. (A static orbital hero and scoped styles are in place.)
- [ ] Verify identity, experience, skills, availability, and contact profiles with owner.
- [ ] Migrate and approve selected legacy projects, images, and case studies.
- [ ] Add approved real content entries or an honest content empty state.
- [ ] Ensure no inert contact form, invented telemetry, metrics, or placeholder links.

## 3. Quality and deployment

- [x] Implement title/canonical/social, sitemap, RSS, robots, and baseline headers.
- [ ] Verify headers and 404 behavior on a Pages preview.
- [ ] Add CI if GitHub is selected; check clean install/content policies/build.
- [ ] Run responsive, keyboard, screen-reader sanity, reduced-motion, link and image checks.
- [ ] Measure Lighthouse/bundle budgets and document any exception.
- [ ] Configure Pages preview; verify nested routes, genuine 404, local assets and preview indexing.
- [ ] Owner review; confirm domain/DNS/redirects and licensing before production release.
- [ ] Document deployment/rollback evidence and validate the production site.

## 4. Proposed post-v1 features

The solar hero is implemented and enabled; the radio remains disabled. See [hero solar system](hero-solar-system.md) and [implementation plan sections 9 and 10](implementation-plan.md#9-proposed-feature-a-25d-solar-system-hero).

- [x] Approve the CSS/SVG 2.5D solar-system hero.
- [x] Confirm the five body labels and destinations: About, Experience, Projects, Content, Contact.
- [x] Implement the solar hero behind `features.solarSystem`, with a compact blurred-background hero, header drawer navigation, and reduced-motion support.
- [ ] Tune orbit spacing, body phases, speeds, sizes, and label styling against the screenshot.
- [ ] Approve or reject the radio player, including station curation and attribution.
- [ ] Confirm Radio Browser API behavior, local fallback streams, and the third-party privacy notice.
- [ ] Implement the radio player behind `features.radio`; no autoplay, no load-time requests, and a clear failure state.
- [ ] Decide whether audio must persist across page navigation; otherwise keep v1 playback same-page only.

## Owner decisions

| Question | Proposed default / impact |
| --- | --- |
| Approve framework and styling? | Astro + MDX + native CSS; no React or Tailwind by default. |
| Adopt shadcn/ui? | Not by default. It needs React + Tailwind; use only for justified interactive islands. |
| Solar-system hero? | Implemented: About is central; Experience, Projects, Content, and Contact orbit outward. Visual tuning pending. |
| Radio player? | Proposed post-v1, user-initiated, Radio Browser API plus local fallbacks, no autoplay. |
| Palette and corner rules disagree in export? | Prefer screenshot/frontmatter with restrained rounded panels; confirm before implementation. |
| Contact form required? | Direct email/profile links for v1; submission would need a separate backend/service decision. |
| Production domain? | Not assumed from legacy project subdomains; needed for canonicals, sitemap, RSS and DNS. |
| Git remote, visibility and provider? | Independent repository; no remote/push created. GitHub suggested only if preferred by owner. |
| License and asset rights? | Code/content/font/image rights must be confirmed before publishing. |
| Experience and project copy current? | Owner-approved facts override generated export descriptions. |
| Initial post inventory? | No posts found in Portio; allow genuine empty state. |

These are review items, not blockers to completing this planning phase. Revisit the PRD and ADR whenever scope changes.
