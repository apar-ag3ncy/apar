# DESIGN_SYSTEM.md

> The canonical design system for Apar's premium agency website. Pair with `ANIMATION_PATTERNS.md` (motion spec) and `CODE_EXAMPLES.md` (implementation).

---

## 1. Brand posture

Apar is a **premium creative agency** — the site should read as **bold, restrained, and inevitable**. Lusion's design DNA is the lodestar: editorial typography, deep whitespace, and a single high-saturation accent doing the work of an entire palette. We choose **less surface area, more confidence**.

The mantra for every design decision:

> **One bright color, one elegant typeface, one strong motion language. Then breathe.**

---

## 2. Color palette

### 2.1 Primary tokens

| Token | Hex | RGB | Usage |
|---|---|---|---|
| `--bg-primary` | `#FFFFFF` | 255 255 255 | Default page background |
| `--fg-primary` | `#FF6B35` | 255 107 53 | Primary foreground / brand orange — headlines, accents, hover states, CTAs |
| `--ink-900` | `#0A0A0B` | 10 10 11 | Body copy, primary text on white |
| `--ink-700` | `#2A2A2D` | 42 42 45 | Secondary text |
| `--ink-500` | `#6B6B70` | 107 107 112 | Tertiary text, captions, tags |
| `--ink-300` | `#C8C8CC` | 200 200 204 | Hairline dividers, disabled |
| `--ink-100` | `#F2F2F3` | 242 242 243 | Surfaces, subtle panel backgrounds |

### 2.2 Orange family (derived)

The brand orange is the *only* hue we modulate. Everything else is grayscale.

| Token | Hex | Usage |
|---|---|---|
| `--orange-50`  | `#FFF1EB` | Tint background (rare), focus-ring halo |
| `--orange-200` | `#FFB99B` | Hover surface tint |
| `--orange-400` | `#FF8A5C` | Hover text |
| `--orange-500` | `#FF6B35` | **Brand primary** |
| `--orange-600` | `#E5572A` | Active / pressed |
| `--orange-800` | `#8C2F12` | Deep accent, type on tint backgrounds |

### 2.3 Functional

| Token | Hex | Usage |
|---|---|---|
| `--success` | `#1F9D55` | Form success only |
| `--error`   | `#C8362A` | Form error only |
| `--focus-ring` | `rgba(255,107,53,0.35)` | 3px outer-glow on focus |

### 2.4 Usage rules

- **80/15/5 rule.** ~80% white surfaces, ~15% black ink (text/lines), ~5% orange.
- **Orange is reserved.** Never use orange for body copy. Use it for: headlines (sparingly), accent words within headlines, hover states, CTAs, brand marks, key data points, and the page-transition overlay.
- **No gradients on type.** Flat orange or flat black. Gradients are reserved for WebGL.
- **Dark mode.** Out of scope for v1. If added later: invert to `#0A0A0B` background, retain orange, lift `--ink-*` tokens with adjusted contrast.

### 2.5 Accessibility

- `#FF6B35` on white: contrast **3.27:1** — fails WCAG AA for body text. **Only use for large type (≥18pt regular / ≥14pt bold)** or non-text indicators. For interactive controls, pair orange with `--ink-900` text and orange iconography/underline.
- All body copy uses `--ink-900` on white (contrast ~19:1).
- Focus rings: always visible, 3px orange halo plus 1px inner ring.

```css
:root {
  --bg-primary: #FFFFFF;
  --fg-primary: #FF6B35;
  --ink-900: #0A0A0B;
  --ink-700: #2A2A2D;
  --ink-500: #6B6B70;
  --ink-300: #C8C8CC;
  --ink-100: #F2F2F3;
  --orange-50:  #FFF1EB;
  --orange-200: #FFB99B;
  --orange-400: #FF8A5C;
  --orange-500: #FF6B35;
  --orange-600: #E5572A;
  --orange-800: #8C2F12;
  --focus-ring: rgba(255, 107, 53, 0.35);
}
```

---

## 3. Typography

### 3.1 Type families

| Role | Family | Fallback stack | Weights loaded |
|---|---|---|---|
| **Display** | `Migra` *or* `Editorial New` (serif option) — alternative `Söhne Breit` (geometric sans option) | `Georgia, "Times New Roman", serif` (serif) / `system-ui, sans-serif` (sans) | 400, 700 |
| **Body** | `Inter` | `system-ui, -apple-system, "Segoe UI", sans-serif` | 400, 500, 600 |
| **Mono** | `JetBrains Mono` | `ui-monospace, "SF Mono", Menlo, monospace` | 400, 500 |

> **Decision pending.** Pick **one** display family (serif vs. sans). For a Lusion-adjacent look, prefer the **geometric sans display** (Söhne Breit / Neue Haas Grotesk Display). For a sharper editorial feel, use a contemporary serif (Migra / Editorial New). Body stays Inter regardless.

### 3.2 Type scale

A modular scale tuned for editorial hierarchy. Base 16px; ratio **1.333** (perfect fourth) on mobile, **1.5** (perfect fifth) on desktop ≥1024px.

| Token | Mobile | Desktop | Line-height | Letter-spacing | Use |
|---|---|---|---|---|---|
| `--font-2xs` | 11px | 12px | 1.4 | 0.06em | Eyebrow labels, tags (UPPERCASE) |
| `--font-xs`  | 13px | 14px | 1.5 | 0.01em | Captions, metadata |
| `--font-sm`  | 15px | 16px | 1.6 | 0 | Small body |
| `--font-base`| 17px | 18px | 1.55 | 0 | Body |
| `--font-lg`  | 20px | 22px | 1.4 | 0 | Lead body, intro paragraph |
| `--font-xl`  | 26px | 32px | 1.25 | -0.005em | h3 |
| `--font-2xl` | 36px | 48px | 1.1 | -0.01em | h2 |
| `--font-3xl` | 52px | 80px | 1.02 | -0.02em | h1 / section opener |
| `--font-4xl` | 72px | 128px | 0.98 | -0.025em | Hero display |
| `--font-5xl` | 96px | 200px | 0.94 | -0.03em | Showcase / single-word hero |

### 3.3 Typographic rules

- **Display type is tight.** Negative letter-spacing scales with size (`-0.025em` at 128px). Never positive on display.
- **Body is open.** Inter 17–18px / 1.55 line-height / ~65ch max line length.
- **Hierarchy via weight + size, not color.** Use color shifts only to introduce orange accents, not to differentiate headings.
- **No italics on display.** Use weight (400 vs 700) for emphasis. Italics permitted in body for titles of works.
- **Numerals.** Tabular numerals for stats and counters (`font-feature-settings: "tnum"`).
- **All-caps is reserved.** Eyebrow labels and tags only, always with letter-spacing 0.06em.

### 3.4 Hero text recipes

```css
/* Hero (h1) */
.hero {
  font-family: var(--font-display);
  font-size: clamp(3.25rem, 9vw, 8rem);
  line-height: 0.98;
  letter-spacing: -0.025em;
  font-weight: 400;
  color: var(--ink-900);
}
.hero .accent { color: var(--orange-500); }

/* Section opener (h2) */
.section-h {
  font-family: var(--font-display);
  font-size: clamp(2.25rem, 5vw, 3rem);
  line-height: 1.1;
  letter-spacing: -0.01em;
  font-weight: 400;
}

/* Eyebrow */
.eyebrow {
  font-family: var(--font-body);
  font-size: 12px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ink-500);
}

/* Body */
.prose {
  font-family: var(--font-body);
  font-size: 18px;
  line-height: 1.55;
  color: var(--ink-900);
  max-width: 65ch;
}
```

---

## 4. Spacing and grid

### 4.1 Spacing scale

Power-of-1.5 scale, rooted in 4px. Use tokens; never magic numbers.

| Token | Value | Use |
|---|---|---|
| `--space-1`  | 4px  | Icon padding, fine tweaks |
| `--space-2`  | 8px  | Tag/chip padding |
| `--space-3`  | 12px | Compact gaps |
| `--space-4`  | 16px | Small gaps |
| `--space-5`  | 24px | Default gap |
| `--space-6`  | 32px | Group separation |
| `--space-7`  | 48px | Section padding (mobile) |
| `--space-8`  | 64px | Mid section padding |
| `--space-9`  | 96px | Section padding (desktop) |
| `--space-10` | 128px | Large vertical rhythm |
| `--space-11` | 192px | Hero / section openers |
| `--space-12` | 256px | Maximum breathing |

### 4.2 Grid

12-column responsive grid with **24px gutters mobile / 32px desktop**. Max content width **1440px**; bleed elements (hero images, marquees, project covers) break to full bleed.

| Breakpoint | Min width | Columns | Margin | Gutter |
|---|---|---|---|---|
| `xs` | 0 | 4 | 20px | 16px |
| `sm` | 640px | 6 | 32px | 20px |
| `md` | 900px | 8 | 48px | 24px |
| `lg` | 1200px | 12 | 64px | 32px |
| `xl` | 1600px | 12 | 96px | 32px |

```css
.container {
  width: min(100% - 2 * var(--gutter), 1440px);
  margin-inline: auto;
  --gutter: 1.25rem;
}
@media (min-width: 900px)  { .container { --gutter: 3rem; } }
@media (min-width: 1200px) { .container { --gutter: 4rem; } }
```

### 4.3 Vertical rhythm

- **Between sections:** `--space-11` (192px) on desktop, `--space-7` (48px) on mobile.
- **Between section blocks (e.g., headline → body → CTA):** `--space-6` to `--space-7`.
- **Headlines breathe.** No element within 1.2em of a hero/section heading.

---

## 5. Shadows and depth

### 5.1 Shadow rules

Lusion-adjacent design lives **without traditional drop shadows**. Depth comes from motion, parallax, scale, and overlap — *not* `box-shadow`. We use shadows sparingly and only for:

1. Focus states on interactive controls (orange halo).
2. Modal/dialog elevation (rare).
3. Sticky navigation when scrolled (a near-invisible 1px line, not a blur).

### 5.2 Token set

| Token | Value | Use |
|---|---|---|
| `--shadow-focus` | `0 0 0 3px var(--focus-ring)` | Focus ring |
| `--shadow-nav`   | `0 1px 0 0 var(--ink-300)` | Scrolled nav baseline |
| `--shadow-lift`  | `0 18px 60px -20px rgba(10,10,11,0.18)` | Modal / dialog only |
| `--shadow-card`  | none — use scale + outline on hover instead | — |

### 5.3 Depth alternatives (preferred)

- **Parallax.** Foreground translates slightly faster than background on scroll.
- **Scale.** Hover lifts card to `scale(1.06)`; no shadow needed.
- **Mask + offset.** A black hairline 8px offset behind a white card creates depth without blur.
- **WebGL bloom.** For tubes and glowing accents, use bloom in post-processing rather than CSS effects.

---

## 6. Components

### 6.1 Button

```html
<button class="btn btn-primary">Start a project</button>
```

```css
.btn {
  display: inline-flex; align-items: center; gap: var(--space-3);
  padding: var(--space-4) var(--space-6);
  font-family: var(--font-body);
  font-size: var(--font-sm);
  font-weight: 500;
  letter-spacing: 0.02em;
  border-radius: 999px;
  cursor: pointer;
  transition: transform 0.3s var(--ease-out), background 0.3s var(--ease-out);
}
.btn-primary {
  background: var(--ink-900);
  color: var(--bg-primary);
  border: 0;
}
.btn-primary:hover { background: var(--orange-500); }
.btn-ghost {
  background: transparent;
  color: var(--ink-900);
  border: 1px solid var(--ink-300);
}
.btn-ghost:hover { border-color: var(--orange-500); color: var(--orange-500); }
.btn:focus-visible { outline: none; box-shadow: var(--shadow-focus); }
```

### 6.2 Link

```css
.link {
  color: var(--ink-900);
  text-decoration: none;
  border-bottom: 1px solid currentColor;
  padding-bottom: 2px;
  transition: color 0.3s var(--ease-out);
}
.link:hover { color: var(--orange-500); }
```

### 6.3 Tag / chip

```css
.tag {
  display: inline-block;
  font-size: var(--font-2xs);
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ink-500);
  padding: var(--space-1) var(--space-3);
  border: 1px solid var(--ink-300);
  border-radius: 999px;
}
```

### 6.4 Card

```css
.card {
  display: grid;
  gap: var(--space-4);
}
.card-image {
  aspect-ratio: 4 / 5;
  overflow: hidden;
  border-radius: 4px;
  background: var(--ink-100);
}
.card-title {
  font-family: var(--font-display);
  font-size: var(--font-xl);
  line-height: 1.15;
}
```

### 6.5 Navigation

- Sticky, full-width, 80px tall (desktop) / 64px (mobile).
- Initially transparent over hero; **adds a 1px hairline border-bottom** + opaque white background after 60px of scroll.
- Logo left, menu right (collapses to a `Menu / Close` toggle at md and below).
- Hover on nav items: text slides up; orange underline draws left-to-right.

### 6.6 Footer

- Three-column on desktop, stacked on mobile.
- Black background OR white — pick one; never gray.
- If black: orange is reserved for the email/CTA only; everything else is white.
- Footer "peel" reveal (see ANIMATION_PATTERNS.md #18).

---

## 7. Animation library specification

A single source of truth for motion. Implementation in `CODE_EXAMPLES.md`.

### 7.1 Timing tokens

```css
:root {
  --dur-xs:   180ms;  /* micro: hover state on small targets */
  --dur-sm:   260ms;  /* button hover, cursor scale */
  --dur-md:   400ms;  /* card tag slide */
  --dur-lg:   700ms;  /* image zoom */
  --dur-xl:   900ms;  /* section reveal, masked text */
  --dur-2xl: 1100ms;  /* clip-path reveal */
  --dur-3xl: 1400ms;  /* line draw, slow reveal */
  --dur-hero:1200ms;  /* hero entrance */
}
```

### 7.2 Easing tokens

```css
:root {
  --ease-out:    cubic-bezier(0.16, 1, 0.3, 1);    /* expo.out — default */
  --ease-inOut:  cubic-bezier(0.87, 0, 0.13, 1);   /* expo.inOut — clip reveals */
  --ease-smooth: cubic-bezier(0.25, 0.1, 0.25, 1); /* power2.out — hover */
  --ease-snap:   cubic-bezier(0.76, 0, 0.24, 1);   /* power4.inOut — lines */
  --ease-back:   cubic-bezier(0.34, 1.56, 0.64, 1);/* slight overshoot */
}
```

### 7.3 Stagger tokens

| Token | Value | Use |
|---|---|---|
| `--stagger-tight` | 0.04s | Per-character text reveals |
| `--stagger-default` | 0.06s | Per-word, per-line text |
| `--stagger-loose` | 0.08s | Grid item entrances |
| `--stagger-section` | 0.12s | Sequential block reveals |

### 7.4 Motion principles

1. **In: expo.out.** Things arriving feel inevitable. Use `--ease-out` for 90% of entrances.
2. **Out: expo.inOut.** Things leaving accelerate then settle. Used for transitions and clip-path exits.
3. **Hover: 260ms or less.** Anything slower feels sluggish. Keep release symmetric with engage.
4. **Scrub: linear.** Scroll-bound animations should be 1:1 with scroll position. No ease curves on scrubbed timelines.
5. **One animation per element per moment.** Don't stack scale + rotate + opacity + position all at once. Combine **2 properties max** for clarity (typically `transform` + `opacity`).
6. **Always test at 50% playback speed.** If it looks bad slow, it's bad fast.

### 7.5 Animation hierarchy

| Layer | Frequency | Examples |
|---|---|---|
| **Signature** | 1–2 per page | Curly tubes, page transition, hero reveal |
| **Structural** | 1 per section | Section headline reveal, divider draw |
| **Component** | Per element | Card hover, button hover, link underline |
| **Ambient** | Continuous | Cursor, scroll cue pulse, marquee |

Every page should use one and only one **signature** animation as a focal point.

---

## 8. Text placement best practices

This is the highest-leverage section. Lusion's polish comes from where text *sits*, not what it says.

### 8.1 Anchoring rules

- **Hero headline.** Always **bottom-left** of the viewport, never centered. Leaves space for the supporting body and the scroll cue to live in their own quadrants.
- **Section openers.** Eyebrow label aligned to the **left grid edge**, headline below. Body copy sits on a **secondary column** (cols 7–12 on a 12-col grid).
- **Captions and credits.** Tucked beneath images, **left-aligned to the image**, in `--ink-500`.
- **Pull quotes.** Break onto their own row, **drop one column** (start at col 2), oversized type (`--font-3xl`+), single accent word in orange.

### 8.2 Asymmetric balance

Lusion-style layouts are **never symmetrical**. Strategy:

- Title left → body right.
- Big image left, sparse text right (or vice versa, alternating per section).
- Number stat oversized (200px+) anchored to one corner; supporting copy small and offset.

### 8.3 Whitespace as a design element

- **One-thought-per-screen.** Each scroll viewport contains one primary idea. Resist filling.
- **Top/bottom breathing.** Sections begin with **at least 192px** of empty space above the headline on desktop.
- **Horizontal breathing.** Hero text never spans more than **8 of 12 columns** at desktop.
- **Empty corners.** Designate two of four corners empty in every section. They serve as visual rest stops.

### 8.4 Pairing text with media

| Pattern | Use |
|---|---|
| **Caption on top-left of image, image bleeds right** | Editorial-feel project intro |
| **Number anchored to image corner, breaking the bound** | Stats sections — number overlaps image edge |
| **Title sits *inside* image whitespace** | When project image has a clear neutral area |
| **Title beside image, vertically centered, on opposite column** | Project cards on featured grid |
| **Marquee text strip between sections** | Section divider with attitude |

### 8.5 Don'ts

- ❌ Don't center hero copy.
- ❌ Don't justify text — left-align everything; ragged right is the look.
- ❌ Don't stack more than 3 distinct text sizes within a single viewport.
- ❌ Don't put body copy across the full viewport width — cap at 65ch.
- ❌ Don't use drop shadows on type.
- ❌ Don't break a line of a multi-line headline mid-word.

---

## 9. Iconography & line work

- **1.5px stroke** consistently across all icons. No filled icons except brand mark.
- **Rounded line caps and joins** for warmth.
- **Currentcolor** so icons inherit text color (orange or ink-900).
- **Custom line illustrations** sit on a single hairline language: 1px or 2px lines, generous spacing, never decorative.
- Line dividers are 1px `--ink-300` (subtle) or 1px `--ink-900` (assertive); never use both.

---

## 10. Imagery

- **Format.** AVIF first, WebP fallback, JPEG last-resort.
- **Treatment.** No filters by default. **No drop shadows.** Cropping is editorial: faces never centered, generous negative space.
- **Aspect ratios.**
  - Hero: 16:9 or 21:9 wide cinematic
  - Project covers: 4:5 portrait
  - Inline: 3:2 landscape
- **Color.** Imagery should not compete with brand orange. Prefer images with muted/neutral palettes; orange in imagery is a foul unless intentional.
- **Lazy-load** everything below the fold. Hero image gets `priority` / `eager`.

---

## 11. Accessibility checklist

- All interactive elements have **visible focus rings** (orange halo).
- **Tab order** follows visual order; no `tabindex > 0`.
- All **animations respect `prefers-reduced-motion`** (see `ANIMATION_PATTERNS.md` §19).
- **Color** is never the sole indicator of state — always pair with text or icon.
- Text uses **`--ink-900` on white** for body (passes WCAG AAA).
- Orange text only at **≥18pt** or paired with non-text affordance.
- All images have **meaningful alt text** or `alt=""` for decorative.
- Custom cursor **does not** replace native cursor on coarse-pointer devices.
- Keyboard users get the **same content** as pointer users; magnetic CTAs work via click + Enter.

---

## 12. Performance budget

| Metric | Budget |
|---|---|
| **LCP** | ≤ 2.5s on 4G |
| **CLS** | ≤ 0.05 |
| **INP** | ≤ 200ms |
| **JS shipped (initial)** | ≤ 200KB gzipped |
| **Total page weight (initial route)** | ≤ 1.5MB |
| **Hero LCP image** | ≤ 250KB AVIF |
| **WebGL idle frame time** | ≤ 4ms |
| **Lighthouse Performance** | ≥ 90 desktop, ≥ 80 mobile |

Achieved primarily via:
- WebGL components lazy-mounted via IntersectionObserver
- Single rAF loop shared across Lenis, GSAP, cursor, WebGL
- Tree-shaken `framer-motion` (use `m` not `motion` plus `LazyMotion`)
- DPR cap at 1.5; segment-count reduction on mobile

---

## 13. File / token deliverables

```
/styles
  ├── tokens.css         (all CSS variables in §2, §3, §4, §7)
  ├── reset.css          (modern reset + box-sizing)
  ├── typography.css     (font-faces, type recipes from §3)
  ├── components.css     (buttons, links, tags, cards, nav)
  └── globals.css        (motion-config, focus-visible, prefers-reduced-motion)

/components/motion
  ├── Cursor.tsx
  ├── PageTransition.tsx
  ├── SmoothScroll.tsx
  ├── MotionRoot.tsx
  ├── SectionHeadline.tsx
  ├── Marquee.tsx
  ├── HorizontalPin.tsx
  └── Scramble.tsx

/components/three
  ├── CurlTubes.tsx
  ├── DistortImage.tsx
  └── Scene.tsx           (lazy-mounted Canvas wrapper)
```

---

## 14. Open decisions

These need a call before implementation begins:

1. **Display typeface.** Geometric sans (Söhne Breit) vs. contemporary serif (Migra/Editorial New).
2. **Smooth-scroll library.** Lenis (default recommendation) vs. native CSS scroll-snap for select sections.
3. **WebGL on every page** or only on hero + select project pages? Budget-driven.
4. **Page-transition style.** Overlay wipe (specified §9 of patterns) vs. clip-path mask-up. They're close cousins; pick one.
5. **Footer.** White-on-black or black-on-white? Affects how orange is reused.
6. **Cursor.** Single dot (specified) vs. dot + ring duo (more "techy", less elegant).

---

## Sources

- [Lusion homepage](https://lusion.co) — primary observation source
- [Lusion projects index](https://lusion.co/projects) — 17 projects, tag taxonomy, card structure
- [Curly Tubes from the Lusion Website with Three.js — Codrops](https://tympanus.net/codrops/2021/05/17/curly-tubes-from-the-lusion-website-with-three-js/)
- [Cinematic 3D Scroll Experiences with GSAP — Codrops](https://tympanus.net/codrops/2025/11/19/how-to-build-cinematic-3d-scroll-experiences-with-gsap/)
- [Scroll-Revealed WebGL Gallery — Codrops](https://tympanus.net/codrops/2026/02/02/building-a-scroll-revealed-webgl-gallery-with-gsap-three-js-astro-and-barba-js/)
- [GSAP ScrollTrigger docs](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)
- [Creating Immersive Web Experiences with GSAP, WebGL — Gridonic](https://gridonic.ch/en/blog/creating-immersive-web-experiences-with-gsap-webgl-and-three-js)
