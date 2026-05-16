# FOLDER_STRUCTURE.md

> Complete directory layout for the Apar Next.js 14 website. Every folder has a single, predictable purpose; every file has a predictable name.

**Stack assumed.** Next.js 14 (App Router) · TypeScript (strict) · Tailwind CSS · Framer Motion · Three.js + `@react-three/fiber` · Lenis · GSAP (ScrollTrigger, SplitText).

**Companion docs.** Read alongside `DESIGN_SYSTEM.md`, `ANIMATION_PATTERNS.md`, `CODE_EXAMPLES.md`, `ARCHITECTURE_PLAN.md`, `COMPONENT_INVENTORY.md`, and `TYPESCRIPT_TYPES.ts`.

---

## 1. Top-level tree

```
apar-website/
├── app/                          Next.js routes (App Router)
├── components/                   Reusable React components
├── hooks/                        Custom React hooks
├── lib/                          Framework-agnostic utilities
├── three/                        Three.js scenes, shaders, materials
├── animations/                   Motion presets, variants, easings
├── content/                      Static content (JSON)
├── types/                        Shared TypeScript types
├── styles/                       Global CSS, tokens, Tailwind layer additions
├── public/                       Static assets served at site root
├── docs/                         Agent outputs and design references
├── scripts/                      One-off Node scripts (codegen, content build)
├── tests/                        Playwright + Vitest tests
├── .eslintrc.cjs
├── .prettierrc
├── .gitignore
├── next.config.mjs
├── postcss.config.mjs
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

---

## 2. `app/` — routes and layouts

App Router. Each route is a folder; a route is built from `page.tsx` + optional `layout.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`, `template.tsx`.

```
app/
├── layout.tsx                    Root layout — HTML, providers, fonts, Cursor, SmoothScroll
├── template.tsx                  Per-navigation remount wrapper (PageTransition lives here)
├── page.tsx                      Home (/)
├── loading.tsx                   Global loading state
├── error.tsx                     Global error boundary
├── not-found.tsx                 404
├── opengraph-image.tsx           Dynamic OG image (root)
├── icon.tsx                      Favicon (animated A served as static fallback)
├── manifest.ts                   PWA manifest
├── robots.ts
├── sitemap.ts
│
├── (marketing)/                  Route group — shares layout, no URL segment
│   ├── layout.tsx                Marketing-specific chrome (Nav, Footer)
│   │
│   ├── projects/
│   │   ├── page.tsx              Projects gallery (/projects)
│   │   ├── loading.tsx
│   │   ├── opengraph-image.tsx
│   │   └── [slug]/
│   │       ├── page.tsx          Project detail (/projects/[slug])
│   │       ├── loading.tsx
│   │       ├── error.tsx
│   │       └── opengraph-image.tsx
│   │
│   ├── about/
│   │   └── page.tsx              About (/about)
│   │
│   └── contact/
│       └── page.tsx              Contact (/contact) — optional
│
└── api/
    └── revalidate/route.ts       On-demand ISR revalidation (if/when CMS lands)
```

**Why a `(marketing)` route group?** It lets us scope a layout (Nav + Footer + Cursor) to public marketing pages while keeping `app/api/*` and any future authenticated routes free of that chrome. The parentheses mean the segment does not appear in the URL.

**Why `template.tsx` at root?** Templates re-mount on each navigation, which is what we need for `<PageTransition>` to play its enter animation cleanly. The root `layout.tsx` persists across navigation (good for `<SmoothScroll>` and `<Cursor>`).

---

## 3. `components/` — reusable React components

Five buckets, organized by **what the component is**, not what page it appears on.

```
components/
├── layout/                       Site chrome (one instance per page)
│   ├── Navigation.tsx
│   ├── Footer.tsx
│   ├── PageTransition.tsx
│   ├── Cursor.tsx
│   └── SmoothScroll.tsx
│
├── sections/                     Page-level blocks; compose into pages
│   ├── Hero.tsx
│   ├── ServicesGrid.tsx
│   ├── FeaturedProjects.tsx
│   ├── ProcessSteps.tsx
│   ├── HorizontalShowcase.tsx
│   ├── StatsRow.tsx
│   ├── Marquee.tsx
│   ├── CallToAction.tsx
│   ├── ProjectHero.tsx           Project detail hero
│   ├── ProjectGallery.tsx        Project detail image grid
│   ├── ProjectMetrics.tsx        Project detail stat row
│   ├── RelatedProjects.tsx
│   └── AboutTeam.tsx
│
├── ui/                           Design-system primitives
│   ├── Button.tsx
│   ├── MagneticButton.tsx
│   ├── Link.tsx
│   ├── Tag.tsx
│   ├── Eyebrow.tsx
│   ├── Heading.tsx               Polymorphic h1–h6
│   ├── Prose.tsx                 Body copy container
│   ├── Container.tsx             Grid container
│   ├── Divider.tsx
│   ├── Counter.tsx
│   ├── Scramble.tsx
│   ├── Image.tsx                 next/image wrapper with reveal
│   └── VisuallyHidden.tsx
│
├── animations/                   Motion-only components (no business meaning)
│   ├── MaskReveal.tsx
│   ├── SplitText.tsx
│   ├── FadeIn.tsx
│   ├── ParallaxLayer.tsx
│   ├── HorizontalPin.tsx
│   ├── ClipReveal.tsx
│   ├── StaggerChildren.tsx
│   └── FooterPeel.tsx
│
└── projects/                     Project-domain composites
    ├── ProjectCard.tsx
    ├── ProjectCardGrid.tsx
    ├── ProjectFilter.tsx
    ├── ProjectTagList.tsx
    └── ProjectImage.tsx          Hover-distortion variant
```

**Rules of the road.**

- A component lives in `layout/` only if there's exactly one per page (Nav, Footer, Cursor).
- `sections/` is for "blocks of a page" — anything that's directly composed into `app/.../page.tsx`.
- `ui/` is the design-system primitive layer. No business logic. Reusable across any page.
- `animations/` exists so motion logic can be reused; these never render domain content themselves.
- `projects/` is the only domain-specific bucket. If new domains appear (e.g., `careers/`), give them their own sibling.

---

## 4. `three/` — WebGL scenes and shader code

Three.js code is loud and stateful. Keeping it isolated makes the rest of the tree easier to read.

```
three/
├── Canvas.tsx                    Lazy-mounted Canvas wrapper (IntersectionObserver)
├── scenes/
│   ├── CurlTubesScene.tsx        Signature line/tube system
│   ├── HeroScene.tsx             Hero page WebGL composition
│   └── DistortPlane.tsx          Image distortion plane
├── materials/
│   ├── CurlTubeMaterial.ts       shaderMaterial factory
│   └── DistortMaterial.ts
├── shaders/
│   ├── curlTube.vert.glsl
│   ├── curlTube.frag.glsl
│   ├── distort.vert.glsl
│   └── distort.frag.glsl
├── geometry/
│   └── curlPath.ts               CatmullRom curve generator
└── postprocessing/
    └── bloom.ts                  Postprocessing chain (deferred until needed)
```

**Loading rule.** `three/` is always dynamically imported (`next/dynamic` with `ssr: false`) by the consumer in `components/sections/` or `components/animations/`. Never imported at module-top in a server component.

---

## 5. `animations/` — motion presets

Framework-agnostic motion configuration. Imported by Framer Motion components and GSAP timelines alike.

```
animations/
├── easings.ts                    cubic-bezier tuples + GSAP string names
├── durations.ts                  duration tokens (ms)
├── variants/
│   ├── text.ts                   line/word/character variants
│   ├── card.ts                   card hover + scroll-in
│   ├── pageTransition.ts
│   └── stagger.ts
├── presets/
│   ├── revealOnScroll.ts
│   ├── magnetic.ts
│   └── parallax.ts
└── motion.config.ts              LazyMotion features, MotionConfig defaults
```

---

## 6. `hooks/` — custom React hooks

```
hooks/
├── useScrollAnimation.ts         Generic ScrollTrigger wrapper
├── useInView.ts                  IntersectionObserver with margin / once options
├── useWindowSize.ts              Throttled resize observer
├── useMediaQuery.ts
├── usePrefersReducedMotion.ts
├── useLenis.ts                   Access to the singleton Lenis instance
├── useMagnetic.ts                Magnetic-hover behavior
├── useCursor.ts                  Imperatively set cursor mode (`default | hover | label`)
├── useScramble.ts
├── useParallax.ts
└── useIsomorphicLayoutEffect.ts
```

**Rule.** A hook earns its place by being used in **≥2 components**. One-off effects stay inside the consumer.

---

## 7. `lib/` — framework-agnostic utilities

Pure functions and small clients. No React, no DOM, no Three.js. Safe to import anywhere — including server components.

```
lib/
├── cn.ts                         clsx + tailwind-merge wrapper
├── slugify.ts
├── format.ts                     date, number, currency formatters
├── seo.ts                        OpenGraph + meta builders
├── env.ts                        zod-validated process.env loader
├── analytics.ts                  Plausible / Vercel Analytics wrapper
├── content/
│   ├── getProjects.ts            Reads /content/projects.json
│   ├── getProject.ts             Single project by slug
│   ├── getFeaturedProjects.ts
│   ├── getServices.ts
│   └── getTeam.ts
└── constants/
    ├── routes.ts
    ├── socials.ts
    └── services.ts               4 service categories: branding | marketing | digital | ai
```

---

## 8. `content/` — static content

Plain JSON, version-controlled. Editable by non-developers; loaded via `lib/content/*`.

```
content/
├── projects.json                 All projects (see Project type)
├── services.json                 4 service categories with copy
├── team.json
├── testimonials.json
└── site.json                     Site-wide copy: footer, contact, social links
```

If/when content moves to a CMS (Sanity, Contentful, Payload), only `lib/content/*` changes — the rest of the app continues to call `getProjects()` / `getProject(slug)` exactly the same way.

---

## 9. `types/` — shared TypeScript types

```
types/
├── index.ts                      Re-exports all named types
├── project.ts                    Project, ProjectCategory, ProjectMetrics, ProjectImage
├── service.ts                    Service, ServiceKey
├── animation.ts                  AnimationConfig, Easing, Duration, Stagger
├── content.ts                    SiteConfig, Testimonial, TeamMember
├── components.ts                 Shared prop helpers (PolymorphicProps, etc.)
└── three.ts                      WebGL-related types
```

`tsconfig.json` paths alias makes everything importable as `@/types/project`, `@/lib/cn`, etc.

---

## 10. `styles/` — global CSS

```
styles/
├── globals.css                   Tailwind layers + custom-properties / tokens
├── tokens.css                    Color + spacing + duration variables
├── typography.css                Font-faces, type recipes
└── reset.css                     Modern reset (Andy Bell-style)
```

`globals.css` imports `tokens.css`, `typography.css`, and `reset.css`, then declares Tailwind layers (`@tailwind base/components/utilities`).

---

## 11. `public/` — static assets

```
public/
├── favicon.ico
├── apple-touch-icon.png
├── og/
│   └── default.png               Fallback OG image
├── fonts/
│   ├── Inter-Variable.woff2
│   └── Display-Variable.woff2
├── images/
│   ├── projects/                 [slug]/cover.avif, gallery-01.avif, ...
│   ├── services/
│   └── team/
├── animations/
│   └── apar-a-animation.gif      Multilingual A-letter logo (≤500KB)
└── videos/
    └── reel.mp4                  Hero reel
```

---

## 12. `docs/` — agent outputs and design references

These live in the repo so future contributors (and Claude Code agents) can find them.

```
docs/
├── DESIGN_SYSTEM.md
├── ANIMATION_PATTERNS.md
├── CODE_EXAMPLES.md
├── PROJECT_METADATA.md
├── CONTENT_CHECKLIST.md
├── PERFORMANCE_REPORT.md
├── TESTING_CHECKLIST.md
└── architecture-blueprint/
    ├── FOLDER_STRUCTURE.md
    ├── ARCHITECTURE_PLAN.md
    ├── COMPONENT_INVENTORY.md
    └── TYPESCRIPT_TYPES.ts
```

---

## 13. `scripts/` — one-off node scripts

```
scripts/
├── generate-og-images.ts         Pre-render OG cards
├── optimize-images.ts            sharp-based AVIF/WebP pipeline
└── build-content-index.ts        Generates a content search index
```

---

## 14. `tests/` — automated tests

```
tests/
├── unit/                         Vitest unit tests, colocated by file: foo.test.ts
├── e2e/                          Playwright end-to-end
│   ├── home.spec.ts
│   ├── projects.spec.ts
│   └── reduced-motion.spec.ts
├── visual/                       Playwright + visual snapshots
└── setup/
    └── vitest.setup.ts
```

---

## 15. Path aliases (`tsconfig.json`)

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*":            ["./*"],
      "@/components/*": ["./components/*"],
      "@/hooks/*":      ["./hooks/*"],
      "@/lib/*":        ["./lib/*"],
      "@/three/*":      ["./three/*"],
      "@/animations/*": ["./animations/*"],
      "@/styles/*":     ["./styles/*"],
      "@/types/*":      ["./types/*"],
      "@/content/*":    ["./content/*"]
    }
  }
}
```

**Rule.** Never use relative imports across folders (`../../`). Always use the `@/...` alias.

---

## 16. File-naming conventions

| Kind | Convention | Example |
|---|---|---|
| React component | `PascalCase.tsx` | `ProjectCard.tsx` |
| React hook | `useCamelCase.ts` | `useScrollAnimation.ts` |
| Utility / module | `camelCase.ts` | `slugify.ts` |
| Type file | `kebab-case.ts` (singular) | `project.ts` |
| Constants file | `camelCase.ts` (plural names) | `routes.ts` |
| Test file | `*.test.ts` / `*.spec.ts` colocated or under `tests/` | `Button.test.tsx` |
| Shader | `name.[stage].glsl` | `curlTube.frag.glsl` |
| CSS | `kebab-case.css` | `typography.css` |
| Route file (App Router) | reserved names only | `page.tsx`, `layout.tsx`, `route.ts` |
| Dynamic route segment | `[paramName]` | `[slug]` |
| Route group | `(name)` | `(marketing)` |
| Private file (not a route) | `_underscore.tsx` | `_HeroVisual.tsx` |
| JSON content | `kebab-case.json` | `projects.json` |
| Image asset | `kebab-case-descriptive.ext` | `oryzo-cover.avif` |

**Component file structure.** One component per file. The file name and the default-exported component name must match. Co-locate styles (if any) and tests as siblings.

```
components/ui/Button.tsx
components/ui/Button.test.tsx       (optional)
```

**Barrels.** No `index.ts` barrels inside `components/*`. They harm tree-shaking and slow editor go-to-definition. The only barrel is `types/index.ts`.

**Server vs. client.** Default to **server components**. Add `"use client"` only when:
- The component uses hooks (`useState`, `useEffect`, refs).
- The component uses Framer Motion `motion.*` or GSAP / Three.js / Lenis.
- The component reads browser-only APIs (`window`, `IntersectionObserver`).

When in doubt, push the `"use client"` boundary **down the tree** — keep parents server, mark only the leaf interactive component as client.

---

## 17. Naming rules at a glance

- **Components** describe a noun: `ProjectCard`, `Hero`, `MagneticButton`.
- **Hooks** describe a verb-ish state: `useInView`, `useMagnetic`.
- **Utilities** describe an action: `slugify`, `formatDate`.
- **Types** describe a thing: `Project`, `AnimationConfig`, `Service`. No `I` prefix. No `Type` suffix.
- **Variants** are nouns: `pageTransition`, `staggerChildren`.
- **Constants** are SCREAMING_SNAKE_CASE inside files, but file names stay `camelCase`.

---

## 18. What goes where — quick lookup

| You need to add… | Put it in… |
|---|---|
| A new page route | `app/(marketing)/<route>/page.tsx` |
| A new design-system primitive (button, badge) | `components/ui/` |
| A new page section | `components/sections/` |
| A reusable motion component | `components/animations/` |
| A Three.js scene | `three/scenes/` |
| A new motion variant or easing | `animations/variants/` or `animations/easings.ts` |
| A new hook | `hooks/` (only if used ≥2 places) |
| A pure utility | `lib/` |
| Content / copy | `content/*.json` (then read via `lib/content/*`) |
| A shared type | `types/<domain>.ts` and re-export from `types/index.ts` |
| A static image / video | `public/images/` or `public/videos/` |
| A design / agent document | `docs/` |

---

## 19. What does **not** belong in this repo

- Build artifacts: `.next/`, `dist/`, `out/` — gitignored.
- Editor configs (`.idea/`, `.vscode/settings.json`) — gitignore; commit only shared workspace recommendations under `.vscode/extensions.json` and `.vscode/launch.json`.
- API keys, `.env.*` files — committed only as `.env.example`.
- Generated content (auto-built OG images) — emit to `public/og/generated/` which is gitignored.
- Per-developer scripts — `~/scripts/` on disk, not in repo.
