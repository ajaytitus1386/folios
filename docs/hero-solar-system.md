# Hero solar system

Status: implemented and enabled on 2026-11-18. Visual tuning remains open.

## Approach

- **About is the central star.** Experience, Projects, Content, and Contact orbit outward in that order.
- Orbit lines are **static SVG ellipses**, each rotated by its own tilt angle.
- Bodies move with **CSS `offset-path` + `offset-distance`** inside rotated orbit planes. There is no canvas, WebGL, animation library, or client JavaScript.
- Directional lighting uses a rotating `.solar-body__shade` overlay. The shade angle is computed from the orbit phase and ellipse radii, so the dark side tracks the outward direction rather than a fixed light source.
- The four orbit radii intentionally grow: `12%`, `19%`, `30%`, `45%` of the hero container. The gaps are `7`, `11`, and `15` percentage points, so the outer gap is visibly larger.
- Each body has its own palette-derived material color and surface treatment.
- Experience is a binary pair: two probe-sized copper nodes connected by a faint cyan tether. The pair spins locally while its center follows the solar orbit as one link.
- Each link is a real `<a>` element. A click either scrolls to a homepage section or navigates to a page.
- Orbit planes depth-sort against the central star: bodies on the near/lower half of their tilted orbit sit above the sun, and bodies on the far/upper half sit behind it. Outer-versus-inner order is preserved within each depth group. Name tags live in a separate top layer above every orbit plane.
- Hover/focus pauses the moving body and its matching tag so the target is stable on pointer and keyboard devices.
- Below `60rem`, the solar system becomes a blurred, inert background behind the hero copy. The orbital links are not interactive there; the header drawer carries the full text navigation.
- Reduced-motion users get static bodies at their configured start positions.
- Browsers without CSS motion paths get the static two-column grid fallback.
- The instruction hint was removed; interaction is discoverable through hover/focus and the body materials.

## Files

| File | Responsibility |
| --- | --- |
| `src/data/hero.ts` | Body order, labels, links, orbit geometry, speed, phase, size. |
| `src/components/hero/SolarSystem.astro` | Markup, SVG orbits, interaction CSS, animation, fallbacks. |
| `src/data/site.ts` | `features.solarSystem` switch. |
| `src/styles/global.css` | `scroll-margin-top` so anchored sections clear the header, plus the drawer scroll lock. |
| `src/pages/index.astro` | Chooses between `SolarSystem` and the static `HeroOrbit` fallback; owns the compact blurred-background hero layout and its inert toggle. |

## Tweak points

| Change | Where | Notes |
| --- | --- | --- |
| Body order / section mapping | `heroBodies` in `src/data/hero.ts` | The array order also defines tab order and outer-z stacking. |
| Orbit gap | `orbit.rx` / `orbit.ry` | These are radii as percentages of the hero container. Both orbit line and motion path use them. |
| Orbit angle | `orbit.tilt` | Degrees. Near `0` is horizontal; near `90` is a tall perpendicular-looking orbit. |
| Orbit speed | `orbit.duration` | Use long durations. Slow motion keeps moving links usable. |
| Starting phase | `orbit.delay` and `orbit.start` | `delay` is the animated position; `start` is the reduced-motion position. Keep them roughly in sync. |
| Whole-system scale | `--solar-scale` in `src/styles/tokens.css` | One knob for body sizes, labels, and hit areas. The container fills its hero column and is capped at `36rem × --solar-scale`. |
| Compact background scale | `nav.solar-system` override in `src/pages/index.astro` | Below `60rem`, the solar is absolute, centered, blurred, and sized with `clamp(34rem, 115vw, 54rem)`. Adjust the minimum, viewport multiplier, or cap here. |
| Compact background tint | `.hero-visual::after` in `src/pages/index.astro` | Radial and linear canvas gradients that keep the foreground copy readable. |
| Orbit-only scale | `orbit.rx` / `orbit.ry` in `src/data/hero.ts` | Changes one orbit without changing body or label sizes. |
| Body size | `size` in `src/data/hero.ts` and `.solar-body--<id>` CSS | `lg`, `md`, `sm`; the id class also controls color/material. Individual disc widths live in the `<id>` rules. |
| Body material | `--body-<id>-*` tokens in `src/styles/tokens.css` | Base, highlight, and shadow color for each body. |
| Surface texture | `.solar-body--content`, `.solar-body--projects`, `.solar-body--contact` in `SolarSystem.astro` | Content is a dark gray fill with an olive outline; Projects uses banding; Contact uses a probe ring. |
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
| Motion pause | `.solar-body--orbit:hover/:focus-visible`, `.orbit-plane:has(...)`, and label show rules | Keeps the hit target, plane depth animation, and tag still while open. |
| Depth stacking | `.orbit-plane` `z-index` calculation in `SolarSystem.astro` | Near-half planes add `20` to their base orbit order, moving them above the sun at `z-index: 10`. Update both values together if the sun's z-index changes. |
| Central glow | `.solar-system__glow` | Decorative, non-interactive. |
| Orbit line style | `.solar-system__orbits` and `:nth-child(...)` | Keep the lines static; animate only bodies. |
| Disable the feature | `features.solarSystem: false` in `src/data/site.ts` | Falls back to `HeroOrbit.astro`. |

### Phase calculation

If you change a duration, recalculate the matching static start:

```text
start percentage = (absolute negative delay / duration) * 100
```

Example: `delay: -20s` with `duration: 58s` is roughly `34%`.

### Depth sorting

Each body has its own `.orbit-plane`, so the plane's z-index can be switched without fighting the stacking context created by its transform.

- The sun uses `z-index: 10`.
- Back-half planes keep their base orbit order: `2–5`.
- Front-half planes use `base + 20`: `22–25`.
- The near/far test uses the rotated ellipse's vertical offset:

  ```text
  screenY = cos(orbitAngle) × rx × sin(tilt) + sin(orbitAngle) × ry × cos(tilt)
  ```

  A positive value means the body is below the center line and nearer the viewer. `sign()` and `max()` convert that to a 0/1 multiplier.
- The plane and body run the same `orbit-angle` animation, so the test stays aligned with the visible body. Hovering or focusing a body pauses both.
- The plain `z-index: var(--z)` declaration remains as the fallback when calculated integer z-index is unsupported. Browsers without it keep the old orbit-order stacking.

The depth only changes at the two horizon crossings per orbit. z-index is discrete, so the switch is intentional and not interpolated.

## Interaction rules

1. Hovering a body pauses its orbit and opens its name tag.
2. Hovering or focusing Experience also pauses the inner binary spin, so the pair and tag stay still.
3. Keyboard focus does the same and shows the focus ring.
4. Only one tag is visible when hover and focus target different bodies; hover takes precedence.
5. Clicking a body follows its `href`.
6. The moving body is never the only way to reach a section: the header navigation (or its drawer on small screens) and normal page content remain available.
7. Below `60rem`, the solar system is a blurred background layer. It is clipped by the hero, scaled up with a `34rem` minimum width, and marked `inert` + `aria-hidden` so its links stay out of the tab order.
8. On touch, the drawer is the labeled navigation path. The decorative background does not rely on hover or tapping.

## Performance

- No canvas, WebGL, Three.js, or animation library is used for the solar system.
- The solar component itself adds no JavaScript. A small homepage script toggles `inert`/`aria-hidden` on the links when the compact background layout is active.
- Animation uses CSS transforms, `offset-distance`, and one registered `--orbit-angle` per orbiting body and its plane. There is no animated `box-shadow`.
- The depth test is a CSS calculation on the existing animated angle; its result changes only at the two horizon crossings per orbit. It adds no JavaScript or per-frame layout loop.
- The shade overlay only rotates a static gradient; the `box-shadow` remains an outer glow.
- Four bodies and four label anchors move; the binary pair adds one local spin.
- The orbit SVG and glow are static.
- No preloader is needed at the current implementation size.
- Fonts are already preloaded separately; see `src/styles/fonts.css` and `BaseLayout.astro`.

## Acceptance checks

- [x] About is central; Experience, Projects, Content, and Contact orbit outward.
- [x] Orbit lines are static.
- [x] Bodies animate along the path.
- [x] Hover shows one name tag; animation pauses.
- [x] Keyboard focus shows one name tag.
- [x] Name tags render above every orbit plane, including the largest outer orbit.
- [x] The temporary hover-instruction hint is removed.
- [x] Clicking scrolls to `#about`, `#experience`, `#projects`, `#content`, or `#contact`.
- [x] Near-half bodies render above the sun; far-half bodies render behind it.
- [x] Outer orbit order is preserved within each depth group.
- [x] Mobile shows the blurred solar background behind the hero copy, with the scroll cue below the copy.
- [x] Reduced-motion mode has no orbit animation.
- [x] The compact background links are inert and removed from the tab order.
- [x] Build and type checks pass.
