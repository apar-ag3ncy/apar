# Apar Design Research — Combined Output

> Generated from `run-research.txt` on 2026-05-15. This file is the combined index requested by the `--output design-system-output.md` flag and consolidates the three deliverables specified by the prompt.

---

## Deliverables

This research produced three companion documents in the same directory:

| File | Purpose | Use when |
|---|---|---|
| [`ANIMATION_PATTERNS.md`](./ANIMATION_PATTERNS.md) | Catalogs every animation pattern by type, trigger, duration, easing, and visual description | Planning *what* will animate and *how it should feel* |
| [`CODE_EXAMPLES.md`](./CODE_EXAMPLES.md) | Production-ready snippets in Framer Motion, Three.js, and CSS for each pattern, plus a global performance checklist | Implementing the patterns above |
| [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md) | Color, typography, spacing, grid, shadows, animation tokens, and text-placement rules | Source of truth for visual decisions across all components |

Each document is self-contained. This combined index reproduces the high-leverage sections inline so you can read end-to-end without jumping files, and links to the source documents for full detail.

---

## Source pages researched

Lusion's site is heavily JS-driven, so static HTML scraping yielded limited content. To compensate, the research combines direct fetches with well-documented community references on Lusion's known technical stack.

- [`lusion.co`](https://lusion.co) — homepage; navigation, hero structure, layout, scroll cues, color palette signal
- [`lusion.co/projects`](https://lusion.co/projects) — 17 projects, tag taxonomy ("web • design • development • 3d • animation"), card layout
- [`lusion.co/projects/lusion-labs`](https://lusion.co/projects/lusion-labs) — case-study page
- [Curly Tubes from the Lusion Website with Three.js — Codrops](https://tympanus.net/codrops/2021/05/17/curly-tubes-from-the-lusion-website-with-three-js/) — signature line/tube technique breakdown
- Codrops articles on GSAP + Three.js scroll experiences ([1](https://tympanus.net/codrops/2025/11/19/how-to-build-cinematic-3d-scroll-experiences-with-gsap/), [2](https://tympanus.net/codrops/2026/02/02/building-a-scroll-revealed-webgl-gallery-with-gsap-three-js-astro-and-barba-js/))
- [GSAP ScrollTrigger documentation](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)

---

## Executive summary

Lusion's polish reduces to **four moves**, and any reproduction of that quality requires nailing all four:

1. **A signature WebGL element per page** (curly noise tubes with light scattering). One focal piece of motion — not many.
2. **Editorial typography with masked line reveals** — display type that arrives from below an overflow mask, expo.out easing, ~0.9–1.2s.
3. **Scroll-bound motion** via GSAP ScrollTrigger + Lenis smooth scroll, with selective use of pinned horizontal scroll for case-study sections.
4. **One bright accent against generous white** — `#FF6B35` orange used sparingly (≤5% of surface area). Everything else is white and ink-900.

The animation hierarchy is deliberate: **signature** (1–2 per page) → **structural** (per section) → **component** (per element) → **ambient** (continuous). Get this hierarchy wrong and the site reads as either over-animated or static.

---

## Color palette (canonical)

The full table lives in [`DESIGN_SYSTEM.md` §2](./DESIGN_SYSTEM.md). Quick reference:

```css
:root {
  --bg-primary: #FFFFFF;   /* white, default surface */
  --fg-primary: #FF6B35;   /* brand orange, foreground accent */
  --ink-900:    #0A0A0B;   /* body text on white */
  --ink-700:    #2A2A2D;   /* secondary text */
  --ink-500:    #6B6B70;   /* tertiary, captions, tags */
  --ink-300:    #C8C8CC;   /* hairline dividers */
  --ink-100:    #F2F2F3;   /* surface tints */

  /* Orange family — only hue we modulate */
  --orange-50:  #FFF1EB;
  --orange-200: #FFB99B;
  --orange-400: #FF8A5C;
  --orange-500: #FF6B35;   /* primary */
  --orange-600: #E5572A;
  --orange-800: #8C2F12;
}
```

**Usage rule (80/15/5).** ~80% white surface, ~15% ink text/lines, ~5% orange. Orange never used for body copy — only headlines (sparingly), CTAs, accent words, and the page-transition overlay.

**Accessibility note.** `#FF6B35` on white is 3.27:1 contrast — only usable at large type sizes (≥18pt). For body copy and small text, use `--ink-900`.

---

## Typography (canonical)

Full type scale in [`DESIGN_SYSTEM.md` §3](./DESIGN_SYSTEM.md). Quick reference:

- **Display family:** Geometric sans (Söhne Breit / Neue Haas Grotesk Display) — *or* — contemporary serif (Migra / Editorial New). **Open decision.**
- **Body:** Inter, 17–18px, 1.55 line-height, max 65ch.
- **Display type is tight:** negative letter-spacing scaling with size (`-0.025em` at 128px).
- **Hero size:** `clamp(3.25rem, 9vw, 8rem)`, line-height 0.98.
- **Hero anchored bottom-left**, never centered.
- **Hierarchy via weight + size**, not color. Color shifts are reserved for orange accents within headlines.

---

## Animation library (canonical)

Full pattern catalog in [`ANIMATION_PATTERNS.md`](./ANIMATION_PATTERNS.md). Master timing table:

| Pattern | Trigger | Duration | Easing |
|---|---|---|---|
| Hero text reveal | Mount + fonts ready | 1.2s | `expo.out` |
| Scroll cue pulse | Mount | 1.8s loop | `sine.inOut` |
| Curly tubes (signature) | rAF | ∞ | curl noise |
| Section headline | Scroll 75% | 0.9s | `power3.out` |
| Card hover (image zoom) | pointerenter | 0.7s | `power2.out` |
| Card scroll-in (stagger) | Scroll 85% | 1.0s | `power3.out` |
| Image clip reveal | Scroll 90% | 1.1s | `expo.inOut` |
| Pinned horizontal scroll | Pin top | scrub | linear scrub |
| Page transition (overlay wipe) | Route change | 1.8s total | `expo.inOut` |
| Custom cursor (lerp follow) | rAF | continuous | lerp 0.18 |
| Magnetic CTA | Pointer ≤80px | 0.6s release | `elastic.out` |
| Marquee strip | Mount | 24s loop | linear |
| Text scramble | Scroll / mount | 1.2s | custom |
| Line divider draw | Scroll 80% | 1.4s | `power4.inOut` |
| Number counter | Scroll 80% | 1.6s | `power2.out` |
| Hover image distortion | pointerenter | 0.5s / 0.7s | `power3.out` |
| Velocity skew | Lenis velocity | per-frame | lerp 0.1 |
| Footer peel | Scrub last 1vh | scrub | linear scrub |

### Timing and easing tokens

```css
:root {
  --dur-sm: 260ms;   --dur-md: 400ms;   --dur-lg: 700ms;
  --dur-xl: 900ms;   --dur-2xl: 1100ms; --dur-3xl: 1400ms;
  --ease-out:    cubic-bezier(0.16, 1, 0.3, 1);    /* expo.out — default */
  --ease-inOut:  cubic-bezier(0.87, 0, 0.13, 1);   /* expo.inOut */
  --ease-smooth: cubic-bezier(0.25, 0.1, 0.25, 1); /* power2 */
  --ease-snap:   cubic-bezier(0.76, 0, 0.24, 1);   /* power4.inOut */
  --ease-back:   cubic-bezier(0.34, 1.56, 0.64, 1);/* slight overshoot */
}
```

### Motion principles (from `DESIGN_SYSTEM.md` §7.4)

1. **In:** `expo.out`. Things arriving feel inevitable.
2. **Out:** `expo.inOut`. Things leaving accelerate then settle.
3. **Hover:** ≤260ms. Anything slower feels sluggish.
4. **Scrub:** linear. Scroll-bound motion is 1:1 with scroll position.
5. **One animation per element per moment.** Combine 2 transform properties max.
6. **Test at 50% playback.** If it looks bad slow, it's bad fast.

---

## Text placement (the highest-leverage section)

Lusion's polish lives in *where text sits*, not what it says. Full rules in [`DESIGN_SYSTEM.md` §8](./DESIGN_SYSTEM.md).

### Anchoring rules

- **Hero headline:** bottom-left of viewport, never centered.
- **Section openers:** eyebrow left grid edge, headline below, body on a secondary column (cols 7–12).
- **Captions:** left-aligned to image, in `--ink-500`.
- **Pull quotes:** drop one column, oversized type, single accent word in orange.

### Asymmetric balance

Lusion-style layouts are **never symmetrical**:

- Title left → body right
- Big image left, sparse text right (alternating per section)
- Oversized number stats anchored to one corner; supporting copy small and offset

### Whitespace as a design element

- **One thought per screen** — each viewport contains one primary idea
- **Top/bottom breathing:** at least 192px above section headlines on desktop
- **Horizontal breathing:** hero text never spans more than 8 of 12 columns
- **Empty corners:** designate two of four corners empty in every section

### Don'ts

- ❌ Centered hero copy
- ❌ Justified text (left-align everything, ragged right is the look)
- ❌ More than 3 distinct text sizes within a single viewport
- ❌ Body copy across full viewport width — cap at 65ch
- ❌ Drop shadows on type
- ❌ Breaking a multi-line headline mid-word

---

## Open decisions (need a call before build)

1. **Display typeface:** Geometric sans (Söhne Breit) vs. contemporary serif (Migra / Editorial New).
2. **Smooth-scroll library:** Lenis (default) vs. native CSS scroll-snap for select sections.
3. **WebGL coverage:** every page vs. hero + select project pages only.
4. **Page-transition style:** overlay wipe vs. clip-path mask-up.
5. **Footer treatment:** white-on-black vs. black-on-white.
6. **Cursor style:** single dot vs. dot-plus-ring duo.

---

## Where to go next

- For *what should animate*, read **[ANIMATION_PATTERNS.md](./ANIMATION_PATTERNS.md)**.
- For *how to build it*, read **[CODE_EXAMPLES.md](./CODE_EXAMPLES.md)**.
- For *every visual decision*, read **[DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md)**.

Next milestone: resolve the six open decisions above, then begin scaffolding the Next.js project with the token files specified in `DESIGN_SYSTEM.md` §13.
