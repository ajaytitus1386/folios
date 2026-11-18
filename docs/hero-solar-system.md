# Hero solar system

Status: implemented and enabled on 2026-11-18. Visual tuning remains open.

## Approach

- **About is the central star.** Experience, Projects, Writing, and Contact orbit outward in that order.
- Orbit lines are **static SVG ellipses**, each rotated by its own tilt angle.
- Bodies move with **CSS `offset-path` + `offset-distance`** inside rotated orbit planes. There is no canvas, WebGL, animation library, or client JavaScript.
- Directional lighting uses a rotating `.solar-body__shade` overlay. The shade angle is computed from the orbit phase and ellipse radii, so the dark side tracks the outward direction rather than a fixed light source.
- The four orbit radii intentionally grow: `12%`, `19%`, `27%`, `40%` of the hero container. The gaps are `7`, `8`, and `13` percentage points, so the outer gap is visibly larger.
- Each body has its own palette-derived material color and surface treatment.
- Experience is a binary pair: two probe-sized copper nodes connected by a faint cyan tether. The pair spins locally while its center follows the solar orbit as one link.
- Each link is a real `<a>` element. A click either scrolls to a homepage section or navigates to a page.
- The outer bodies have higher stacking order, matching the “camera outside” assumption.
- Name tags live in a separate top layer above every orbit plane.
- Hover/focus pauses the moving body and its matching tag so the target is stable.
- Touch and small screens use a two-column link grid with always-visible labels.
- Reduced-motion users get static bodies at their configured start positions.
- Browsers without CSS motion paths also get the static grid fallback.
- The instruction hint was removed; interaction is discoverable through hover/focus and the body materials.

## Files

| File | Responsibility |
| --- | --- |
| `src/data/hero.ts` | Body order, labels, links, orbit geometry, speed, phase, size. |
| `src/components/hero/SolarSystem.astro` | Markup, SVG orbits, interaction CSS, animation, fallbacks. |
| `src/data/site.ts` | `features.solarSystem` switch. |
| `src/styles/global.css` | `scroll-margin-top` so anchored sections clear the sticky header. |
| `src/pages/index.astro` | Chooses between `SolarSystem` and the static `HeroOrbit` fallback. |

## Tweak points

| Change | Where | Notes |
| --- | --- | --- |
| Body order / section mapping | `heroBodies` in `src/data/hero.ts` | The array order also defines tab order and outer-z stacking. |
| Orbit gap | `orbit.rx` / `orbit.ry` | These are radii as percentages of the hero container. Both orbit line and motion path use them. |
| Orbit angle | `orbit.tilt` | Degrees. Near `0` is horizontal; near `90` is a tall perpendicular-looking orbit. |
| Orbit speed | `orbit.duration` | Use long durations. Slow motion keeps moving links usable. |
| Starting phase | `orbit.delay` and `orbit.start` | `delay` is the animated position; `start` is the reduced-motion position. Keep them roughly in sync. |
| Whole-system scale | `--solar-scale` in `src/styles/tokens.css` | One knob for the container width, body sizes, labels, and hit areas. `1` is the current size; the container is capped at `88vw`. |
| Orbit-only scale | `orbit.rx` / `orbit.ry` in `src/data/hero.ts` | Changes one orbit without changing body or label sizes. |
| Body size | `size` in `src/data/hero.ts` and `.solar-body--<id>` CSS | `lg`, `md`, `sm`; the id class also controls color/material. Individual disc widths live in the `<id>` rules. |
| Body material | `--body-<id>-*` tokens in `src/styles/tokens.css` | Base, highlight, and shadow color for each body. |
| Surface texture | `.solar-body--writing`, `.solar-body--projects`, `.solar-body--contact` in `SolarSystem.astro` | Writing is a dark gray fill with an olive outline; Projects uses banding; Contact uses a probe ring. |
| Binary pair | `binary: true` in `src/data/hero.ts`; `.binary` rules in `SolarSystem.astro` | Experience renders two probe-sized nodes and a cyan tether. |
| Binary node size / separation | `.binary__node`, `.binary__node--a/--b` | Node size is `0.95rem × --solar-scale`; center separation is `±1.1rem × --solar-scale`. |
| Binary tether | `.binary__tether` | Width, height, gradients, opacity, and glow. |
| Binary spin | `.binary` animation and `binary-spin` keyframes | Current cycle is `20s`; paused on hover/focus and disabled for reduced motion. |
| Directional shade | `.solar-body__shade` and `--shadow-angle` | Rotating highlight/terminator overlay. The exact angle comes from `--orbit-angle`, `rx`, `ry`, and tilt. |
| Orbit angle driver | `@property --orbit-angle` and `orbit-angle` keyframes | Registered custom property animated in sync with `solar-orbit`. Also supplies the static reduced-motion angle via `--start-angle`. |
| Binary shade | `.binary__node::after` | Both nodes share one `--shadow-angle` from the Experience body; the local binary spin is subtracted with `--binary-angle`. |
| Label copy | `label` and `description` in `src/data/hero.ts` | `description` becomes the accessible label suffix. |
| Label appearance | `.solar-label__content` in `SolarSystem.astro` | Position, size, background, kicker, and transition. |
| Label stacking | `.solar-labels` z-index above `.solar-bodies` | Keeps every name tag above the furthest planet. |
| One-label behavior | `:has(...)` rules in `SolarSystem.astro` | Pointer hover wins when hover and keyboard focus disagree. |
| Motion pause | `.solar-body--orbit:hover/:focus-visible` and label show rules | Keeps the hit target and tag still while open. |
| Central glow | `.solar-system__glow` | Decorative, non-interactive. |
| Orbit line style | `.solar-system__orbits` and `:nth-child(...)` | Keep the lines static; animate only bodies. |
| Disable the feature | `features.solarSystem: false` in `src/data/site.ts` | Falls back to `HeroOrbit.astro`. |

### Phase calculation

If you change a duration, recalculate the matching static start:

```text
start percentage = (absolute negative delay / duration) * 100
```

Example: `delay: -20s` with `duration: 58s` is roughly `34%`.

## Interaction rules

1. Hovering a body pauses its orbit and opens its name tag.
2. Hovering or focusing Experience also pauses the inner binary spin, so the pair and tag stay still.
3. Keyboard focus does the same and shows the focus ring.
4. Only one tag is visible when hover and focus target different bodies; hover takes precedence.
5. Clicking a body follows its `href`.
5. The moving body is never the only way to reach a section: the header navigation and normal page content remain available.
6. On touch, the grid exposes all labels without hover.
7. On mobile, the grid preserves the same order and destinations.

## Performance

- No JavaScript is added to the homepage.
- No canvas, WebGL, Three.js, or animation library.
- Animation uses CSS transforms, `offset-distance`, and one registered `--orbit-angle` per orbiting body. There is no animated `box-shadow`.
- The shade overlay only rotates a static gradient; the `box-shadow` remains an outer glow.
- Four bodies and four label anchors move; the binary pair adds one local spin.
- The orbit SVG and glow are static.
- No preloader is needed at the current implementation size.
- Fonts are already preloaded separately; see `src/styles/fonts.css` and `BaseLayout.astro`.

## Acceptance checks

- [x] About is central; Experience, Projects, Writing, and Contact orbit outward.
- [x] Orbit lines are static.
- [x] Bodies animate along the path.
- [x] Hover shows one name tag; animation pauses.
- [x] Keyboard focus shows one name tag.
- [x] Name tags render above every orbit plane, including the largest outer orbit.
- [x] The temporary hover-instruction hint is removed.
- [x] Clicking scrolls to `#about`, `#experience`, `#projects`, `#writing`, or `#contact`.
- [x] Outer bodies have higher z-index.
- [x] Mobile uses a labeled grid.
- [x] Reduced-motion mode has no orbit animation.
- [x] No homepage JavaScript was added.
- [x] Build and type checks pass.
