# Product requirements: folios

- Revision: 0.1 — 2026-11-08
- Status: draft for owner review
- Product owner/content authority: Ajay Titus
- Hosting constraint: Cloudflare Pages, static assets only
- Sources: existing Portio repository and supplied analog sci-fi Stitch export

## 1. Problem and outcome

Replace the existing Gatsby portfolio with a fast, readable engineering portfolio and content archive. Preserve useful work and identity while reducing dependency, publishing, and hosting complexity. The design should evoke scientific instrumentation without making visitors learn a fictional interface to find real information.

Success means the owner can add a project or post in Git, build without content APIs or credentials, and deploy portable HTML/CSS/assets to Pages. Self-dependence means no required CMS, database, runtime framework server, remote fonts, icon CDN, form SaaS, or analytics service. Package downloads are still required for a fresh development install; this is not a dependency-free build.

## 2. Audiences and jobs

- Recruiters/hiring managers: identify role, experience, strongest work, and contact details quickly.
- Engineering collaborators/clients: inspect technical decisions, responsibilities, outcomes, source, and live work.
- Readers: browse content and consume accessible technical notes.
- Owner: edit content and assets locally without touching page templates for routine publishing.

## 3. Scope

### v1 required

| ID | Requirement | Acceptance |
| --- | --- | --- |
| F1 | Homepage: identity, introduction, about/skills, experience, featured projects, recent content, contact | Meaningful content is rendered in HTML; section anchors work without JS. |
| F2 | Project index `/projects/` and project detail `/projects/<slug>/` | Local MDX drives both; featured projects link to full case studies. |
| F3 | Content index `/content/` and content detail `/content/<slug>/` | Local MDX, newest-first dates, platform CTA, readable code blocks, empty state if no published content. |
| F4 | Schema-validated metadata | Missing required fields, invalid dates/URLs, and duplicate public slugs fail validation. |
| F5 | Safe publishing | Drafts and future-dated posts produce no public detail routes or index/feed/sitemap entries. Previewing drafts is local only. |
| F6 | Direct contact | Real email and verified profile links; no inert send button or simulated form submission. |
| F7 | Search/social metadata | Unique titles/descriptions, production canonical URLs, local social image, sitemap, robots, and RSS for published posts. |
| F8 | Real 404 and portable static output | Unknown routes return 404 on Pages; no SPA catch-all, functions, or runtime adapter required. |
| F9 | Local assets and simple publishing | Fonts/images/icons served from this build; one documented npm workflow and committed lockfile. |
| F10 | Content integrity | Owner verifies identity, employment, education, project claims, outbound links, and rights before release. |

### Deferred/non-goals

Contact submission backend, comments, newsletter, accounts, CMS, database, full-text search, complex filters, dark/light mode toggle, 3D/WebGL hero, live telemetry, always-on audio, animation libraries, automatic GitHub API fetching, analytics, and PWA/service-worker caching. Native details/summary and small progressive-enhancement scripts are acceptable when useful. A contact form requires a separate decision and is not silently implemented using a third party.

Two post-v1 enhancements are proposed: an implemented CSS/SVG 2.5D solar-system hero whose five bodies link to real sections/pages, and a user-initiated radio player using an open station API with local fallbacks. Both stay behind feature flags and must not block the static baseline. The radio feature introduces third-party runtime requests only after interaction and therefore requires an explicit privacy and availability review before it is enabled.

## 4. Information architecture

- `/`: overview with `#about`, `#experience`, `#projects`, `#content`, `#contact`.
- `/projects/`: complete published project list.
- `/projects/<slug>/`: case study with role, context, approach, results, and optional source/live links.
- `/content/`: published content list.
- `/content/<slug>/`: entry with title, summary, publication/update dates, platform CTA, body.
- `/404.html`, `/sitemap-index.xml` (or documented equivalent), `/robots.txt`, `/rss.xml`.
- Taxonomy pages/pagination are deferred until content volume justifies them.

## 5. Design direction

Use the provided screen as the layout/composition reference: dark slate surfaces, cyan and amber accents, Space Grotesk editorial text, JetBrains Mono metadata, orbital hero illustration, competency cards, experience timeline, and project grid. Use local SVG/CSS instead of a rendering engine. Preserve ordinary labels alongside any telemetry decoration. Do not ship fictional status, coordinates, claims, or measurements as factual data.

The supplied DESIGN.md and HTML disagree on palette and corners; proposed precedence is documented in `design/README.md` and needs owner review. AAA claims in the export are not evidence of compliance.

## 6. Quality gates

- Accessibility: WCAG 2.2 AA target; normal text >=4.5:1, large text/UI indicators >=3:1 where applicable; visible keyboard focus, skip link, semantic landmarks, sensible heading order, descriptive link names, alt text, and reduced-motion support. Automated checks plus keyboard/manual review are required, not a claim of certification.
- Responsive: verify 320, 375, 768, 1024, and 1440 CSS px; no page-level horizontal overflow; code blocks may scroll within their container. Controls target 44x44 CSS px where practical.
- Progressive enhancement: reading, navigation, project links, contact, and disclosures work without client JS. No client framework required in v1.
- Performance budgets (proposed): homepage Lighthouse mobile performance >=95, accessibility/SEO >=95 on an agreed production-like test; first-load compressed JS <=20 KB, CSS <=30 KB, fonts <=180 KB total. Aim for zero author-added homepage JS. Budget exceptions require explanation.
- Field goals when measurable: LCP <=2.5s, INP <=200ms, CLS <=0.1 at p75. These cannot be verified before sufficient real traffic.
- Privacy/security: no trackers/cookies by default; no secrets in repository/client bundles; all core page assets same-origin. Apply compatible static security headers after testing.
- Reproducibility: clean clone + documented Node + `npm ci` + checks/build produces deployable `dist/`; no sibling directories, credentials, or remote content fetches required. npm install access is distinct from build-time self-containment.

## 7. Content and migration

Migrate Portio's six home projects only after verification: Harper, Dudo, Portio, Invoice Generator, Finger Print Matcher, Avalon Logo Design. Review legacy about content separately. Do not treat detailed employment descriptions or metrics from generated design copy as verified facts. There are no posts observed in Portio; do not invent a content history. Draft templates are authoring aids, not launch content.

## 8. Release acceptance

1. Owner approves content, design decisions, production domain, license/asset rights, and stack.
2. Fresh install/check/build passes; published and excluded content is tested across all output surfaces.
3. At least one approved project case study is complete; content may launch with a genuine empty state.
4. All required routes/metadata work, no placeholder claims/links or broken images, link/keyboard/accessibility/performance checks completed.
5. Pages preview passes direct URL refresh, unknown-URL 404, local asset, header, and responsive checks.
6. Production domain, canonical URLs, redirects from any verified old paths, and rollback procedure are validated before traffic cutover.

## 9. Delivery

Foundation/research -> runnable static/content baseline -> approved content/design implementation -> accessibility/performance validation -> Pages preview -> owner review -> production. See `roadmap.md` for tasks and unresolved decisions. No delivery date is assumed.
