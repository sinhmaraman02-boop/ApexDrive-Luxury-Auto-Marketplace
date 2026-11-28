---
name: Obsidian Kinetic
colors:
  surface: '#0f131c'
  surface-dim: '#0f131c'
  surface-bright: '#353942'
  surface-container-lowest: '#0a0e16'
  surface-container-low: '#181c24'
  surface-container: '#1c2028'
  surface-container-high: '#262a33'
  surface-container-highest: '#31353e'
  on-surface: '#dfe2ee'
  on-surface-variant: '#c2c6d8'
  inverse-surface: '#dfe2ee'
  inverse-on-surface: '#2c3039'
  outline: '#8c90a1'
  outline-variant: '#424656'
  surface-tint: '#b3c5ff'
  primary: '#b3c5ff'
  on-primary: '#002b75'
  primary-container: '#0066ff'
  on-primary-container: '#f8f7ff'
  inverse-primary: '#0054d6'
  secondary: '#a5e7ff'
  on-secondary: '#003543'
  secondary-container: '#00d2ff'
  on-secondary-container: '#00566a'
  tertiary: '#b9c8de'
  on-tertiary: '#233143'
  tertiary-container: '#647387'
  on-tertiary-container: '#f6f8ff'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#dae1ff'
  primary-fixed-dim: '#b3c5ff'
  on-primary-fixed: '#001849'
  on-primary-fixed-variant: '#003fa4'
  secondary-fixed: '#b6ebff'
  secondary-fixed-dim: '#47d6ff'
  on-secondary-fixed: '#001f28'
  on-secondary-fixed-variant: '#004e60'
  tertiary-fixed: '#d4e4fa'
  tertiary-fixed-dim: '#b9c8de'
  on-tertiary-fixed: '#0d1c2d'
  on-tertiary-fixed-variant: '#39485a'
  background: '#0f131c'
  on-background: '#dfe2ee'
  surface-variant: '#31353e'
typography:
  display-hero:
    fontFamily: Space Grotesk
    fontSize: 64px
    fontWeight: '700'
    lineHeight: 72px
    letterSpacing: -0.03em
  display-hero-mobile:
    fontFamily: Space Grotesk
    fontSize: 38px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 40px
    fontWeight: '600'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Space Grotesk
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 34px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Space Grotesk
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: 0em
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
  label-telemetry:
    fontFamily: Space Grotesk
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.1em
  currency-display:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 38px
    letterSpacing: -0.01em
  currency-display-mobile:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 30px
    letterSpacing: 0em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.5rem
  margin: 2rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system embodies high-performance hyper-luxury: an intersection of aerospace engineering, digital precision, and bespoke automotive craftsmanship. Drawing inspiration from marque flagships like Porsche, BMW M, and Rimac, the aesthetic prioritizes technical discipline, high-contrast dark surfaces, and razor-sharp digital precision. 

The design narrative leans into **Hyper-Technical Luxury Glassmorphism**:
- **Atmosphere:** Deep obsidian carbon chambers illuminated by coherent photon beams (electric cobalt to hyper-cyan).
- **Attitude:** Uncompromising, rapid, precise, and authoritative. Interfaces behave like active telemetry instrumentation panels rather than standard retail catalogs.
- **Visual Cadence:** Ultra-refined micro-borders, crystalline frosted glass layers, precision-machined metallic highlights, and electric atmospheric glows.

## Colors

The palette leverages an obsidian foundation punctuated by concentrated bursts of technical energy and brushed structural metallics:

- **Primary Electric Cobalt (`#0066FF`):** Represents kinetic drive, core action targets, primary telemetry readouts, and active system states.
- **Secondary Hyper Cyan (`#00D2FF`):** High-frequency electric highlight used for auxiliary metrics, dynamic glow trails, status indicators, and pricing accents.
- **Tertiary Brushed Platinum (`#94A3B8`):** Industrial, cold-rolled metal tones for structural dividers, tertiary text, and mechanical UI cues.
- **Neutral Deep Obsidian (`#0B0F17`):** The non-reflective core chassis backdrop, paired with stepped carbon tiers (`#161D2A` for mid-ground cards and `#1F2937` for foreground interactive panels).
- **Functional Contrast White (`#F8FAFC`):** Crisp crystalline white reserved for primary headlines, critical telemetry values, and pristine legibility across high-speed data views.

## Typography

Typography balances futuristic precision with high-density editorial readability:

- **Headlines & Telemetry (Space Grotesk):** Provides an architectural, technical edge. Display levels feature tight tracking and uppercase transforms on section labels to simulate cockpit instruments and motorsport diagnostics.
- **Body & Continuous Text (Plus Jakarta Sans):** Balances geometric structure with accessible letterforms, retaining clarity over dark backgrounds even at small sizes.
- **Monetary & Currency Display (INR ₹):** Rupee notations must pair directly with `Space Grotesk`, formatted with clear delimiter spacing (`₹ 2,45,00,000`) and tabular numeric alignment for frictionless scanning across spec sheets.

## Layout & Spacing

The structural layout utilizes a strict 12-column responsive fluid grid pinned to a maximum canvas width of 1440px to emulate high-end bespoke digital showrooms.

- **Desktop (≥ 1280px):** 12 columns with `gutter` of 1.5rem and canvas outer `margin` of 4rem. Vehicle configuration layouts split cleanly into 7-column media viewports and 5-column technical specification decks.
- **Tablet (768px – 1279px):** 8 columns with 1.25rem gutters and 2rem outer margins. Cockpit modules shift to dynamic 2-column card arrays.
- **Mobile (< 768px):** 4 columns with 1rem gutters and 1rem margins. Spec arrays convert into horizontal swipe rails with snap-points for instantaneous engine and performance metric comparison.

## Elevation & Depth

Visual hierarchy uses physical-depth layering rather than traditional drop shadows:

- **Chassis Level (Base):** Solid `#0B0F17` carbon background. Zero blur.
- **Suspension Tier (Level 1 Surfaces):** Background `#161D2A` with 75% opacity, paired with a 1px perimeter outline of `rgba(255, 255, 255, 0.08)` and `backdrop-filter: blur(16px)`.
- **Cockpit Tier (Level 2 Floating Panels & Drawers):** Background `#1F2937` at 65% opacity, reinforced with an inner top hairline `rgba(255, 255, 255, 0.15)` simulating brushed beveled glass, and an outer ambient cast of `0 20px 40px rgba(0, 0, 0, 0.6)`.
- **Photon Bloom (Active/Focus States):** Interactive focal points emit a dual-stage glow: `0 0 1px #00D2FF` topped with a soft field of `0 0 24px rgba(0, 102, 255, 0.35)`.

## Shapes

The design language favors low-radius technical curvature (`roundedness: 1`):
- Standard UI modules, cards, and input fields utilize `4px` (`0.25rem`) corners, referencing machined titanium casing and aerodynamic splitters.
- Primary badges and vehicle spec pills expand to `8px` (`0.5rem`) for subtle softness without losing mechanical rigidity.
- Fully rounded pill shapes are strictly prohibited to avoid playful or toy-like aesthetics. Every angle must evoke motorsport engineering.

## Components

### Buttons & Action Controls
- **Primary Kinetic Trigger:** Solid `#0066FF` with bold white `Space Grotesk` uppercase text. On hover, transitions to a linear gradient from `#0066FF` to `#00D2FF` paired with an electric cyan outer bloom (`0 0 20px rgba(0, 210, 255, 0.4)`).
- **Secondary Telemetry Button:** Carbon glass surface (`#161D2A` at 60% opacity) with a 1px brushed metallic border (`rgba(148, 163, 184, 0.3)`). Hover initiates a subtle white edge flash.
- **Ghost Action:** Pure transparent background with hyper-cyan text and a bottom border that expands outward from center on hover.

### Glassmorphism Spec Cards
- Crafted with frosted glass backdrops (`rgba(22, 29, 42, 0.7)` with `blur(20px)`), bound by a directional gradient border (top-left white highlight fading into bottom-right transparent carbon).
- Data points inside cars (0-100 km/h, Top Speed, Peak Power) sit on micro-grid backgrounds with neon status indicators.

### Status Badges & Glow Chips
- Compact, monospaced-style chips displaying inventory status (`IN TRANSIT`, `ALLOCATED`, `AVAILABLE`).
- Feature an active pulsating photon dot: an inner solid dot (`#00D2FF`) enclosed in a radial pulse animation.
- Subtle metallic border with semi-transparent background fill (`rgba(0, 210, 255, 0.1)`).

### Input Fields & Selectors
- Background: `#0E1420`.
- Resting border: 1px `rgba(255, 255, 255, 0.12)`.
- Active focus: Border turns `#00D2FF` with zero latency, accompanied by a precise inner shadow and micro-label translation.
- Numeric and monetary inputs display a persistent locked prefix (`₹`) formatted in muted slate (`#64748B`).

### Lists & Telemetry Tables
- Minimal row dividers built from hairline gradients (`linear-gradient(90deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0) 100%)`).
- Hovering a row casts an instantaneous horizontal electric blue laser marker along the left edge.