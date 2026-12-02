# Icons

The project uses two local icon sources:

```text
@lucide/astro        # interface icons
@iconify-json/mdi    # brand marks for GitHub, LinkedIn, and Dribbble
```

Lucide renders inline Astro SVG components. Brand marks are read from the local Material Design Icons JSON at build time and rendered by `src/components/SocialIcon.astro`. Both use `currentColor` and require no React, Tailwind, icon font, runtime Iconify API, or CDN.

## Import and use

Import the named icon component directly in an `.astro` file:

```astro
---
import { ChevronDown, ChevronRight } from "@lucide/astro";
---

<ChevronDown size={16} stroke-width={1.5} />
<ChevronRight size={16} stroke-width={1.5} />
```

Useful icons:

- `ChevronDown`, `ChevronUp`, `ChevronLeft`, `ChevronRight`
- `ArrowRight`, `ArrowUpRight`, `ArrowLeft`, `ArrowDown`
- `ExternalLink`
- `Plus`, `Minus`, `X`
- `Menu`, `Search`

Browse the full set at [lucide.dev/icons](https://lucide.dev/icons/).

## Props

| Prop | Default | Notes |
| --- | --- | --- |
| `size` | `24` | Number, in pixels. Use `14`–`18` for inline UI icons. |
| `color` | `currentColor` | Usually leave this alone so the parent link/button controls it. |
| `stroke-width` | `2` | Use `1.25`–`1.5` for the existing instrument-panel look. |
| `class` | — | Standard SVG class attribute. |

All normal SVG presentation attributes can also be passed.

## Accessibility

Lucide icons are `aria-hidden="true"` by default. That is correct for decorative icons inside links or buttons with visible text.

For an icon-only button, put the accessible name on the button:

```astro
<button type="button" aria-label="Open project">
  <ArrowUpRight size={16} stroke-width={1.5} />
</button>
```

If the icon itself carries essential meaning and has no surrounding label, give it a title or `aria-label`:

```astro
<ChevronDown aria-label="Expand details" />
```

Do not use an unlabeled icon as the only interactive control.

## MDX

Astro components work directly inside MDX:

```mdx
import { ChevronRight } from "@lucide/astro";

<ChevronRight size={16} stroke-width={1.5} />
```

## Keep it tree-shaken

Import the icons you use explicitly:

```astro
import { ChevronDown, ArrowUpRight } from "@lucide/astro";
```

Avoid dynamic string lookup unless you deliberately build a small explicit map. Never render an icon name from user input.

## Brand icons

`src/components/SocialIcon.astro` renders GitHub, LinkedIn, and Dribbble marks from `@iconify-json/mdi`:

```astro
---
import SocialIcon from "../components/SocialIcon.astro";
---

<SocialIcon name="github" size={16} />
```

The `name` prop is limited to `github`, `linkedin`, or `dribbble`. Icons inherit `currentColor`, so the surrounding link controls the color.

## If you need another icon family

Prefer Lucide for new interface icons. If a brand mark is missing, add the needed local Iconify JSON package and map it through a small component like `SocialIcon.astro`. Do not add a runtime Iconify API or icon web font for this static site.

## License

Lucide is ISC-licensed. Material Design Icons are Apache-2.0 licensed. The installed packages include their license notices.
