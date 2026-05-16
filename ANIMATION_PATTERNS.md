# ANIMATION_PATTERNS.md

> Animation pattern reference for Apar's premium agency website, distilled from research of [lusion.co](https://lusion.co), its `/projects` index, and adjacent technical references on Lusion's known WebGL/scroll stack.

This document catalogs every animation pattern by **type**, **trigger**, **duration**, **easing**, and **visual description**. Use it as the source of truth when implementing the corresponding code in `CODE_EXAMPLES.md` and the system specification in `DESIGN_SYSTEM.md`.

---

## Legend

| Field | Meaning |
|---|---|
| **Type** | Category: entrance, scroll-bound, scroll-trigger, hover, persistent, transition, micro |
| **Trigger** | What initiates the animation (DOM event, scroll position, route change, time) |
| **Duration** | Total play time. For scroll-bound, "scrub-bound" means tied 1:1 to scroll position |
| **Easing** | GSAP / cubic-bezier curve. `power3.out` is GSAP shorthand for `cubic-bezier(0.16, 1, 0.3, 1)` |
| **Stagger** | Delay between sibling elements when applicable |

---

## 1. Hero entrance — masked text reveal

| Field | Value |
|---|---|
| Type | Entrance |
| Trigger | Page load, after fonts ready (`document.fonts.ready`) |
| Duration | 1.2s total (0.9s per line + 0.06s stagger) |
| Easing | `expo.out` — `cubic-bezier(0.16, 1, 0.3, 1)` |
| Stagger | 0.06s between split lines |

**Visual.** Headline split into lines via SplitType. Each line sits inside a `overflow:hidden` mask. Lines translate from `translateY(110%)` to `translateY(0)` with a slight skew (`skewY(4deg) → 0`). The supporting body copy fades in after the headline finishes (delay 0.6s, 0.5s fade).

**Notes.** Always wait for `document.fonts.ready` to avoid FOUT shift mid-animation. Add `will-change: transform` only during the animation window — remove on completion.

---

## 2. "Scroll to explore" cue — persistent pulse

| Field | Value |
|---|---|
| Type | Persistent / micro |
| Trigger | Mount; auto-hides after first scroll > 100px |
| Duration | 1.8s loop |
| Easing | `sine.inOut` |

**Visual.** A thin vertical line (1px, 32px tall) extends and retracts from the top toward the bottom of its container, with a small chevron caret beneath. Pairs with subtle uppercase tracking-wide label "CONTINUE TO SCROLL".

---

## 3. Curly noise tubes (signature line animation)

| Field | Value |
|---|---|
| Type | Persistent / scroll-bound (camera) |
| Trigger | Continuous (rAF), camera position tied to scroll |
| Duration | Infinite; per-noise cycle ~12s |
| Easing | N/A — driven by simplex/curl noise |

**Visual.** WebGL `TubeGeometry` built from points sampled along a path that's perturbed by 3D curl noise. A custom GLSL fragment shader applies light scattering (fresnel + rim-light) so tubes appear translucent and glowing. Tubes drift, twist, and react to scroll velocity (camera dolly + slight noise-amplitude scaling).

**Critical parameters.**
- `tubeRadius`: 0.04 (relative to viewport-fit scene)
- `radialSegments`: 8 (mobile) / 16 (desktop)
- `noiseScale`: 0.6
- `noiseSpeed`: 0.12
- Light-scattering anisotropy `g`: 0.7

**Performance.** Cap DPR at 1.5. Use `THREE.BufferGeometry` and update positions only — never recreate geometry. Disable on `prefers-reduced-motion`.

---

## 4. Scroll-triggered section headline reveal

| Field | Value |
|---|---|
| Type | Scroll-trigger (one-shot) |
| Trigger | Section enters viewport at 75% from top |
| Duration | 0.9s |
| Easing | `power3.out` |
| Stagger | 0.04s per character (or 0.08s per word for large headlines) |

**Visual.** Same masked-line reveal as the hero, but triggered by `ScrollTrigger` on section entry. Toggle action `play none none none` (no reverse — only plays once per session).

---

## 5. Project card hover — image zoom + tag slide

| Field | Value |
|---|---|
| Type | Hover |
| Trigger | `pointerenter` / `pointerleave` |
| Duration | 0.7s (image), 0.4s (tags) |
| Easing | `power2.out` (image), `power3.out` (tags) |

**Visual.** On hover:
- Card image scales from `1.0` to `1.06`, with parallax pointer-follow within a 12px max offset.
- Project tags (web, design, 3D, etc.) slide upward from `translateY(8px)` to `0` with opacity `0.6 → 1`.
- Title underline draws left-to-right (200ms after pointer enters).

On leave, all properties reverse with the same easing.

---

## 6. Project card scroll-in

| Field | Value |
|---|---|
| Type | Scroll-trigger (one-shot) |
| Trigger | Card enters viewport at 85% from top |
| Duration | 1.0s |
| Easing | `power3.out` |
| Stagger | 0.08s between cards (grid order) |

**Visual.** Card translates from `translateY(60px)` to `0` while fading from `0` to `1`. Inner thumbnail uses a clip-path reveal (`inset(100% 0 0 0) → inset(0)`) running 0.15s ahead of the parent transform for a layered effect.

---

## 7. Image clip-path reveal

| Field | Value |
|---|---|
| Type | Scroll-trigger |
| Trigger | Image enters viewport at 90% |
| Duration | 1.1s |
| Easing | `expo.inOut` — `cubic-bezier(0.87, 0, 0.13, 1)` |

**Visual.** `clip-path: inset(0 0 100% 0)` animates to `inset(0)` — image is revealed top-down. Combined with a subtle 1.08 → 1.0 scale on the inner `<img>` for "settle" effect (drift down behind the moving mask).

---

## 8. Horizontal pinned scroll (case-study sections)

| Field | Value |
|---|---|
| Type | Scroll-bound (scrub) |
| Trigger | Section reaches top of viewport (pin) |
| Duration | Scrub-bound; section is pinned for `3 × viewport height` |
| Easing | Linear (scrub) with `scrub: 1` smoothing |

**Visual.** A section pins to the viewport; its inner track translates horizontally `-100%` as the user scrolls vertically. Child elements can have nested scroll-triggers off the same parent. Used for showcasing multi-frame case studies and "process" steps.

---

## 9. Page transition — overlay wipe

| Field | Value |
|---|---|
| Type | Transition |
| Trigger | `<Link>` click intercepted by router transition hook (Barba.js / Next.js App Router transition) |
| Duration | 0.9s out, 0.9s in (sequential, total ~1.8s) |
| Easing | `expo.inOut` |

**Visual.** A full-bleed orange overlay (#FF6B35) slides up from the bottom via clip-path (`inset(100% 0 0 0) → inset(0)`), holds 80ms while the next route mounts, then slides up off the top of the screen revealing the new page. Hero content of the new page animates in immediately after.

---

## 10. Custom cursor

| Field | Value |
|---|---|
| Type | Persistent / micro |
| Trigger | rAF tracking pointer position |
| Duration | Continuous; lerp toward target |
| Easing | Lerp factor `0.18` per frame (≈12fps follow lag) |

**Visual.** A 10px filled dot tracks pointer position with lerp smoothing. On hover over interactive elements (`a`, `button`, `[data-cursor="hover"]`):
- Dot scales `1.0 → 2.4` (260ms, `power2.out`).
- Optional label appears (e.g., "View", "Play") with `0.2 → 1` fade.

Hide native cursor with `cursor: none` on `<html>` (only when pointer is fine — detect via `matchMedia('(pointer: fine)')`).

---

## 11. Magnetic / elastic CTA hover

| Field | Value |
|---|---|
| Type | Hover (pointer-tracked) |
| Trigger | Pointer within 80px of button center |
| Duration | 0.6s release |
| Easing | `elastic.out(1, 0.4)` (release) / lerp (engage) |

**Visual.** Button transforms toward the pointer with damping. Inner label translates at 0.5× the parent's offset (parallax). On pointer-leave, button springs back with elastic overshoot.

---

## 12. Marquee / infinite-scroll text strip

| Field | Value |
|---|---|
| Type | Persistent |
| Trigger | Mount |
| Duration | Loop ~24s (40px/s) |
| Easing | Linear |

**Visual.** Duplicated content row translates `-50%` continuously; jumps back to 0 imperceptibly at loop boundary. Pauses on hover; speed inversely correlates with scroll velocity (faster scroll-down → slower marquee, scroll-up reverses direction subtly).

---

## 13. Text scramble / glitch reveal

| Field | Value |
|---|---|
| Type | Entrance (occasional) |
| Trigger | Scroll-trigger or page mount on featured numerals (year, count) |
| Duration | 1.2s |
| Easing | Custom: each char cycles through random glyphs at decreasing frequency, settling on the final character |

**Visual.** Used sparingly on data points (project counts, awards, year). Each character cycles through `A-Z0-9!@#` glyphs ~14 times before locking onto its real value, with characters locking left-to-right.

---

## 14. Section divider — animated line draw

| Field | Value |
|---|---|
| Type | Scroll-trigger |
| Trigger | Divider enters viewport at 80% |
| Duration | 1.4s |
| Easing | `power4.inOut` |

**Visual.** 1px horizontal line draws from left to right (`scaleX: 0 → 1`, transform-origin left). Optionally pairs with a small label aligned to one end that fades in 0.4s after the line completes.

---

## 15. Number counter / stats roll-up

| Field | Value |
|---|---|
| Type | Scroll-trigger |
| Trigger | Stats block enters viewport at 80% |
| Duration | 1.6s |
| Easing | `power2.out` |

**Visual.** Numeric stats animate from `0` to final value. Combined with a subtle 4px upward translation of the supporting label.

---

## 16. Image distortion shader on hover

| Field | Value |
|---|---|
| Type | Hover |
| Trigger | `pointerenter` on `[data-distort]` image |
| Duration | 0.5s in / 0.7s out |
| Easing | `power3.out` |

**Visual.** Image is rendered to a WebGL plane. Hover increases a `uDistortion` uniform `0 → 0.15`, which warps UVs by simplex noise. On leave, returns to 0. Optionally driven by cursor position so the distortion "bulges" toward the pointer.

---

## 17. Scroll velocity — global tilt / parallax

| Field | Value |
|---|---|
| Type | Scroll-bound (velocity-driven) |
| Trigger | Continuous (Lenis `velocity` callback) |
| Duration | Per-frame |
| Easing | Velocity decays naturally; smoothed with lerp `0.1` |

**Visual.** Global scroll velocity feeds a `skewY` on images (`±2deg` max) and a slight squash/stretch on text. Settles immediately when scroll stops. Sells "weight" of the scrollable canvas.

---

## 18. Footer reveal — anchored peel

| Field | Value |
|---|---|
| Type | Scroll-trigger |
| Trigger | User reaches within 1 viewport of bottom |
| Duration | Tied to scroll (`scrub: 1`) |
| Easing | Linear scrub |

**Visual.** Footer is initially `clip-path: inset(0 0 100% 0)` and `position:fixed; bottom:0`. As the user approaches page bottom, clip-path opens upward, revealing the footer "underneath" the page content. Creates the sense that the body has lifted away.

---

## 19. Reduced-motion fallbacks

For every animation above, a `prefers-reduced-motion: reduce` branch must exist:

- **Entrance / scroll-trigger**: Skip motion; fade-in over 0.25s only.
- **Scroll-bound / scrub**: Replace with static composition.
- **Persistent loops** (marquee, curly tubes): Pause / replace with static gradient.
- **Cursor / magnetic**: Disable entirely; restore native cursor.

This is a **non-negotiable** accessibility requirement.

---

## Master timing table

| Pattern | Trigger | Duration | Easing |
|---|---|---|---|
| Hero text reveal | Mount + fonts ready | 1.2s | `expo.out` |
| Scroll cue pulse | Mount | 1.8s loop | `sine.inOut` |
| Curly tubes | rAF | ∞ | curl noise |
| Section headline | Scroll 75% | 0.9s | `power3.out` |
| Card hover (img) | pointerenter | 0.7s | `power2.out` |
| Card scroll-in | Scroll 85% | 1.0s | `power3.out` |
| Image clip reveal | Scroll 90% | 1.1s | `expo.inOut` |
| Pinned horizontal | Pin top | 3vh scrub | linear scrub |
| Page transition | Route change | 1.8s total | `expo.inOut` |
| Custom cursor | rAF | continuous | lerp 0.18 |
| Magnetic CTA | Pointer ≤80px | 0.6s release | `elastic.out` |
| Marquee | Mount | 24s loop | linear |
| Text scramble | Scroll / mount | 1.2s | custom |
| Line divider | Scroll 80% | 1.4s | `power4.inOut` |
| Number counter | Scroll 80% | 1.6s | `power2.out` |
| Hover distortion | pointerenter | 0.5s / 0.7s | `power3.out` |
| Velocity skew | Lenis velocity | per-frame | lerp 0.1 |
| Footer peel | Scrub last 1vh | scrub | linear scrub |

---

## Sources

- [Lusion homepage](https://lusion.co) — primary observation source
- [Lusion projects](https://lusion.co/projects) — card layout, tagging system
- [Curly Tubes from the Lusion Website with Three.js — Codrops](https://tympanus.net/codrops/2021/05/17/curly-tubes-from-the-lusion-website-with-three-js/) — signature line technique
- [Cinematic 3D Scroll Experiences with GSAP — Codrops](https://tympanus.net/codrops/2025/11/19/how-to-build-cinematic-3d-scroll-experiences-with-gsap/)
- [Scroll-Revealed WebGL Gallery with GSAP, Three.js — Codrops](https://tympanus.net/codrops/2026/02/02/building-a-scroll-revealed-webgl-gallery-with-gsap-three-js-astro-and-barba-js/)
- [GSAP ScrollTrigger docs](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)
