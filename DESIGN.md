# Design Brief

## Direction

**Sentinel AI** — High-precision AI SaaS fake review detector with premium dark tech aesthetic, dynamic gradients, and surgical accent usage.

## Tone

Futuristic, confident, precise—modern AI tooling without visual chaos. Dark backgrounds with vibrant accent gradients reserved only for CTAs, result badges, and hero accents.

## Differentiation

Animated confidence bars with gradient fills, glowing gradient buttons with subtle shadow depth, and semantic result cards (green/yellow/red) that feel authoritative rather than playful.

## Color Palette

| Token       | OKLCH           | Role                                     |
| ----------- | --------------- | ---------------------------------------- |
| background  | 0.145 0.01 260  | Deep blue-black (#0B0F19 target)         |
| foreground  | 0.95 0.01 260   | Near-white text                          |
| card        | 0.18 0.012 260  | Elevated surface                         |
| primary     | 0.7 0.22 260    | Cyan-blue accent, CTAs, focus states     |
| accent      | 0.75 0.22 270   | Gradient primary, hero highlights        |
| destructive | 0.55 0.2 25     | Red (Fake results)                       |
| success     | 0.6 0.18 150    | Green (Real results)                     |
| warning     | 0.72 0.15 85    | Amber (Suspicious results)               |

## Typography

- Display: **Space Grotesk** — bold, geometric sans-serif for hero headings and badges, modern tech identity
- Body: **DM Sans** — clean, modern sans-serif for UI labels and body text, high readability
- Mono: **Geist Mono** — code-like precision for technical outputs
- Scale: hero `text-5xl md:text-7xl font-bold tracking-tight`, h2 `text-3xl font-bold`, label `text-sm font-semibold tracking-widest`, body `text-base`

## Elevation & Depth

Minimal shadow system: subtle elevated shadows on cards (no glows on static surfaces), glow effect only on interactive elements (buttons, hovered badges). Depth through layering, not decoration.

## Structural Zones

| Zone    | Background          | Border              | Notes                                          |
| ------- | ------------------- | ------------------- | ---------------------------------------------- |
| Header  | card (0.18 0.012)   | border-primary/20   | Elevated, navigation bar                       |
| Content | background (0.145)  | —                   | Main content area, alternating section muted   |
| Footer  | card (0.18 0.012)   | border-primary/20   | Footer links and metadata                      |
| Cards   | card (0.18 0.012)   | border-border       | Result cards, elevated with subtle shadow      |

## Spacing & Rhythm

16px base unit rhythm: section gaps 3rem, card padding 1.5rem, micro-spacing 0.5rem. Spacious density for premium feel, breathing room around high-value content (hero, result cards).

## Component Patterns

- **Buttons:** Rounded corners (8px), gradient backgrounds (primary/accent), subtle hover glow (box-shadow), `transition-smooth` on all states
- **Cards:** 8px border-radius, card background, border with primary/20 opacity, elevated shadow on dark surfaces
- **Badges:** Rounded (12px), semantic colors (success/warning/destructive), small font weight (semibold)
- **Result Display:** Color-coded left border, animated confidence bar with gradient fill, sentiment badge below

## Motion

- **Entrance:** Result cards fade-in + slide-up (0.4s ease-out), confidence bars animate width (1.2s ease-out)
- **Hover:** Button glow intensifies, opacity transitions on interactive elements (0.3s smooth)
- **Decorative:** Subtle floating accent shapes using gradient gradients (CSS animations, not jarring)

## Constraints

- Never use raw hex colors or rgb() — all colors via OKLCH token system
- Reserve gradients for CTAs and hero accents only — flat cards on dark backgrounds
- Maintain minimum 0.7 lightness difference between foreground/background for AA+ contrast
- No rainbow palettes — maximum 3-4 accent colors (cyan, blue, purple, plus semantic colors)
- All animations under 1.2s, easing functions via cubic-bezier for smoothness

## Signature Detail

Animated confidence bars that reveal gradually on result load, using gradient fills that shift from accent color to primary, creating visual storytelling around the AI's confidence in its analysis.
