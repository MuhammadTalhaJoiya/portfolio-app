<!-- SEED: re-run /impeccable document once there's code to capture the actual tokens and components. -->

---
name: Portfolio
description: A software engineer's portfolio built to earn the interview — confident, technical, understated.
---

# Design System: Portfolio

## 1. Overview

**Creative North Star: "The Considered Page"**

This is a portfolio that earns trust through precision. Every decision — a line weight, a type size, a moment of whitespace — signals that the maker thinks carefully. Nothing is approximate. Nothing is borrowed from a template. The surface is quiet because the work doesn't need a herald.

The system takes its directional cues from Read.cv, Paco Coursey, and Rauno Ferm: editorial restraint, developer taste, and an almost typographic seriousness about space. The palette is tinted-neutral-first, with a single restrained accent whose rarity is the whole point. Motion does not perform — it only responds.

This system explicitly rejects: the Dribbble-shot portfolio aesthetic (gradient blob backgrounds, colorful pill badges, `#available-for-hire` banners, template-flavored grids that look identical to ten thousand others); generic Bootstrap scaffolding with no visual intention; glassmorphism and neon gradient effects that signal trend-following over craft.

**Key Characteristics:**
- Typographically driven hierarchy — size and weight do the work, not color or decoration
- Tinted neutrals as the dominant surface; one accent used with restraint (≤10% of any screen)
- Serif display headlines paired with a clean sans body — editorial authority meets technical clarity
- State-only motion: hover, focus, active transitions — no decorative animation
- Flat-by-default surfaces; depth is conveyed through type scale and spacing rhythm, not shadows

## 2. Colors

A tinted-neutral system anchored to one restrained accent. The neutrals carry a subtle warmth or coolness that signals intent without declaring it.

### Primary
- **Accent** `[to be resolved during implementation]`: The single voice on the surface. Used for primary interactive elements, active states, and one or two key moments of emphasis. Never used decoratively. Its rarity is the point.

### Neutral
- **Surface** `[to be resolved during implementation]`: The dominant background. Tinted — never pure white or pure black. A faint hue direction (warm or cool) that aligns with the accent's hue neighborhood.
- **Surface-raised** `[to be resolved during implementation]`: A subtly elevated surface for cards or inset regions. One step lighter or darker than Surface.
- **Text-primary** `[to be resolved during implementation]`: Main body and heading text. High contrast against Surface, tinted away from neutral gray.
- **Text-secondary** `[to be resolved during implementation]`: Captions, labels, metadata. Readable but recessive.
- **Border** `[to be resolved during implementation]`: Hairline rules and dividers. Subtle enough to disappear at a glance, present enough to structure.

### Named Rules
**The Restrained Accent Rule.** The accent color appears on ≤10% of any given screen. It is used for primary actions, active navigation state, and one deliberate emphasis per section — never more. Its scarcity is what gives it weight. If it's everywhere, it's nowhere.

**The No-Pure-Extremes Rule.** Never use `#000000` or `#ffffff`. Every neutral is tinted — minimum `chroma: 0.005` toward the accent's hue. Untinted grays look manufactured; tinted neutrals feel considered.

## 3. Typography

**Display Font:** Serif — editorial authority. `[font pairing to be chosen at implementation]` — candidates: Cormorant Garamond, Fraunces, Playfair Display
**Body Font:** Sans — technical clarity. `[font pairing to be chosen at implementation]` — candidates: Inter, Geist, DM Sans, Söhne

**Character:** A serif/sans pairing that carries editorial seriousness into a technical context. The serif headlines signal that this person has opinions about craft; the sans body signals precision and readability. The pairing should feel like a well-typeset personal essay, not a product landing page.

### Hierarchy
- **Display** (light/300, `clamp(2.5rem, 6vw, 4rem)`, line-height 1–1.05): Name, hero statement, section anchors where typographic scale is the feature. Sparse.
- **Headline** (regular/400 or medium/500, `clamp(1.5rem, 3vw, 2rem)`, line-height 1.1–1.2): Section headings, project titles. Sets the floor for serif usage.
- **Title** (medium/500 or semibold/600, `1rem–1.125rem`, line-height 1.3): Card headings, role labels, navigation items in active state.
- **Body** (regular/400, `0.9375rem–1rem`, line-height 1.6–1.7): All readable prose. Cap line length at 65–75ch. The workhorse.
- **Label** (medium/500, `0.75rem–0.8125rem`, letter-spacing `0.03–0.06em`, often uppercase): Tags, metadata, timestamps, skill badges. Supports but doesn't compete.

### Named Rules
**The Hierarchy-Through-Scale Rule.** Differentiate levels by font size and weight contrast — a minimum 1.25× ratio between adjacent steps. Never distinguish levels through color alone or through decorative rules/borders.

**The 65ch Rule.** No body text column exceeds 75 characters. Reading comfort is a form of respect.

## 4. Elevation

This system is flat by default. Surfaces sit at the same plane; depth is communicated through typographic scale, spacing rhythm, and tone shifts rather than shadows. A tight tonal step between Surface and Surface-raised is sufficient for card/inset differentiation.

Shadows are used in only two contexts: interactive hover states where a subtle lift communicates affordance (small, diffuse, low-opacity), and focus rings (which follow WCAG AA requirements). No decorative shadows. No ambient glow effects.

**The Flat-By-Default Rule.** Surfaces rest on the same plane. A shadow is a response to a state change, not a decoration. If it's always there, it communicates nothing.

## 5. Components

*No components yet — this is a seed DESIGN.md. Component patterns will be documented on the next `/impeccable document` run once implementation begins.*

## 6. Do's and Don'ts

### Do:
- **Do** use the serif display font exclusively for headlines and major typographic moments. Let its character do the work.
- **Do** let whitespace carry structural weight. A 40–80px section gap communicates hierarchy as clearly as a rule or a heading.
- **Do** honor `prefers-reduced-motion`. All transitions must degrade gracefully to instant state changes.
- **Do** meet WCAG 2.1 AA contrast ratios at every text size and against every background combination.
- **Do** tint every neutral toward the accent's hue neighborhood — minimum chroma 0.005. Inspect neutrals in context.
- **Do** reserve the accent for primary actions, active states, and one deliberate emphasis per section. Count its uses. If it's on more than three things per screen, reduce.

### Don't:
- **Don't** use gradient text (`background-clip: text`). It is decorative, never meaningful. Use a single solid color; add emphasis through weight or scale.
- **Don't** use side-stripe borders (a colored `border-left` or `border-right` greater than 1px as an accent on cards or callouts). Rewrite with background tints, full borders, or nothing.
- **Don't** use glassmorphism or blurred glass cards as a default treatment. If a blur is used, it must be purposeful and rare — not a visual shorthand for "modern."
- **Don't** build the hero-metric template: big number, small label, supporting stats, gradient accent. This is a SaaS cliché, not a portfolio.
- **Don't** build identical card grids: same size, icon + heading + text, repeated indefinitely. Find the right affordance for the content.
- **Don't** use generic Bootstrap- or template-style layouts. If a stranger could look at the grid and say "I've seen this before," redesign.
- **Don't** use neon gradients, purple blurs, or glow effects. These signal trend-following, not craft.
- **Don't** dump text without hierarchy. Every screen needs one clear primary element. If everything is equal, nothing is.
- **Don't** animate layout properties (width, height, top, left, margin). Only transform and opacity for motion.
- **Don't** use `#000` or `#fff` anywhere. Tint every extreme.
