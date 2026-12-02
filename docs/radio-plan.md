# Radio plan

Status: **planned, not implemented.** Agreed 2026-11-21. `features.radio` stays `false` until this ships.

## Goals

- Ambient background music with a few themed tracks (lofi Outer Wilds) mixed in.
- Audio starts only after a user click. The waveform animates to show playback.
- At most 5 selections: a few distinct stations plus one or two themed loops.
- Lives in the navbar. `src/components/SiteHeader.astro` now renders the waveform mark in the header and reserves a `data-drawer-radio` slot in the mobile drawer; the player itself is still the disabled shell.

## Decision

**Approach B plus a "Drift" slot**: curated hardcoded slots, one native `<audio>` element, a CSS waveform, self-hosted loops, and one ambient shuffle from Creative Commons tracks.

Rejected:

| Approach | Why not |
| --- | --- |
| A. Radio Browser at runtime (the current shell) | Two external hops per play, stale or wrong stations, no rights guarantee. |
| C. Own and CC audio only | Safest legally, but no live stations. |
| D. Web Audio engine | Largest build. Crossfade and a real analyser only work on audio we host or that sends CORS headers. |

## Slots (max 5)

| # | Slot | Source | Status |
| --- | --- | --- | --- |
| 1 | Outer Wilds lofi (loop) | Self-hosted | Blocked on rights |
| 2 | Outer Wilds lofi 2 (loop, optional) | Self-hosted | Same |
| 3 | MUGEN Radio (live) | `https://mugenradio.com/hls/live.m3u8` (HLS) | Permitted for non-commercial use with attribution |
| 4 | Drift (ambient shuffle) | Musefi playlist, CC0/CC BY/CC BY-SA | Header check pending |
| 5 | Spare | None | Empty |

## Source research

- **Radio Browser API**: free, keyless, CORS-open directory of stations. It is not a license. Use it only to discover and verify stations by hand, not at runtime.
- **SomaFM**: excluded. Its terms (updated Sep 2026) forbid third-party apps and website embedding and say permission cannot be granted. Link-outs are fine.
- **Radio Paradise** `stream.radioparadise.com/mellow-128`: reachable and CORS-friendly, but eclectic rather than ambient, and no third-party policy was found. Email them before using it. `ambient-128` returned 404.
- **MUGEN Radio**: 24/7 AI lofi ambient HLS. Free for non-commercial use; the music is CC BY-NC 4.0. Required credit: "Music: MUGEN Radio (AI-generated) — mugenradio.com". The operator warns the stream can stop, so keep a fallback.
- **Musefi** (`https://musefi.lol/playlist-ambient.json`, moods `ambient`, `lofi`, `chill`, `synth`): tracks from the Internet Archive with artist, license and source per track. Always show the artist and license. Audio response headers are **not yet verified**.
- **Echoes of Bluemars**: unverified. The status page is plain `http`, which browsers block on an `https` site.
- Re-check any URL before shipping. Station links and terms change.

## Constraints that shape the build

1. **Autoplay.** Call `audio.play()` only inside a click handler.
2. **Waveform.** Drive CSS bars from real playback state (`playing`, `waiting`, `pause`, `error`). Do not attach `createMediaElementSource` to cross-origin streams: without CORS it mutes the audio, and Safari returns zeros for cross-origin streams.
3. **Persistence.** The site has no `ClientRouter`, so a page navigation reloads and stops the audio. Fix: add `ClientRouter` and `transition:persist` on the header and audio element, then re-test every page script.
4. **Header states.** The header becomes a floating pill after 400px of scroll. On desktop it docks near the bottom edge; below `64rem` it becomes a compact full-width dock with the brand, waveform, and menu button. The radio dropdown must work in both states. On small screens, the nav links and radio controls live in the drawer; the brand and waveform stay in the header.
5. **Hosting.** Cloudflare Pages allows 25 MiB per file, as I recall (verify). Transcode loops to AAC or Opus at 96–128 kbps, about 1 MB per minute.
6. **Privacy.** No audio request until the visitor presses play. Store only the station and volume in `localStorage`.

## Build steps

1. **Config.** Replace the Radio Browser shape in `src/data/radio.ts` with a typed slot list. Each slot has `kind` (`loop`, `live` or `playlist`), `label`, `src`, `credit`, `license` and `homepage`. Add a `rightsConfirmed` flag so unconfirmed slots can't be enabled.
2. **Player.** Rewrite `src/scripts/radio.ts` around one `<audio>` element.
   - Status states: `TUNING`, `SIGNAL LOCKED`, `SIGNAL LOST`.
   - Lazy-load `hls.js` only when MUGEN is selected, and use native HLS on Safari.
   - Drift: fetch the playlist on first select, shuffle, advance on `ended`, and show per-track credits.
   - Media Session metadata and controls.
3. **Waveform.** CSS bars, animated only while truly playing, flat when paused, buffering or errored, and static under `prefers-reduced-motion`.
4. **Navbar UI.** Turn the header waveform mark into a compact button that expands into a 5-item dial on desktop and fills the reserved drawer slot on small screens. It needs keyboard support and an `aria-live` status. Use Lucide icons (see [icons](icons.md)).
5. **Persistence.** Add `ClientRouter` in `BaseLayout.astro` and persist the radio across navigation. Then re-test the hero animations, hover and focus labels, scroll navigation and the radio script.
6. **Assets.** Add the extracted and transcoded loops under `public/audio/` (or `src/assets`), with a credits entry for each.
7. **Docs and checks.** Update this file, `quick-reference.md` and `README.md`. Run `npm run check` and `npm run build`. Test play, pause, station switch, error and mobile. Confirm the homepage makes no audio request before the first click.

## Open items (blockers)

- **Outer Wilds tracks.** They were made by someone else, and the music is derived from Andrew Prahlow's score. Get written permission to host them, or link out instead. Record the creator's name and link. Until then, build slots 1 and 2 as placeholders with `rightsConfirmed: false`.
- **Source files.** When the mp4s arrive, check whether they have video. Extract the audio and transcode it.
- **MUGEN.** Confirm the portfolio is non-commercial and show the required credit.
- **Musefi.** Verify the playlist and audio response headers, and check the license field per track.
- **Radio Paradise.** Optional. Email for permission before adding.
- **Cloudflare Pages.** Confirm the 25 MiB per-file limit against the current docs.
- **Hero check.** After adding `ClientRouter`, confirm the CSS-only hero still runs correctly on navigation.

## Ideas to include if time allows

- Frequency-dial look with a brief static burst on station change.
- Optional campfire and cricket ambience toggles over the themed loops.
- Crossfade between slots.
- Now-playing line for self-hosted and Drift tracks.
- Sleep timer and keyboard shortcuts.
