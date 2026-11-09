---
name: Astro-Archaeology Telemetry Interface
colors:
  surface: '#101419'
  surface-dim: '#101419'
  surface-bright: '#36393f'
  surface-container-lowest: '#0a0e14'
  surface-container-low: '#181c21'
  surface-container: '#1c2025'
  surface-container-high: '#262a30'
  surface-container-highest: '#31353b'
  on-surface: '#e0e2ea'
  on-surface-variant: '#bbc9c9'
  inverse-surface: '#e0e2ea'
  inverse-on-surface: '#2d3136'
  outline: '#869394'
  outline-variant: '#3c4949'
  surface-tint: '#52d9de'
  primary: '#95fbff'
  on-primary: '#003738'
  primary-container: '#5ce1e6'
  on-primary-container: '#006265'
  inverse-primary: '#00696c'
  secondary: '#ffb77a'
  on-secondary: '#4c2700'
  secondary-container: '#d37b20'
  on-secondary-container: '#432100'
  tertiary: '#e2f1af'
  on-tertiary: '#2a3405'
  tertiary-container: '#c6d595'
  on-tertiary-container: '#505d29'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#73f6fb'
  primary-fixed-dim: '#52d9de'
  on-primary-fixed: '#002021'
  on-primary-fixed-variant: '#004f52'
  secondary-fixed: '#ffdcc2'
  secondary-fixed-dim: '#ffb77a'
  on-secondary-fixed: '#2e1500'
  on-secondary-fixed-variant: '#6d3a00'
  tertiary-fixed: '#dae9a8'
  tertiary-fixed-dim: '#bfcd8e'
  on-tertiary-fixed: '#161e00'
  on-tertiary-fixed-variant: '#404b1a'
  background: '#101419'
  on-background: '#e0e2ea'
  surface-variant: '#31353b'
typography:
  display-lg:
    fontFamily: Space Grotesk
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: 0em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: 0em
  headline-sm:
    fontFamily: Space Grotesk
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: 0.01em
  body-lg:
    fontFamily: Space Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
    letterSpacing: 0em
  body-md:
    fontFamily: Space Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: 0em
  body-sm:
    fontFamily: Space Grotesk
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0.01em
  code-lg:
    fontFamily: JetBrains Mono
    fontSize: 16px
    fontWeight: '500'
    lineHeight: 24px
    letterSpacing: 0.02em
  code-md:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.03em
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.08em
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 14px
    letterSpacing: 0.1em
  telemetry-coordinate:
    fontFamily: JetBrains Mono
    fontSize: 10px
    fontWeight: '700'
    lineHeight: 12px
    letterSpacing: 0.15em
spacing:
  gutter: 1rem
  gutter-tablet: 1.25rem
  gutter-desktop: 1.5rem
  margin: 1rem
  margin-tablet: 2rem
  margin-desktop: 3rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system draws visual lineage from analog space-age instrumentation, planetary field telemetry, and xeno-linguistic translation interfaces. It is calibrated for exploratory field researchers, xenobiologists, and deep-space telemetry operators who require immediate, uncompromising data legibility under variable lighting environments.

The visual style merges technical retro-futurism with rigorous information architecture:
- **Analog Scientific Instrument:** High-density, utilitarian surfaces inspired by mid-century deep space probes, field radios, and expedition loggers.
- **Luminescent Telemetry:** Luminescent amber, cyan, and solar bone accents punctuate an abyssal slate void, simulating phosphor readouts against dead-space navigation planes.
- **Tactile Precision:** Physical bezel metaphors, modular telemetry tags, calibrated reticles, and sub-pixel alignment anchors convey an authentic physical tool designed to survive planetary expeditions.
- **Utilitarian Elegance:** Decorative clutter is eliminated; visual distinction relies on structural gridlines, geometric badges, translation branches, and responsive coordinate displays.

## Colors

The palette is tuned to achieve strict WCAG AAA contrast compliance across all essential interactive and telemetry elements against an abyssal dark canvas.

### Palette Architecture
- **Primary (`#5CE1E6` / Nomai Cyan):** High-energy electromagnetic frequency. Reserved for confirmed translations, primary targeting vectors, active frequencies, and interactive focuses. Emits a sub-perceptual cyan aura upon cursor proximity.
- **Secondary (`#FF9F43` / Signal Amber):** Solar radiation frequency. Denotes unresolved anomalies, active sensor scans, temporal warnings, audio wave transients, and critical system alerts.
- **Tertiary (`#E2F1AF` / Solar Bone / Phosphor Lime):** Bioluminescent archival tint. Applied to ancient text transcriptions, botanical telemetry, botanical age rings, and contextual script tooltips.
- **Neutral Deep Canvas (`#090D12` & `#0F1722`):** Low-reflectance deep space slate-charcoal. Provides an infinite optical baseline that prevents eye fatigue in dark monitoring bays while maximizing phosphor readback separation.

### Surface and Border Tiers
- **Void Surface:** `#090D12` (Viewport background, system canvas)
- **Chassis Surface:** `#0F1722` (Panels, docking bays, modular card backgrounds)
- **Instrument Surface:** `#16202E` (Input trays, interactive active wells, elevated modals)
- **Bezel Rule:** `#1E293B` (Defines modular structure with 1px hairline separation)
- **High-Contrast Text Primary:** `#F8FAFC` (15.8:1 contrast against canvas)
- **Muted Telemetry Metadata:** `#94A3B8` (7.2:1 contrast against canvas)

## Typography

The typographic hierarchy pairs two technical typefaces with strict functional segregation:

1. **Space Grotesk (Humanist-Geometric Engine):** Serves as the primary voice for editorial narratives, translated alien logs, section headers, and macroscopic telemetry summaries. Its idiosyncratic ink-traps and raw geometric terminals evoke mid-century engineering schematics while retaining human warmth.
2. **JetBrains Mono (Instrument Readout Engine):** Used exclusively for system metrics, coordinates, status markers, frequencies, machine code, and input telemetry tags. Monospaced tabular alignment guarantees rock-solid alignment of varying numerical readings without visual jitter during real-time telemetry updates.

All labels employ uppercase styling with open tracking (`0.08em` to `0.15em`) to simulate physical stamp-etched markings on field hardware.

## Layout & Spacing

Layouts follow a modular rack-mount philosophy. Screens are divided into explicit telemetry channels, translator viewports, and instrument rails.

### Grid Rhythm & Viewports
- **Desktop (1200px+):** 12-column rigid fluid grid flanked by contextual HUD rails (fixed 64px left rail for spatial navigation, collapsible 320px right dock for transcription archives). Margins are calibrated to `3rem` (`space-xl` + `space-sm`) with `1.5rem` gutters.
- **Tablet (768px – 1199px):** 8-column layout. Side telemetry docks fold into top horizontal instrument bezels. Outer margins compress to `2rem`.
- **Mobile (Below 768px):** 4-column viewport. Telemetry controls stack vertically into accordion-hinged data modules with `1rem` outer canvas padding to maximize readable display area for transcribed logs.

### Rhythm Principles
Layout space is strictly mathematical, incremented on an 8px base grid (`0.5rem`). Internal padding of cards and bezels mirrors instrumentation clearances: compact micro-spacing (`space-xs`, `space-sm`) clusters related sensor metrics, while structural sections separate cleanly with `space-lg` and `space-xl`.

## Elevation & Depth

Depth in this system rejects conventional diffuse soft drop shadows. Instead, it relies on physical bezel tiers, hairline borders, and phosphor emissive glow.

### Structural Depth Tiers
1. **Canvas (Ground Layer):** Deep slate `#090D12`. Employs a non-intrusive CSS scanline overlay: `repeating-linear-gradient(0deg, rgba(0,0,0,0.15), rgba(0,0,0,0.15) 1px, transparent 1px, transparent 2px)` at 0.04 overall opacity, anchoring the display as an authentic cathode-ray telemetry display.
2. **Recessed Wells (Troughs & Inputs):** Solid `#090D12` inset within a `#1E293B` bezel with a 1px inner border shadow (`inset 0 1px 2px rgba(0, 0, 0, 0.8)`).
3. **Mounted Chassis (Cards & Panels):** Solid `#0F1722` surface framed with a crisp `1px solid #1E293B`.
4. **Active/Focused Telemetry Modules:** Elevated visually via luminescence rather than distance: the border transitions from `#1E293B` to `#5CE1E6` accompanied by an exterior phosphor aura: `box-shadow: 0 0 12px rgba(92, 225, 230, 0.25), inset 0 0 4px rgba(92, 225, 230, 0.1)`.
5. **Heads-Up Overlays (Modals & Reticles):** Backdrop blur of `8px` combined with `#090D12` at 85% opacity, framed by a high-contrast accent rule (`#5CE1E6` or `#FF9F43`) at top and bottom edges.

## Shapes

The interface embraces a strictly architectural, unrounded geometry (`roundedness: 0`). 

- **Sharp Corners (0px):** Precision-milled edge treatments reflect rugged space expedition hardware. No organic corner rounding is permitted.
- **Chamfered Notches:** High-priority cards, action triggers, and active translation nodes feature diagonal 45-degree corner clips (4px to 8px chamfers) via CSS `clip-path: polygon()`. This provides tactile mechanical distinctiveness while reinforcing the technical HUD framework.
- **Crosshair Reticles & Anchors:** Corners of primary monitoring pods feature hairline optical reticles (`+` markings or corner ticks) that highlight field calibration without interfering with textual translation streams.

## Components

### Buttons & Telemetry Triggers
- **Primary Execution (Translate / Scan):** Chamfered top-right corner. Background `#5CE1E6`, text `#090D12` (JetBrains Mono Bold, uppercase). On hover: background shifts to `#F8FAFC` with an outer cyan phosphor aura (`0 0 16px rgba(92, 225, 230, 0.4)`).
- **Secondary Action (Frequency Shift / Log):** Transparent background, 1px solid `#1E293B`, text `#5CE1E6`. On hover: border shifts to `#5CE1E6`, background to `rgba(92, 225, 230, 0.08)`.
- **Destructive / Abort:** Border and text `#FF9F43`. Hover transitions trigger an amber halo warning.

### Telemetry Tags & Chips
- Monospaced badge modules with a 1px border. Dimensions: compact vertical height (20px to 24px), tracked typography (`label-sm`).
- **Nomai Script Tag:** Background `rgba(92, 225, 230, 0.1)`, border `1px solid #5CE1E6`, text `#5CE1E6`.
- **Unresolved Anomaly Tag:** Background `rgba(255, 159, 67, 0.1)`, border `1px solid #FF9F43`, text `#FF9F43`.
- **Biomarker / Age Ring Tag:** Background `rgba(226, 241, 175, 0.1)`, border `1px solid #E2F1AF`, text `#E2F1AF`.

### Translation & Telemetry Cards
- Surface `#0F1722`, border `1px solid #1E293B`.
- Header bar features a sub-divided technical title strip containing a coordinate identifier (e.g., `LOC://38.409.N2`) in JetBrains Mono (`label-sm`), separated from the content payload by a 1px horizontal rule.
- Hover state: Border illuminates to `#5CE1E6` with a smooth 150ms transition.

### Input Fields & Frequency Dials
- Recessed background `#090D12`, border `1px solid #1E293B`, font `JetBrains Mono` (`code-md`), text `#F8FAFC`.
- Focus state: Border illuminates to `#5CE1E6` with a faint cyan inner glow; field header label glows `#5CE1E6`. Placeholder text styled in `#475569`.

### Checkboxes & Toggle Switches
- **Checkboxes:** 14x14px square boxes, unrounded, 1px solid `#1E293B`. When active: solid fill `#5CE1E6` with a deep-slate glyph or square pip.
- **Toggle Switches:** Segmented rocker-switch metaphor. Two contiguous sharp cells: inactive `[OFF]` in `#1E293B`, active `[ON]` illuminated in `#5CE1E6` with dark glyphs.

### System-Specific Additions
- **Translation Branching Tree:** SVG/Canvas connectors in hairline `#1E293B` linking parent alien text nodes to translated branch transcripts. Hovering over a branch illuminates the path upstream in `#5CE1E6`.
- **Coordinate Marker / Reticle:** Absolute-positioned crosshairs positioned around active interactive components displaying real-time cursor azimuth and elevation coordinates (`AZ-112.4 / EL+04.8`).
- **CRT Waveform Audio Monitor:** Oscilloscope strip rendering frequency spikes in `#FF9F43` to visualize ambient audio playback or radio signal discovery.