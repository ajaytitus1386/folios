# Application source

This is the runnable Astro application. The planning documents live in `../docs/`; the quick editing guide is `../docs/quick-reference.md`.

- `content/`: trusted local MDX and adjacent source assets. The content loaders match only top-level `*.mdx`.
- `components/`: Astro presentation components; `mdx/` holds article components, `hero/` holds the optional solar hero, and `radio/` holds the optional player shell.
- `data/`: site identity, navigation, experience, feature flags, and optional-feature configuration.
- `layouts/`: shared document, project, and content layouts.
- `lib/`: publication policy, sorting, date formatting, and URL helpers.
- `pages/`: static routes, RSS, robots, and 404.
- `scripts/`: small client-side enhancements; the radio player behavior lives here.
- `styles/`: semantic tokens, local-font hooks, global base styles, and MDX prose typography.

Do not import reference HTML or read sibling repositories at build time.
