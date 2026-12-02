# Portio migration inventory

Inventory from the local `../Portio` source on 2026-11-08. No legacy files have been modified. Listed external URLs are source data, not verified live destinations.

## Existing technical baseline

`package.json` declares Gatsby `^4.24.0`, React `^18.2.0`, Sass, GraphQL-based filesystem content/images, Markdown transformation, Font Awesome, Framer Motion, intersection observation, a carousel, and Vercel analytics. The rebuild should migrate content and selected assets, not the plugin graph, GraphQL queries, animation code, or Vercel deployment assumptions. The README identifies the prior deployment as `https://portio-eight.vercel.app/`.

## Content inventory

| Legacy file | Title / legacy slug | Proposed new ID | Notes |
| --- | --- | --- | --- |
| `src/projects/home/harper.md` | Harper / `nextjs-harper` | `harper` | Priority 1; live URL recorded as `https://harper.ajaytitus.com/`; review claims and images. |
| `src/projects/home/dudo.md` | Dudo / `nextjs-dudo` | `dudo` | Priority 2; live URL recorded as `https://dudo.ajaytitus.com/`. |
| `src/projects/home/portio.md` | Portio / `react-portio` | `portio` | Priority 1 also; current priority ties require deterministic ordering. |
| `src/projects/home/invoicer.md` | Invoice Generator / `nextjs-invoicer` | `invoice-generator` | Priority 4; recorded Vercel URL must be checked. |
| `src/projects/home/fingerprint.md` | Finger Print Matcher / `python-fingerprint` | `fingerprint-matcher` | Priority 3; verify naming and project evidence. |
| `src/projects/home/avalonlogo.md` | Avalon Logo Design / `illustrator-avalonlogo` | `avalon-logo` | No priority seen; preserve if relevant and rights allow. |
| `src/projects/about/about.md` | legacy about content | structured about data | Review separately rather than making a public project. |

No content collection was observed. A content section may launch with an empty state rather than fabricated articles.

## Field mapping

- `title` -> `title` after editorial review.
- `stack` pipe-separated text -> array of technology names.
- `slug` -> proposed filename ID; inspect real old routes before creating redirects. A content slug alone does not prove an old public detail route existed.
- `thumb` -> local `cover` with newly reviewed `coverAlt`.
- `images` -> local MDX body figures, captions and alt text; no carousel dependency by default.
- `url` -> optional `liveUrl`, only after validation.
- `priority` -> explicit `order`; use nullish/default semantics so `0` is valid, not `priority || fallback`.
- `category: home` -> no longer needed; use explicit `featured` and collection membership.
- All migrated entries start `draft: true` until approved. Do not derive missing role/year/metrics from generated design copy.

## Identity and links

Portio records email `ajaytitus1386@gmail.com`, GitHub `https://github.com/ajaytitus1386`, LinkedIn `https://www.linkedin.com/in/ajay-titus-563b7718b/`, and Dribbble `https://dribbble.com/a_titus`. Confirm preferred current profiles before release. Export footer links include generic destinations and must not replace the specific verified profiles.

## Assets and rights

Candidates are under legacy `src/images/thumbs/`, `src/images/nextjs/`, `src/images/illustrator/`, and selected other image/SVG directories. Copy only approved assets when migrating actual content, normalize filenames, avoid duplicate JPG/PNG variants without purpose, record origin, optimize appropriately, and review licensing/privacy. Do not copy the entire legacy asset tree by default. Existing Portio has a license file, but no licensing decision is inferred for this new repository or third-party imagery/fonts.

## Per-item checklist

- [ ] Confirm ownership/permission, relevance, current facts and working links.
- [ ] Expand short legacy description into an honest case study; no invented outcomes.
- [ ] Set role/status/stack/order and optional verified year/links.
- [ ] Copy local images, add alt descriptions, verify output dimensions.
- [ ] Review final MDX and metadata, then explicitly publish.
- [ ] Test detail/index/home/metadata and any justified legacy redirects.
