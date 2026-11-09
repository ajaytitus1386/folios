# Design direction and source provenance

## Supplied reference

Original folder: `stitch_analog_sci_fi_portfolio_redesign` beside this repository. `reference/` contains unmodified copies of `DESIGN.md`, `code.html`, and `screen.png`. Retain these as ideation evidence, not application code. External URLs in the HTML are not fetched or vendored by preserving it.

## What to keep

- Screenshot composition and hierarchy: compact navigation, identity + orbital visualization, about/competency modules, timeline, asymmetrical project grid, contact channels.
- Dark slate surface tiers, cyan emphasis, amber secondary accent, restrained fine borders.
- Space Grotesk for reading/headings and JetBrains Mono for small amounts of metadata, self-hosted with license notices.
- An orbital diagram as local decorative SVG; hide nonsemantic ornament from assistive technology.

## Conflicts to resolve

| Conflict | Proposed v1 interpretation (pending owner approval) |
| --- | --- |
| DESIGN.md frontmatter uses `#101419` while prose uses `#090D12` | Start with screenshot/frontmatter palette: canvas `#101419`, deepest surface `#0a0e14`, card `#1c2025`, text `#e0e2ea`, muted `#bbc9c9`, cyan `#95fbff` / `#5ce1e6`, amber `#ffb77a`. Verify actual adjacent contrast. |
| Prose mandates zero radius; screenshot/HTML show rounded cards | Prefer screenshot's restrained rounded panels, not an automatic zero-radius conversion. Confirm before component implementation. |
| Prose describes translation tools, audio, rails, canvas, and live reticles absent from screenshot | Treat as speculative mood-board ideas, out of v1 scope. |
| Export uses Tailwind CDN, Google Fonts, Material Symbols font | Rebuild in native CSS with local WOFF2 and inline/local SVG. Do not reuse CDN scripts. |
| Export includes a message form | Replace with direct email/profile actions unless backend scope is explicitly approved. |
| HTML hides scrollbars and includes continuous motion | Keep scroll affordances, focus outlines, and reduced-motion alternatives. |
| Export claims strict AAA contrast | Re-test real combinations; v1 acceptance is verified AA, not inherited AAA claims. |
| Generated work history/metrics, availability, placeholder links, 2025 footer | Owner must verify; do not copy as authoritative personal facts. Use build-time year when implemented. |

## Proposed styling ownership

`src/styles/tokens.css` holds semantic color/type/space tokens; `global.css` holds reset/base/focus/motion rules; `prose.css` styles rendered MDX inside a `.prose` boundary; component-specific geometry stays in Astro scoped styles. No Sass, utility framework, CSS-in-JS, or component library initially.

Archive font licenses with local font files. Verify screenshot/export/legacy asset rights before public release; retaining a reference is not a license determination.
