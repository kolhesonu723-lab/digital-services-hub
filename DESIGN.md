# Design Brief

## Direction

Premium Modern Tech — Professional digital services agency website with confident, trustworthy aesthetic and contemporary visual richness.

## Tone

Modern editorial with premium tech confidence — clean grids and generous whitespace balanced with elevated surface treatments and warm accent accents that convey energy and approachability.

## Differentiation

Subtle gradient accent lines on service cards create visual rhythm while maintaining professional restraint; strong typographic hierarchy through Space Grotesk + General Sans pairing elevates the experience.

## Color Palette

| Token      | OKLCH        | Role                                |
| ---------- | ------------ | ----------------------------------- |
| background | 0.98 0.008 230 | Light cool off-white base           |
| foreground | 0.18 0.015 230 | Deep text on light, high contrast   |
| card       | 1.0 0.004 230  | Elevated content surfaces           |
| primary    | 0.48 0.15 235  | Teal accent, confident & tech-forward |
| accent     | 0.65 0.18 65   | Warm amber, energy & approachability |
| muted      | 0.92 0.02 230  | Section dividers & backgrounds      |
| destructive | 0.55 0.22 25  | Error & warning states              |

## Typography

- Display: Space Grotesk — contemporary geometric sans, hero headlines, section titles
- Body: General Sans — refined, highly readable, trusted by premium digital products
- Scale: Hero `text-6xl md:text-7xl font-bold tracking-tight`, Section H2 `text-4xl md:text-5xl font-bold`, Label `text-sm font-semibold tracking-widest uppercase`, Body `text-base`

## Elevation & Depth

Surface hierarchy via subtle shadows: elevated cards (0 4px 12px) for service cards & CTA, soft card shadows (0 1px 3px) for form inputs, no shadow on flat backgrounds.

## Structural Zones

| Zone    | Background       | Border                        | Notes                           |
| ------- | ---------------- | ----------------------------- | ------------------------------- |
| Header  | bg-background    | border-b border-border/40     | Subtle bottom border for anchor |
| Hero    | bg-background    | —                             | Full-width, generous padding    |
| Services | Alternating bg-card / bg-muted/20 | —           | 5-card grid, elevated shadows   |
| Contact | bg-muted/10      | border-t border-border/30     | Form section, subtle background |
| Footer  | bg-muted/15      | border-t border-border/40     | Warm undertone, right-aligned   |

## Spacing & Rhythm

8px base unit: sections separated by 4–6rem gaps; card padding 1.5rem; form input padding 0.75rem; micro-spacing 0.5rem for label-to-field gaps. Editorial spaciousness prioritized.

## Component Patterns

- Buttons: Teal primary (0.48 0.15 235) with white text, rounded-md, elevated shadow on hover; Secondary buttons use muted background
- Cards: bg-card with surface-card shadow, rounded-md, padding-6, hover:shadow-elevated transition-smooth
- Form inputs: bg-background border-border/60 rounded-sm, focus:ring-2 ring-primary, placeholder-muted-foreground/60
- Labels: text-sm font-semibold tracking-widest uppercase text-foreground/80

## Motion

- Entrance: Service cards fade-in + slide-up on page load, staggered timing (100ms intervals)
- Hover: Button & card shadow transitions via transition-smooth, subtle scale lift on CTAs
- Decorative: Gradient accent accent lines on service cards (CSS gradient-accent utility)

## Constraints

- No dark mode (light primary, professional context)
- Maintain 4.5:1 text contrast minimum
- Space Grotesk display font used ONLY for headings; General Sans for body & UI
- Service card borders accent via gradient, not solid colors

## Signature Detail

Gradient accent lines (teal→amber) on service card top borders create a subtle visual rhythm connecting all cards while maintaining editorial clarity and premium refinement.

