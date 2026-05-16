# COMPONENT_INVENTORY.md

> Exhaustive list of every component in the Apar Next.js website. Each entry includes file path, prop type, dependencies, and the animation patterns it implements (cross-referenced to `ANIMATION_PATTERNS.md`).

**How to read this doc.** Each component block has:
- **Path** — where the file lives
- **Type** — `server` or `client` (Next.js)
- **Props** — the TypeScript prop interface (defined in `TYPESCRIPT_TYPES.ts`)
- **Dependencies** — runtime libraries and other components it imports
- **Animation** — pattern numbers from `ANIMATION_PATTERNS.md`
- **Notes** — anything else that matters

---

## Component count summary

| Bucket | Count |
|---|---|
| `layout/` | 5 |
| `sections/` | 13 |
| `ui/` | 14 |
| `animations/` | 8 |
| `projects/` | 5 |
| `three/` (scenes/materials) | 5 |
| **Total** | **50** |

---

## 1. `layout/` — site chrome (5)

### 1.1 `<Navigation>` — `components/layout/Navigation.tsx`

- **Type:** client
- **Props:** `NavigationProps` `{ transparentOnTop?: boolean; showContactCta?: boolean }`
- **Dependencies:** `next/link`, `framer-motion`, `useLenis`, `useScroll`, `<MagneticButton>`, `<LogoA>`
- **Animation:** #14 (line divider on hover underline) · #11 (magnetic CTA) · scroll-bound background opacity 0 → 1 over 60px
- **Notes:** Logo is a slot for `<LogoA>` (multilingual A-letter GIF). Mobile menu uses a slide-down panel with stagger reveal (#stagger-default). Adds `border-bottom: 1px solid var(--ink-300)` after 60px scroll.

### 1.2 `<Footer>` — `components/layout/Footer.tsx`

- **Type:** client
- **Props:** `FooterProps` `{ peelOnScroll?: boolean }`
- **Dependencies:** `gsap`, `ScrollTrigger`, `next/link`, `<Marquee>` (optional pre-footer band)
- **Animation:** #18 (footer peel — scrubbed) · #14 (line divider draw on rows)
- **Notes:** Three-column on desktop, stacked on mobile. Color decision pending (white-on-black vs black-on-white) — see `DESIGN_SYSTEM.md` §14.

### 1.3 `<PageTransition>` — `components/layout/PageTransition.tsx`

- **Type:** client
- **Props:** `PageTransitionProps` `{ children; overlayColor?: \`#\${string}\`; durationMs?: number }`
- **Dependencies:** `framer-motion` (`AnimatePresence`, `motion`), `next/navigation` (`usePathname`)
- **Animation:** #9 (overlay wipe — 0.9s in + 0.9s out, expo.inOut)
- **Notes:** Lives in `app/template.tsx` so it re-mounts per navigation. Uses `mode="wait"` to sequence exit→enter cleanly. After exit, imperatively scrolls to top via Lenis.

### 1.4 `<Cursor>` — `components/layout/Cursor.tsx`

- **Type:** client
- **Props:** `CursorProps` `{ color?: \`#\${string}\`; lerpFactor?: number }`
- **Dependencies:** none (single rAF loop), `CursorContext`
- **Animation:** #10 (custom cursor — lerp 0.18, scale 1 → 2.4 on hover)
- **Notes:** Mounts only on `(pointer: fine)` AND `!reducedMotion`. Subscribes to `CursorContext.mode` for label/hover states. `mix-blend-mode: difference`.

### 1.5 `<SmoothScroll>` — `components/layout/SmoothScroll.tsx`

- **Type:** client
- **Props:** `SmoothScrollProps` `{ duration?: number; disabled?: boolean; children? }`
- **Dependencies:** `@studio-freight/lenis`, `gsap` (registers Lenis as ScrollTrigger scroller)
- **Animation:** #17 (scroll-velocity skew via CSS variable on `<html>`)
- **Notes:** Singleton. Owns the master rAF loop that drives Lenis + ScrollTrigger updates. Wraps the whole app inside `<MotionRoot>`.

---

## 2. `sections/` — page-level blocks (13)

### 2.1 `<Hero>` — `components/sections/Hero.tsx`

- **Type:** client
- **Props:** `HeroProps` `{ eyebrow?; lines; accentWords?; body?; cta?; visual? }`
- **Dependencies:** `<MaskReveal>`, `<SplitText>`, `<MagneticButton>`, `<Eyebrow>`, lazy `<CurlTubesScene>` via `next/dynamic`
- **Animation:** #1 (hero text reveal — 1.2s, expo.out, 0.06s stagger) · #2 (scroll-cue pulse) · #3 (curly tubes signature WebGL)
- **Notes:** Headline anchored bottom-left (see `DESIGN_SYSTEM.md` §8). `accentWords` rendered in orange. Waits for `document.fonts.ready` before animating.

### 2.2 `<ServicesGrid>` — `components/sections/ServicesGrid.tsx`

- **Type:** client (motion only; receives static `services` from server parent)
- **Props:** `ServicesGridProps` `{ services: Service[]; layout?: "cards" | "editorial" }`
- **Dependencies:** `<Heading>`, `<Eyebrow>`, `<Tag>`, `<Icon>`, `<FadeIn>`, `<StaggerChildren>`
- **Animation:** #6 (card-style scroll-in stagger, 0.08s) · #14 (line divider under each card title in `editorial` layout)
- **Notes:** Four cards (branding, marketing, digital, ai). `editorial` layout breaks symmetry — cards alternate column offset and image position.

### 2.3 `<FeaturedProjects>` — `components/sections/FeaturedProjects.tsx`

- **Type:** client
- **Props:** `FeaturedProjectsProps` `{ projects; limit?; heading?; eyebrow? }`
- **Dependencies:** `<ProjectCardGrid>`, `<Heading>`, `<Eyebrow>`
- **Animation:** #4 (section headline reveal) · delegates card animation to `<ProjectCardGrid>`
- **Notes:** Filters `project.featured && project.status === 'published'`. Default limit 6.

### 2.4 `<ProcessSteps>` — `components/sections/ProcessSteps.tsx`

- **Type:** client
- **Props:** `ProcessStepsProps` `{ steps: Array<{ number; title; description }> }`
- **Dependencies:** `<ClipReveal>`, `<MaskReveal>`, `<Divider animate>`
- **Animation:** #4 (per-step title reveal on scroll) · #14 (line divider draws between steps) · #15 (the `number` strings animate counter-style if numeric)
- **Notes:** Numbers oversized (`--font-3xl`), titles `--font-xl`. Asymmetric layout — odd steps right-aligned, even left-aligned.

### 2.5 `<HorizontalShowcase>` — `components/sections/HorizontalShowcase.tsx`

- **Type:** client
- **Props:** `HorizontalShowcaseProps` `{ panels; scrollMultiplier? }`
- **Dependencies:** `<HorizontalPin>` (wraps GSAP)
- **Animation:** #8 (horizontal pinned scroll — scrub-bound)
- **Notes:** Each panel renders arbitrary children; typically `<ProjectCard variant="featured">` or editorial content. Disabled under reduced-motion (falls back to vertical stack).

### 2.6 `<StatsRow>` — `components/sections/StatsRow.tsx`

- **Type:** client
- **Props:** `StatsRowProps` `{ stats: Array<{ label; value; suffix?; prefix? }> }`
- **Dependencies:** `<Counter>`
- **Animation:** #15 (number counter — 1.6s, power2.out)
- **Notes:** Tabular numerals. Values are oversized (`--font-4xl`+) anchored to one corner per `DESIGN_SYSTEM.md` §8.4.

### 2.7 `<Marquee>` — `components/sections/Marquee.tsx`

- **Type:** client
- **Props:** `MarqueeProps` `{ children; speed?; pauseOnHover?; reverse? }`
- **Dependencies:** `useLenis` (scroll-velocity inflection)
- **Animation:** #12 (infinite text strip — 24s loop linear) · responds to scroll velocity
- **Notes:** Duplicates content twice for seamless loop. Pauses entirely on `prefers-reduced-motion`.

### 2.8 `<CallToAction>` — `components/sections/CallToAction.tsx`

- **Type:** client
- **Props:** `CallToActionProps` `{ heading; body?; primary; secondary? }`
- **Dependencies:** `<Heading>`, `<MagneticButton>`, `<Button variant="ghost">`
- **Animation:** #4 (headline reveal) · #11 (magnetic primary CTA)
- **Notes:** Always last block of a marketing page (before footer).

### 2.9 `<ProjectHero>` — `components/sections/ProjectHero.tsx`

- **Type:** client
- **Props:** `ProjectHeroProps` `{ project: Project }`
- **Dependencies:** `<Image reveal>`, `<MaskReveal>`, `<Eyebrow>`, `<Tag>`, `<Heading size="display">`
- **Animation:** #1 (title reveal) · #7 (image clip reveal — 1.1s, expo.inOut)
- **Notes:** Cover image bleeds full width. Title overlays bottom-left. Year, client, disciplines listed beneath in a small grid.

### 2.10 `<ProjectGallery>` — `components/sections/ProjectGallery.tsx`

- **Type:** client
- **Props:** `ProjectGalleryProps` `{ images; layout? }`
- **Dependencies:** `<ProjectImage>`, `<ClipReveal>`, `<ParallaxLayer>`
- **Animation:** #7 (clip reveals per image) · #6 (stagger across grid) · subtle parallax in masonry layout
- **Notes:** Layouts: `stacked` (full-width sequential), `two-column` (alternating offset), `masonry` (uneven heights with column reflow).

### 2.11 `<ProjectMetrics>` — `components/sections/ProjectMetrics.tsx`

- **Type:** client
- **Props:** `ProjectMetricsProps` `{ metrics: ProjectMetric[] }`
- **Dependencies:** `<Counter>` (when value is numeric), `<Eyebrow>` for labels
- **Animation:** #15 (counter roll-up) · #14 (divider draw beneath)
- **Notes:** Shown only when `project.metrics?.length > 0`. Mix of pure-text metrics (`"+45%"`) and animated counters.

### 2.12 `<RelatedProjects>` — `components/sections/RelatedProjects.tsx`

- **Type:** client
- **Props:** `RelatedProjectsProps` `{ projects: ProjectSummary[] }`
- **Dependencies:** `<ProjectCardGrid>`, `<Eyebrow>`
- **Animation:** Delegates to `<ProjectCardGrid>`
- **Notes:** Always exactly 3 cards. Falls back to "same category, exclude self" if `project.related` is empty.

### 2.13 `<AboutTeam>` — `components/sections/AboutTeam.tsx`

- **Type:** client
- **Props:** `{ team: TeamMember[] }` (declared inline; type lives in `types/content.ts`)
- **Dependencies:** `<Image reveal>`, `<StaggerChildren>`
- **Animation:** #6 (card-style stagger) · #7 (image clip reveals)
- **Notes:** Two-column on desktop, single-column on mobile. Each member has hover-distortion portrait via `<ProjectImage distort>`.

---

## 3. `ui/` — design-system primitives (14)

### 3.1 `<Button>` — `components/ui/Button.tsx`

- **Type:** client
- **Props:** `ButtonProps` `{ variant?: "primary" | "ghost" | "link"; size?; magnetic?; pending?; as?; children }`
- **Dependencies:** `<MagneticButton>` (when `magnetic`), `cn`
- **Animation:** Hover transitions (220–260ms) · #11 (when `magnetic`)
- **Notes:** Polymorphic — renders as `<button>` by default, `<a>` if `href` provided. Pending state shows a small inline indicator (animated `<Scramble>` of "Loading…").

### 3.2 `<MagneticButton>` — `components/ui/MagneticButton.tsx`

- **Type:** client
- **Props:** `MagneticButtonProps` `{ strength?; radius?; children; onClick? }`
- **Dependencies:** `useMagnetic` hook
- **Animation:** #11 (magnetic / elastic — 0.6s elastic.out release, lerp engage)
- **Notes:** Inner span translates at 0.5× parent offset for parallax. Disabled under reduced-motion (falls back to standard button).

### 3.3 `<Link>` — `components/ui/Link.tsx`

- **Type:** client (uses `next/link`)
- **Props:** `LinkProps` `{ href; external?; underline?; children }`
- **Dependencies:** `next/link`
- **Animation:** Underline draw on hover (220ms)
- **Notes:** External links auto-set `target="_blank" rel="noopener noreferrer"` and add an inline `<Icon name="arrow-up-right">`.

### 3.4 `<Tag>` — `components/ui/Tag.tsx`

- **Type:** server (pure)
- **Props:** `TagProps` `{ children; variant? }`
- **Dependencies:** none
- **Animation:** None directly — animated by parent via #5 card-hover slide
- **Notes:** `outline` is default (thin border, ink-500 text); `filled` uses orange-50 background.

### 3.5 `<Eyebrow>` — `components/ui/Eyebrow.tsx`

- **Type:** server
- **Props:** `EyebrowProps` `{ children }`
- **Dependencies:** none
- **Animation:** None directly
- **Notes:** Uppercase, letter-spacing 0.06em, ink-500. Wraps in `<MaskReveal>` when used inside an animated section.

### 3.6 `<Heading>` — `components/ui/Heading.tsx`

- **Type:** client (when `accentWords` provided) / server otherwise
- **Props:** `HeadingProps` `{ size?; accentWords?; as?; children }`
- **Dependencies:** `cn`
- **Animation:** None directly — wrapped by `<MaskReveal>` or `<SplitText>` upstream
- **Notes:** Polymorphic — visual size is decoupled from semantic level. `size="display"` for hero; `size="h1"` for section openers.

### 3.7 `<Prose>` — `components/ui/Prose.tsx`

- **Type:** server
- **Props:** `ProseProps` `{ children; maxWidth? }`
- **Dependencies:** none
- **Animation:** None
- **Notes:** Applies body typography defaults (18px / 1.55 / 65ch). Used for any long-form copy block.

### 3.8 `<Container>` — `components/ui/Container.tsx`

- **Type:** server
- **Props:** `ContainerProps` `{ children; bleed?; maxWidth? }`
- **Dependencies:** none
- **Animation:** None
- **Notes:** Implements the responsive grid container from `DESIGN_SYSTEM.md` §4.2.

### 3.9 `<Divider>` — `components/ui/Divider.tsx`

- **Type:** client (when `animate`) / server (otherwise)
- **Props:** `DividerProps` `{ animate?; label?; align? }`
- **Dependencies:** `framer-motion` (when animated)
- **Animation:** #14 (line draw — 1.4s, power4.inOut)
- **Notes:** 1px ink-300 by default. Optional label aligned left or right fades in 0.4s after line completes.

### 3.10 `<Counter>` — `components/ui/Counter.tsx`

- **Type:** client
- **Props:** `CounterProps` `{ to; format?; durationMs? }`
- **Dependencies:** `framer-motion` (`useMotionValue`, `useSpring`, `useTransform`, `useInView`)
- **Animation:** #15 (number counter — 1.6s, power2.out)
- **Notes:** Triggers when in view (once per session). Default formatter is `toLocaleString()`. Tabular numerals.

### 3.11 `<Scramble>` — `components/ui/Scramble.tsx`

- **Type:** client
- **Props:** `ScrambleProps` `{ value; trigger? }`
- **Dependencies:** rAF (no library)
- **Animation:** #13 (text scramble — 1.2s)
- **Notes:** `aria-label={value}` for screen readers — they read the final text, not the scrambling glyphs. Skipped entirely under reduced-motion.

### 3.12 `<Image>` — `components/ui/Image.tsx`

- **Type:** client (when `reveal`) / server (otherwise)
- **Props:** `ImageProps` `{ src; alt; width; height; reveal?; aspect?; priority? }`
- **Dependencies:** `next/image`, `framer-motion` (when `reveal`)
- **Animation:** #7 (clip-path reveal — 1.1s, expo.inOut)
- **Notes:** Wraps `next/image` with the aspect-ratio container and optional reveal. Hero LCP image always passes `priority`.

### 3.13 `<Icon>` — `components/ui/Icon.tsx`

- **Type:** server
- **Props:** `{ name: IconName; size?: number; className?: string }`
- **Dependencies:** none (inline SVG)
- **Animation:** None directly
- **Notes:** 1.5px stroke, currentColor. All icons in a single SVG sprite or per-icon components — pick one approach at scaffold time.

### 3.14 `<LogoA>` — `components/ui/LogoA.tsx`

- **Type:** client
- **Props:** `{ animated?: boolean; size?: number }`
- **Dependencies:** `next/image`
- **Animation:** Renders `/public/animations/apar-a-animation.gif` looping (the multilingual A)
- **Notes:** Stable interface allows later swap to Lottie/SVG-CSS animation without touching consumers. Static fallback when `animated={false}` (used in OG images and emails).

---

## 4. `animations/` — motion-only components (8)

### 4.1 `<MaskReveal>` — `components/animations/MaskReveal.tsx`

- **Type:** client
- **Props:** `MaskRevealProps` `{ children; durationMs?; easing?; stagger?; once? }`
- **Dependencies:** `framer-motion`, `useInView`
- **Animation:** #1, #4 (masked line reveal)
- **Notes:** Wraps each child in an `overflow:hidden` mask. Plays once per session.

### 4.2 `<SplitText>` — `components/animations/SplitText.tsx`

- **Type:** client
- **Props:** `SplitTextProps` `{ children; by?; stagger?; trigger? }`
- **Dependencies:** `gsap`, `split-type` (or GSAP's `SplitText` plugin)
- **Animation:** #1, #4 (per-line/word/char stagger reveals)
- **Notes:** Returns to original DOM on unmount (`split.revert()`). Combines with `<MaskReveal>` for the signature lusion text effect.

### 4.3 `<FadeIn>` — `components/animations/FadeIn.tsx`

- **Type:** client
- **Props:** `FadeInProps` `{ children; fromY?; durationMs?; easing?; delay?; viewportMargin? }`
- **Dependencies:** `framer-motion`, `useInView`
- **Animation:** Generic fade + translateY on view entry
- **Notes:** The workhorse — most non-text scroll reveals use this.

### 4.4 `<ParallaxLayer>` — `components/animations/ParallaxLayer.tsx`

- **Type:** client
- **Props:** `ParallaxLayerProps` `{ children; speed; maxOffsetPx? }`
- **Dependencies:** `framer-motion` (`useScroll`, `useTransform`)
- **Animation:** Scroll-bound translateY at custom rate
- **Notes:** Negative speed = slower than scroll (parallax background); positive = faster (foreground).

### 4.5 `<HorizontalPin>` — `components/animations/HorizontalPin.tsx`

- **Type:** client
- **Props:** `HorizontalPinProps` `{ children; scrollMultiplier? }`
- **Dependencies:** `gsap`, `ScrollTrigger`
- **Animation:** #8 (horizontal pinned scroll)
- **Notes:** Uses `invalidateOnRefresh` to handle resize. Disabled under reduced-motion (children stack vertically).

### 4.6 `<ClipReveal>` — `components/animations/ClipReveal.tsx`

- **Type:** client
- **Props:** `ClipRevealProps` `{ children; direction? }`
- **Dependencies:** `framer-motion`, `useInView`
- **Animation:** #7 (clip-path reveal)
- **Notes:** Uses `@supports (animation-timeline: view())` for the modern scroll-driven path, falls back to `useInView` for older browsers.

### 4.7 `<StaggerChildren>` — `components/animations/StaggerChildren.tsx`

- **Type:** client
- **Props:** `StaggerChildrenProps` `{ children; stagger?; viewportMargin? }`
- **Dependencies:** `framer-motion`
- **Animation:** #6 (stagger reveal — typically used on card grids)
- **Notes:** Uses Framer Motion variants `staggerChildren` and `delayChildren`. Each direct child must use the `item` variant.

### 4.8 `<FooterPeel>` — `components/animations/FooterPeel.tsx`

- **Type:** client
- **Props:** `FooterPeelProps` `{ children }`
- **Dependencies:** `gsap`, `ScrollTrigger`
- **Animation:** #18 (footer peel — scrub-bound clip-path)
- **Notes:** Always wraps `<Footer>` when peel effect is desired.

---

## 5. `projects/` — domain composites (5)

### 5.1 `<ProjectCard>` — `components/projects/ProjectCard.tsx`

- **Type:** client
- **Props:** `ProjectCardProps` `{ project: ProjectSummary; variant?: "default" | "featured" | "compact"; index? }`
- **Dependencies:** `next/link`, `<Image>`, `<Tag>`, `<ProjectTagList>`, `framer-motion`
- **Animation:** #5 (hover — image zoom + tag slide) · #6 (scroll-in stagger using `index`)
- **Notes:** `featured` variant is larger and uses the hover-distortion image. `compact` is used in `<RelatedProjects>`.

### 5.2 `<ProjectCardGrid>` — `components/projects/ProjectCardGrid.tsx`

- **Type:** client
- **Props:** `ProjectCardGridProps` `{ projects; columns? }`
- **Dependencies:** `<ProjectCard>`, `framer-motion` (`LayoutGroup` for filter transitions)
- **Animation:** #6 (stagger entrance per index) · `LayoutGroup` for filter reorder
- **Notes:** When wrapped by `<ProjectFilter>`, uses `LayoutGroup` so filter changes smoothly reflow cards instead of fade-swapping.

### 5.3 `<ProjectFilter>` — `components/projects/ProjectFilter.tsx`

- **Type:** client
- **Props:** `ProjectFilterProps` `{ categories; active; onChange }`
- **Dependencies:** none beyond React
- **Animation:** Active pill slides between filter buttons (Framer Motion `layoutId`)
- **Notes:** Mirrors active category in URL via `useSearchParams` + `router.replace` (open decision §10 of `ARCHITECTURE_PLAN.md`).

### 5.4 `<ProjectTagList>` — `components/projects/ProjectTagList.tsx`

- **Type:** server
- **Props:** `ProjectTagListProps` `{ tags; max? }`
- **Dependencies:** `<Tag>`
- **Animation:** None directly — animated by `<ProjectCard>` parent
- **Notes:** Truncates to `max` tags with a "+N" suffix.

### 5.5 `<ProjectImage>` — `components/projects/ProjectImage.tsx`

- **Type:** client (when `distort`) / server (otherwise)
- **Props:** `ProjectImageProps` `{ image: ProjectImage; distort?; priority? }`
- **Dependencies:** `<Image>`, lazy `<DistortPlane>` via `next/dynamic` (when `distort`)
- **Animation:** #7 (entry clip-reveal) · #16 (hover distortion — when `distort`)
- **Notes:** Distortion shader version only mounts on desktop (`pointer: fine`) and falls back to plain `<Image>` otherwise.

---

## 6. `three/` — WebGL scenes & materials (5)

### 6.1 `<Canvas>` (wrapper) — `three/Canvas.tsx`

- **Type:** client
- **Props:** `SceneProps` `{ pauseWhenHidden?; dprCap?; background?; lowDetail?; children? }`
- **Dependencies:** `@react-three/fiber`, `useInView`
- **Animation:** Owns the R3F render loop
- **Notes:** Default `dprCap=1.5`. When `pauseWhenHidden`, sets `frameloop="never"` while offscreen and resumes on `intersectionRatio > 0`.

### 6.2 `<CurlTubesScene>` — `three/scenes/CurlTubesScene.tsx`

- **Type:** client
- **Props:** `CurlTubesProps` `{ count?; color?; speed?; anisotropy?; radialSegments? }`
- **Dependencies:** `three`, `@react-three/fiber`, `CurlTubeMaterial`
- **Animation:** #3 (signature curly tubes — light scattering, curl noise)
- **Notes:** Mobile auto-reduces `count` and `radialSegments`. Disabled entirely under reduced-motion (renders a static SVG fallback).

### 6.3 `<HeroScene>` — `three/scenes/HeroScene.tsx`

- **Type:** client
- **Props:** `{ }` (composes lights + camera + `<CurlTubesScene>`)
- **Dependencies:** `three`, `@react-three/fiber`
- **Animation:** Camera dolly tied to scroll position
- **Notes:** The full hero composition. Camera reads `scrollY` via `useLenis` and lerp-applies it.

### 6.4 `<DistortPlane>` — `three/scenes/DistortPlane.tsx`

- **Type:** client
- **Props:** `DistortPlaneProps` `{ texture; maxDistortion? }`
- **Dependencies:** `three`, `@react-three/fiber`, `DistortMaterial`
- **Animation:** #16 (hover distortion shader)
- **Notes:** Used inside `<ProjectImage distort>`. UV warp follows pointer position; bulges toward cursor.

### 6.5 Materials — `three/materials/CurlTubeMaterial.ts`, `three/materials/DistortMaterial.ts`

- **Type:** module (non-component)
- **Exports:** factory wrappers around `shaderMaterial(...)` from `@react-three/drei`
- **Animation:** Drive #3 and #16 respectively
- **Notes:** GLSL shader source is colocated in `three/shaders/*.glsl` and imported via `?raw` queries in the bundler config.

---

## 7. Hooks (mentioned for completeness)

These aren't components but are listed here so dependencies in this doc are unambiguous.

| Hook | File | Used by |
|---|---|---|
| `useScrollAnimation` | `hooks/useScrollAnimation.ts` | Sections that need ScrollTrigger |
| `useInView` | `hooks/useInView.ts` | `<MaskReveal>`, `<FadeIn>`, `<ClipReveal>` |
| `useWindowSize` | `hooks/useWindowSize.ts` | `<HorizontalPin>`, `<Hero>` |
| `useMediaQuery` | `hooks/useMediaQuery.ts` | `<Cursor>` (pointer:fine), `<ProjectImage>` (distort) |
| `usePrefersReducedMotion` | `hooks/usePrefersReducedMotion.ts` | `<MotionRoot>` |
| `useLenis` | `hooks/useLenis.ts` | `<Navigation>`, `<Marquee>`, `<HeroScene>` |
| `useMagnetic` | `hooks/useMagnetic.ts` | `<MagneticButton>` |
| `useCursor` | `hooks/useCursor.ts` | Any component that wants to set hover label |
| `useScramble` | `hooks/useScramble.ts` | `<Scramble>` |
| `useParallax` | `hooks/useParallax.ts` | `<ParallaxLayer>` |

---

## 8. Build order (recommended)

To avoid dependency surprises during implementation, build in this order:

1. **Foundation layer** (no React UI yet)
   - `lib/cn.ts`, `lib/env.ts`, `lib/content/*` stubs
   - `animations/easings.ts`, `animations/durations.ts`, `animations/variants/*`
   - `hooks/*`
   - `types/*`
   - `styles/tokens.css`, `styles/typography.css`, `styles/globals.css`
   - `tailwind.config.ts`
2. **UI primitives** (`components/ui/*`) — least-coupled to data
3. **Animation components** (`components/animations/*`)
4. **Layout shell** (`components/layout/*`) — Nav, Footer, Cursor, SmoothScroll, PageTransition
5. **Three.js** (`three/*`) — start with `<Canvas>` wrapper, then `CurlTubesScene`
6. **Project composites** (`components/projects/*`)
7. **Sections** (`components/sections/*`) — Hero first, then in page-order
8. **Pages** (`app/page.tsx`, `app/(marketing)/projects/page.tsx`, `app/(marketing)/projects/[slug]/page.tsx`, `app/(marketing)/about/page.tsx`)
9. **Content** — populate `content/projects.json`, `content/services.json`, `content/site.json`
10. **Asset creation** — multilingual A-letter GIF
11. **QA pass** — Lighthouse, Playwright, reduced-motion verification

---

## 9. Cross-reference matrix

A quick reverse-lookup — given an animation pattern, which components implement it?

| Pattern (`ANIMATION_PATTERNS.md`) | Components |
|---|---|
| #1 Hero text reveal | `<Hero>`, `<MaskReveal>`, `<SplitText>` |
| #2 Scroll cue pulse | `<Hero>` |
| #3 Curly noise tubes | `<CurlTubesScene>`, `<HeroScene>` |
| #4 Section headline reveal | `<FeaturedProjects>`, `<ProcessSteps>`, `<CallToAction>` |
| #5 Project card hover | `<ProjectCard>` |
| #6 Card scroll-in stagger | `<ProjectCardGrid>`, `<ServicesGrid>`, `<RelatedProjects>`, `<AboutTeam>`, `<StaggerChildren>` |
| #7 Image clip-path reveal | `<Image reveal>`, `<ClipReveal>`, `<ProjectHero>`, `<ProjectGallery>`, `<ProjectImage>` |
| #8 Horizontal pinned scroll | `<HorizontalShowcase>`, `<HorizontalPin>` |
| #9 Page transition overlay wipe | `<PageTransition>` |
| #10 Custom cursor | `<Cursor>` |
| #11 Magnetic CTA | `<MagneticButton>`, `<Button magnetic>`, `<Navigation>`, `<CallToAction>` |
| #12 Marquee | `<Marquee>` |
| #13 Text scramble | `<Scramble>`, `<Button pending>` |
| #14 Section divider line draw | `<Divider animate>`, `<ProjectMetrics>`, `<ProcessSteps>`, `<Footer>`, `<Navigation>` |
| #15 Number counter | `<Counter>`, `<StatsRow>`, `<ProjectMetrics>` |
| #16 Image hover distortion | `<ProjectImage distort>`, `<DistortPlane>` |
| #17 Scroll velocity skew | `<SmoothScroll>` (global CSS variable) |
| #18 Footer peel | `<FooterPeel>`, `<Footer peelOnScroll>` |

---

## 10. Component test coverage targets

Smoke tests (Playwright) verify:

- Every page route renders without console errors.
- `<PageTransition>` runs both exit and enter on navigation.
- `<Cursor>` is absent under `(pointer: coarse)` (mobile emulation).
- `prefers-reduced-motion: reduce` disables: `<Marquee>`, `<HorizontalPin>`, `<MagneticButton>` (falls back to standard button), `<CurlTubesScene>` (SVG fallback).
- `<ProjectFilter>` updates the URL and scrolls the grid into reorder.

Unit tests (Vitest) cover:

- `lib/cn.ts`, `lib/slugify.ts`, `lib/format.ts`, `lib/seo.ts`.
- Content schema validation (`lib/content/*` zod schemas).
- `useScramble`, `useMagnetic`, `useParallax` math.

Visual regression (Playwright + screenshots) for:

- Home hero (with and without WebGL).
- Project detail hero.
- `<Footer>` peel midpoint.
