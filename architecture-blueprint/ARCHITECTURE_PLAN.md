# ARCHITECTURE_PLAN.md

> The connective tissue between folders, components, routes, state, and data. Pair with `FOLDER_STRUCTURE.md`, `COMPONENT_INVENTORY.md`, and `TYPESCRIPT_TYPES.ts`.

---

## 1. Architecture at a glance

```
┌──────────────────────────────────────────────────────────────────────┐
│                          BROWSER (client)                            │
│                                                                      │
│  ┌─── Persistent (root layout) ───────────────────────────────────┐  │
│  │  SmoothScroll • Cursor • MotionRoot • CursorProvider • Nav     │  │
│  └────────────────────────────────────────────────────────────────┘  │
│  ┌─── Per-route remount (template) ───────────────────────────────┐  │
│  │  PageTransition  →  <route page>                               │  │
│  └────────────────────────────────────────────────────────────────┘  │
│  ┌─── Lazy-mounted WebGL (per section) ───────────────────────────┐  │
│  │  <Canvas> via next/dynamic + IntersectionObserver              │  │
│  └────────────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────────┘
                                  ▲
                                  │  React Server Components / RSC payload
                                  │
┌──────────────────────────────────────────────────────────────────────┐
│                        SERVER (Next.js)                              │
│                                                                      │
│   app/(marketing)/page.tsx (server) ──► lib/content/getXxx() ──► JSON│
│       │                                                              │
│       └─► passes already-fetched data into client section components │
└──────────────────────────────────────────────────────────────────────┘
```

**Three rules that drive the design:**

1. **Server components fetch; client components animate.** Data is read on the server (`lib/content/*`), serialized into props, and passed down to client sections that own the motion.
2. **One smooth-scroll context, one cursor, one transition.** These live in the root layout/template and never re-mount mid-navigation.
3. **WebGL is opt-in per section.** No global Canvas. Each scene mounts via IntersectionObserver and tears down when offscreen.

---

## 2. Component hierarchy

### 2.1 Mounting order (visual top-to-bottom)

```
<html lang="en">
  <body>
    ┌─ <MotionRoot>            (provides prefers-reduced-motion + paused state)
    │  ├─ <CursorProvider>
    │  │  ├─ <SmoothScroll>    (Lenis singleton)
    │  │  │  ├─ <Cursor />     (lives above everything; pointer:none)
    │  │  │  ├─ <Navigation />
    │  │  │  │
    │  │  │  ├─ <Template>     (re-mounts on route change)
    │  │  │  │  └─ <PageTransition>
    │  │  │  │     └─ {page content}
    │  │  │  │
    │  │  │  └─ <Footer peelOnScroll />
    │  │  └─
    │  └─
    └─
  </body>
</html>
```

`<MotionRoot>` and `<CursorProvider>` are pure context providers — they re-render rarely and never animate.

### 2.2 Section-level composition (Home page example)

```
<HomePage>                                ← server component
  <Hero visual="curl-tubes"             ← client
        lines={…} accentWords={['ideas']} cta={…}>
    <Canvas dynamic ssr={false}>        ← lazy
      <CurlTubesScene />
    </Canvas>
  </Hero>

  <ServicesGrid services={…} layout="editorial" />
  <FeaturedProjects projects={…} limit={6} />
  <HorizontalShowcase panels={…} />
  <StatsRow stats={…} />
  <Marquee>…</Marquee>
  <CallToAction heading="Start a project" primary={…} />
</HomePage>
```

### 2.3 Project detail page composition

```
<ProjectDetailPage params={{ slug }}>     ← server, fetches by slug
  <ProjectHero project={p} />
  <Prose>{p.longDescription}</Prose>
  <ProjectGallery images={p.gallery} layout="masonry" />
  <ProjectMetrics metrics={p.metrics} />
  <RelatedProjects projects={related} />
  <CallToAction heading="Have a similar project?" primary={…} />
</ProjectDetailPage>
```

### 2.4 Hierarchy invariants

- **No section component renders another section component.** Sections are siblings under a page. (Exception: `RelatedProjects` is a section that internally renders `<ProjectCardGrid>`, which is a project-domain composite, not a section.)
- **`ui/*` is the only layer allowed to import other `ui/*`.** Sections compose ui primitives, ui primitives compose only themselves.
- **`animations/*` may be imported by sections and ui primitives.** They do not import sections or ui (no circular dependencies).
- **`three/*` is imported only by sections and `components/animations/*`.** Never imported by `ui/*`.

---

## 3. Page structure (routes)

### 3.1 Route map

| Route | File | Type | Notes |
|---|---|---|---|
| `/` | `app/page.tsx` | static (`force-static`) | Featured rail driven by `featured: true` flag |
| `/projects` | `app/(marketing)/projects/page.tsx` | static | Loads full `projects.json`, client-side filter |
| `/projects/[slug]` | `app/(marketing)/projects/[slug]/page.tsx` | static + `generateStaticParams` | Pre-renders every published slug |
| `/about` | `app/(marketing)/about/page.tsx` | static | Team + testimonials |
| `/contact` | `app/(marketing)/contact/page.tsx` | static | Optional; new-business form |
| `/api/revalidate` | `app/api/revalidate/route.ts` | dynamic | On-demand ISR (only when content loader changes) |
| Sitemap | `app/sitemap.ts` | dynamic at build | Generated from `projects.json` |
| Robots | `app/robots.ts` | static | |
| OG images | `app/.../opengraph-image.tsx` | dynamic at build | Edge runtime |

### 3.2 Rendering strategy

- **Default: static.** Every marketing page exports `export const dynamic = 'force-static'`. Pages are pre-rendered at build time.
- **`generateStaticParams` everywhere.** `app/(marketing)/projects/[slug]/page.tsx` exports `generateStaticParams()` returning every published slug. This pre-renders all detail pages.
- **No ISR by default.** Content is static JSON. Rebuild on content change.
- **Future-proof for CMS.** When `lib/content/*` switches to a CMS, flip pages to `export const revalidate = 60` and call `/api/revalidate` from a CMS webhook. The component tree never changes.

### 3.3 Metadata

Each page exports `metadata` (static) or `generateMetadata()` (per-slug). Helpers in `lib/seo.ts`:

```ts
export const metadata = buildPageMetadata({
  title: "Projects",
  description: "Our work — branding, marketing, digital, AI.",
  path: "/projects",
});
```

Detail pages compose from the project:

```ts
export async function generateMetadata({ params }) {
  const p = await getProjectBySlug(params.slug);
  return buildProjectMetadata(p);
}
```

### 3.4 Loading and error UX

- **`loading.tsx`** at each route renders a minimal "logo + scroll cue" frame so the entry animation has a stable initial state.
- **`error.tsx`** renders a centered apology with a "Reload" CTA. Logged to analytics.
- **`not-found.tsx`** at root handles unknown URLs and unknown `[slug]`s.

---

## 4. Routing strategy

### 4.1 Navigation behavior

- **Internal navigation uses `next/link`** with `prefetch={true}` (default).
- **`<PageTransition>` lives inside `template.tsx`.** The template re-mounts on every route change, which is exactly what `<AnimatePresence mode="wait">` needs to play both an exit and an enter animation cleanly.
- **Scroll restoration:** disabled (`scroll={false}` on `<Link>`) at the link level. We control scroll position imperatively after transition completes, calling `lenis.scrollTo(0, { immediate: true })`.

### 4.2 Hash & deep links

- Section anchors (`#services`, `#process`) on the home page: `<Link href="/#services" />` triggers smooth-scroll via Lenis after navigation.
- Project detail links from cards use the slug: `<Link href={\`/projects/${p.slug}\`} />`.

### 4.3 External links

A shared `<Link external>` adds `target="_blank"` and `rel="noopener noreferrer"`. Used in footer and project external links.

### 4.4 Route groups & layouts

- `(marketing)` route group shares a layout that renders `<Navigation>` + `<Footer>` only on marketing pages.
- Future authenticated routes (none planned for v1) would live outside the group and bring their own layout.

---

## 5. State management

### 5.1 Where state lives

| State | Lives in | Why |
|---|---|---|
| Server data (projects, services, site config) | Server components, passed as props | Cacheable, deduped, no client cost |
| Cursor mode (default / hover / label) | `CursorContext` (React Context) | Touched from many places, low write frequency |
| Reduced-motion flag | `MotionContext` | Read by many components; written once on mount |
| Lenis instance | `LenisProvider` singleton | Imperative API; not React state |
| Project filter (category) | `useState` inside `<ProjectsPage>` | Local-only, no need to lift |
| Mobile menu open | `useState` inside `<Navigation>` | Local-only |
| ScrollTrigger instances | Side-effect refs inside their components | Imperative GSAP API |

### 5.2 No global store

We do not introduce Zustand, Redux, or Jotai. The marketing site has fewer than 8 pieces of cross-component state — all handled by either React Context (3 cases) or local `useState`. Adding a store costs bundle size and indirection without benefit.

### 5.3 Context boundaries

Three contexts, each as small as possible:

```tsx
// CursorContext — single object, two fields
{ mode: "default" | "hover" | "label", label?: string }

// MotionContext — two booleans
{ reducedMotion: boolean, paused: boolean }

// LenisContext — the imperative Lenis instance (not React state)
{ lenis: Lenis | null }
```

All three are declared in `app/layout.tsx` and live for the full session.

### 5.4 Imperative APIs (not state)

- **GSAP timelines** are owned by the component that creates them (`useLayoutEffect` + `gsap.context()`).
- **Three.js scenes** own their own `useFrame` updates and uniforms.
- **Lenis** is read via `useLenis()` hook — components that need to scroll programmatically call `lenis.scrollTo(...)`.

---

## 6. Data flow

### 6.1 End-to-end flow (Home page)

```
┌──────────────────┐
│ content/         │  projects.json, services.json, site.json
│ projects.json    │
└────────┬─────────┘
         │ filesystem read
         ▼
┌──────────────────┐
│ lib/content/     │  getFeaturedProjects(), getServices()
│  *               │  → returns typed data (Project[], Service[])
└────────┬─────────┘
         │ awaited in
         ▼
┌──────────────────┐
│ app/page.tsx     │  server component, no "use client"
│ (HomePage)       │  composes data into HomePageData
└────────┬─────────┘
         │ passes plain serializable props
         ▼
┌──────────────────────────────────────────────┐
│ <Hero/>  <ServicesGrid/>  <FeaturedProjects/>│   client components
│                                              │   (animation owners)
│  ├─ Framer Motion variants                   │
│  ├─ GSAP ScrollTrigger                       │
│  └─ Lazy-mounted Three.js Canvas             │
└──────────────────────────────────────────────┘
```

### 6.2 Detail page flow

```
URL /projects/oryzo-ai
       │
       ▼
generateStaticParams()  ──► reads all published slugs at build
       │
       ▼
ProjectDetailPage({ params: { slug } })   ── server
       │
       ├─► getProjectBySlug(slug)         ── lib/content
       └─► getRelatedProjects(slug, 3)
       │
       ▼
<ProjectHero/> <Prose/> <ProjectGallery/> <ProjectMetrics/> <RelatedProjects/>
```

### 6.3 Projects index flow (with filter)

```
ProjectsIndexPage     ── server
   │
   ├─► getAllProjects()
   ▼
<ProjectsClient projects={all} categories={categories} />   ── client
   │
   useState(category)  ──► derives filtered list
   │
   ▼
<ProjectFilter/>  +  <ProjectCardGrid projects={filtered} />
```

Filtering is **client-side** because: (a) the dataset is small (≤ ~50 projects), (b) we want no navigation between filters, (c) framer-motion's `LayoutGroup` lets us animate filter changes without a remount.

### 6.4 Animation data flow

Animation configuration (durations, easings, variants) is **not state**. It's a static import from `animations/`:

```
animations/easings.ts ──► imported anywhere
animations/durations.ts ──► imported anywhere
animations/variants/*.ts ──► imported by the components that need them
```

The only "live" motion state is:
- `MotionContext.reducedMotion` (mirrors `matchMedia('(prefers-reduced-motion: reduce)')`).
- Per-component scroll progress, owned via `useScroll()` / GSAP refs.

### 6.5 Data flow diagrams (ASCII)

#### Hero animation lifecycle

```
mount ─► await document.fonts.ready
                │
                ▼
        SplitText splits headline lines
                │
                ▼
        Framer Motion variant "show" plays per-line
                │  (0.06s stagger, 0.9s each, expo.out)
                ▼
        body copy fade-in (delay 0.6s)
                │
                ▼
        <CurlTubes/> lazy-mounted Canvas takes over visual layer
```

#### Page transition lifecycle

```
Link click
   │
   ▼
template.tsx unmounts current <PageTransition>
   │
   ▼
<AnimatePresence mode="wait">  exit animation:
   - overlay clip-path inset(100%→0) bottom-up (0.9s, expo.inOut)
   │
   ▼
80ms hold while next route mounts (data already fetched via prefetch)
   │
   ▼
enter animation:
   - new page clip-path inset(100%→0) top-down (0.9s, expo.inOut)
   │
   ▼
lenis.scrollTo(0, { immediate: true })
   │
   ▼
new hero entrance plays
```

#### Reduced-motion override

```
mount
  │
  ▼
matchMedia("(prefers-reduced-motion: reduce)").matches
  │              │
  no             yes
  │              │
  ▼              ▼
MotionContext   MotionContext
.reducedMotion  .reducedMotion
= false         = true
                │
                ▼
        MotionConfig reducedMotion="always"
                │
                ▼
        - Skip mask-reveal, fade only
        - Pause marquee
        - Static WebGL fallback (SVG)
        - Native cursor restored
```

---

## 7. Performance architecture

### 7.1 Bundle splitting

- **Server components** ship zero JS by default.
- **Framer Motion** loaded via `LazyMotion` + `domAnimation` features only — drops ~30KB.
- **GSAP + ScrollTrigger + SplitText** dynamically imported inside components that use them (`useEffect` body). Tree-shaken.
- **Three.js + R3F** dynamically imported via `next/dynamic({ ssr: false })`. Never in the initial bundle.
- **Lenis** dynamically imported inside `<SmoothScroll>`.

Target initial JS: **≤ 200KB gzipped**.

### 7.2 Single rAF, many subscribers

```
requestAnimationFrame loop
        │
        ▼
Lenis.raf(time)       ── smooth-scroll integration
        │
        ▼
ScrollTrigger.update() ── GSAP scroll-bound animations
        │
        ▼
cursor.tick(time)      ── lerp cursor position
        │
        ▼
(WebGL scenes drive their own useFrame via R3F internal loop)
```

Wired up once in `<SmoothScroll>` mount effect.

### 7.3 IntersectionObserver-gated Canvas

```tsx
const visible = useInView(ref, { margin: "200px 0px" });
{visible && <Canvas><CurlTubesScene /></Canvas>}
```

When the section scrolls offscreen, the Canvas unmounts and disposes geometry/materials/renderer.

### 7.4 Image strategy

- All images use `next/image` (`<Image as={NextImage} />` wrapper).
- Hero LCP image: `priority`, explicit width/height, AVIF preferred.
- Project gallery: lazy by default, `sizes` set to actual rendered widths.
- AVIF generated at build time by `scripts/optimize-images.ts`.

### 7.5 Font strategy

- Variable fonts only.
- `next/font/local` for the display family, `next/font/google` for Inter.
- `font-display: swap`, with size-adjust + ascent-override locked in to prevent CLS.

### 7.6 Performance budget (from DESIGN_SYSTEM.md §12)

| Metric | Budget |
|---|---|
| LCP | ≤ 2.5s on 4G |
| CLS | ≤ 0.05 |
| INP | ≤ 200ms |
| Initial JS gzipped | ≤ 200KB |
| Initial page weight | ≤ 1.5MB |
| Lighthouse desktop / mobile | ≥ 90 / ≥ 80 |

---

## 8. Accessibility architecture

- `<MotionRoot>` provides `reducedMotion` to all children and applies a global CSS data attribute (`data-motion="reduce"`) so non-React libraries (GSAP, Lenis) can be disabled by selector.
- `<SmoothScroll>` disables itself entirely under reduced-motion, falling back to native scroll.
- `<Cursor>` mounts only on `(pointer: fine)` devices and restores native cursor under reduced-motion.
- Skip link is the first focusable element in `<Navigation>`.
- All interactive elements have visible focus rings (orange halo, see `DESIGN_SYSTEM.md` §5).
- Keyboard users get the same content; `<MagneticButton>` still works on Enter / Space.
- Color is never the sole indicator of state.

---

## 9. Build, deploy, environments

### 9.1 Environments

| Env | URL | Branch | Notes |
|---|---|---|---|
| Local | `localhost:3000` | any | `.env.local` |
| Preview | `apar-<hash>.vercel.app` | feature/* | One per PR |
| Production | `apar.com` | `main` | Vercel production |

### 9.2 Build pipeline

```
push to feature/* ──► Vercel preview build
                     │
                     ├─ pnpm install
                     ├─ pnpm typecheck
                     ├─ pnpm lint
                     ├─ pnpm test (Vitest unit)
                     ├─ next build (static export)
                     ├─ playwright (smoke + reduced-motion)
                     └─ lighthouse-ci (budget enforcement)
```

Failed budgets fail the PR. No exceptions on the home page LCP/INP/CLS.

### 9.3 Env vars

`lib/env.ts` validates `process.env` with zod and exports a typed `env` object. All env consumers import from this module — never `process.env.*` inline.

```ts
import { z } from "zod";
const schema = z.object({
  NEXT_PUBLIC_SITE_URL: z.string().url(),
  NEXT_PUBLIC_ANALYTICS_DOMAIN: z.string().optional(),
});
export const env = schema.parse({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  NEXT_PUBLIC_ANALYTICS_DOMAIN: process.env.NEXT_PUBLIC_ANALYTICS_DOMAIN,
});
```

---

## 10. Open architectural decisions (paired with DESIGN_SYSTEM open decisions)

1. **State of the projects filter URL.** Do we mirror the active category in the URL (`?category=ai`) for shareable links? Default: **yes**, with `useSearchParams` + `router.replace`. Confirm.
2. **Project detail rendering.** Static-only, or static + on-demand-revalidation for late content fixes? Default: **static-only for v1**.
3. **Analytics provider.** Vercel Analytics (zero-config, free) vs. Plausible (self-host or paid)? Default: **Vercel Analytics**.
4. **A-letter logo asset.** GIF (specified) is the simplest; SVG + Lottie would be smaller and crisper. Default: **GIF as specified, but build the navigation logo as a React component (`<LogoA />`) wrapping `next/image` so we can swap to Lottie later without touching consumers.**
5. **Content schema versioning.** Once we ship, additions to `Project` should be optional. Removals should be marked deprecated for one release before deletion. Codified by tests.

---

## 11. What this architecture explicitly rejects

- **Global state libraries** (Zustand, Redux). Too little cross-cutting state to justify the bundle.
- **Per-route Canvas** as a default. WebGL is signature, not ambient.
- **Server-driven smooth scroll** (CSS `scroll-behavior: smooth`). It's not smooth enough on long pages and ignores momentum.
- **A "components" barrel index.** Slows go-to-definition and hurts tree-shaking.
- **CSS-in-JS runtime libraries.** Tailwind + CSS variables are sufficient and runtime-free.
- **Implicit content types.** Every JSON file is validated by a zod schema in `lib/content/*` at boot.

---

## 12. Where to go from here

1. Scaffold `next` app with the folder layout in `FOLDER_STRUCTURE.md`.
2. Drop in the design tokens (`styles/tokens.css`, `tailwind.config.ts`) per `DESIGN_SYSTEM.md`.
3. Build the layout shell first: `<MotionRoot>`, `<SmoothScroll>`, `<Cursor>`, `<Navigation>`, `<Footer>`, `<PageTransition>`. Verify with a stub home page.
4. Build the ui primitives in `components/ui/`.
5. Build animations in `components/animations/`.
6. Build sections one at a time, top-down through the home page.
7. Build the Three.js signature scene (`CurlTubesScene`).
8. Wire content (`lib/content/*` over `projects.json`).
9. Build the projects index + detail pages.
10. About/contact pages.
11. QA pass against `PERFORMANCE_REPORT.md` and `TESTING_CHECKLIST.md`.

Begin once the **open decisions in §10** and `DESIGN_SYSTEM.md §14` are resolved.
