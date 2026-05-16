/**
 * TYPESCRIPT_TYPES.ts
 *
 * Single source of truth for Apar's website types. In the real project these
 * are split into `types/project.ts`, `types/service.ts`, etc., and re-exported
 * from `types/index.ts`. They are colocated here so this file can be read as
 * a self-contained reference.
 *
 * Conventions:
 *   - No `I` prefix on interfaces.
 *   - No `Type` suffix.
 *   - Prefer `interface` for object shapes that may be extended; use `type`
 *     for unions, intersections, and computed types.
 *   - Every public component prop type ends in `Props`.
 *   - Literal-string unions over enums; they're tree-shakeable and serialize
 *     cleanly through JSON content files.
 */

/* =========================================================================
 * 0. Primitives & shared helpers
 * ========================================================================= */

/** Branded URL string — communicates intent without runtime overhead. */
export type Url = string & { readonly __brand: "Url" };

/** Branded slug — kebab-case, validated at content-load time. */
export type Slug = string & { readonly __brand: "Slug" };

/** ISO 8601 date string. */
export type ISODate = string & { readonly __brand: "ISODate" };

/** A four-digit year. */
export type Year = number;

/** Polymorphic component prop helper: lets a UI primitive render as any element. */
export type PolymorphicProps<E extends React.ElementType, P> = P & {
  as?: E;
} & Omit<React.ComponentPropsWithoutRef<E>, keyof P | "as">;

/** Make selected keys required while the rest stay as authored. */
export type WithRequired<T, K extends keyof T> = T & Required<Pick<T, K>>;

/** Make selected keys optional. */
export type WithOptional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

/* =========================================================================
 * 1. Project
 * ========================================================================= */

export type ProjectCategory =
  | "branding"
  | "marketing"
  | "digital"
  | "ai";

export type ProjectDiscipline =
  | "concept"
  | "web"
  | "design"
  | "development"
  | "3d"
  | "animation"
  | "strategy"
  | "ai";

export interface ProjectImage {
  /** Absolute path under /public, or remote URL. */
  src: Url | string;
  alt: string;
  /** Natural width in pixels. Required for next/image without `fill`. */
  width: number;
  height: number;
  /** Optional low-quality placeholder data URL (LQIP). */
  blurDataURL?: string;
  /** `4:5` for portrait covers, `16:9` for inline, `21:9` for hero. */
  aspect?: "4:5" | "3:2" | "16:9" | "21:9" | "1:1";
  /** Optional caption shown beneath the image. */
  caption?: string;
}

export interface ProjectMetric {
  /** Short label, e.g. "Conversion uplift". */
  label: string;
  /** Display value, formatted as it should appear: "+45%", "3.2x", "1.4M". */
  value: string;
  /** Optional supporting copy beneath the metric. */
  detail?: string;
}

export interface ProjectClient {
  name: string;
  /** Logo asset; optional because some clients are NDA'd. */
  logo?: Url | string;
  /** Industry vertical, used for filtering. */
  industry?: string;
}

export interface ProjectAward {
  name: string;
  organization: string;
  year: Year;
  url?: Url;
}

export interface ProjectExternalLink {
  label: string;
  href: Url;
}

export interface Project {
  /** Stable identifier; used in URLs as `/projects/[slug]`. */
  slug: Slug;
  title: string;
  /** ≤ 140 chars — used in cards and meta descriptions. */
  description: string;
  /** Full case-study copy (markdown). */
  longDescription: string;

  category: ProjectCategory;
  disciplines: ProjectDiscipline[];
  tags: string[];

  year: Year;
  /** Published date for sorting & sitemap. */
  publishedAt: ISODate;

  client?: ProjectClient;
  metrics?: ProjectMetric[];
  awards?: ProjectAward[];

  /** Hero/cover image — required. */
  cover: ProjectImage;
  /** Gallery images shown in the detail page. */
  gallery: ProjectImage[];
  /** Optional showcase video. */
  video?: {
    src: Url | string;
    poster?: Url | string;
    /** Plays inline, muted, autoplay-friendly. */
    loop: boolean;
  };

  /** Manually curated related slugs; falls back to same-category if empty. */
  related?: Slug[];

  /** External links (live site, case study, press). */
  links?: ProjectExternalLink[];

  /** Whether to surface on the homepage featured rail. */
  featured: boolean;
  /** Visibility flag — hide WIP without deleting. */
  status: "draft" | "published" | "archived";

  /** Accent color override, if a project warrants a custom hue. Hex only. */
  accentColor?: `#${string}`;

  /** SEO overrides. Defaults compose from title/description if omitted. */
  seo?: {
    title?: string;
    description?: string;
    ogImage?: Url | string;
    noIndex?: boolean;
  };
}

/** Lighter shape used by cards, lists, and related-project rails. */
export type ProjectSummary = Pick<
  Project,
  | "slug"
  | "title"
  | "description"
  | "category"
  | "disciplines"
  | "tags"
  | "year"
  | "cover"
  | "featured"
  | "accentColor"
>;

/* =========================================================================
 * 2. Service
 * ========================================================================= */

/** Apar's four service pillars. Keep this list closed — adding a pillar
 *  requires a marketing decision, not a content update. */
export type ServiceKey = "branding" | "marketing" | "digital" | "ai";

export interface ServiceCapability {
  label: string;
  /** Short supporting sentence shown on expand. */
  description?: string;
}

export interface Service {
  key: ServiceKey;
  /** Display title, e.g. "Brand Identity". */
  title: string;
  /** Single-sentence pitch shown on cards. */
  tagline: string;
  /** Longer copy for the dedicated section / service page. */
  description: string;
  /** What we actually deliver under this pillar. */
  capabilities: ServiceCapability[];
  /** Slugs of relevant projects, used to populate the service section. */
  relatedProjects: Slug[];
  /** Icon identifier (resolved by `<Icon name="...">`). */
  icon: IconName;
  /** Accent color override; defaults to brand orange. */
  accentColor?: `#${string}`;
  /** Display order on the home grid. */
  order: number;
}

/* =========================================================================
 * 3. Site config, team, testimonials
 * ========================================================================= */

export interface SocialLink {
  platform: "twitter" | "linkedin" | "instagram" | "github" | "youtube" | "behance" | "dribbble";
  href: Url;
  label?: string;
}

export interface ContactInfo {
  email: string;
  /** Optional secondary email for new business. */
  newBusinessEmail?: string;
  phone?: string;
  /** Studio addresses, in display order. */
  locations: Array<{ city: string; country: string; address?: string }>;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  domain: string;
  ogImage: Url | string;
  socials: SocialLink[];
  contact: ContactInfo;
  /** Footer navigation columns. */
  footerLinks: Array<{ heading: string; items: Array<{ label: string; href: string }> }>;
}

export interface TeamMember {
  slug: Slug;
  name: string;
  role: string;
  bio: string;
  portrait: ProjectImage;
  socials?: SocialLink[];
  order: number;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  /** Optional related project. */
  projectSlug?: Slug;
}

/* =========================================================================
 * 4. Animation config
 * ========================================================================= */

/** Cubic-bezier control points expressed as a tuple — compatible with
 *  Framer Motion's `transition.ease` and CSS `cubic-bezier(...)`. */
export type CubicBezier = readonly [number, number, number, number];

/** Named easings used across the project. Values resolve to either a
 *  cubic-bezier tuple (Framer Motion) or a GSAP easing string (GSAP). */
export type EasingName =
  | "out"        // expo.out
  | "inOut"      // expo.inOut
  | "smooth"     // power2-ish out
  | "snap"       // power4.inOut
  | "back"       // slight overshoot
  | "linear";

export interface EasingPair {
  /** For Framer Motion. */
  cubic: CubicBezier;
  /** For GSAP. */
  gsap: string;
}

export type EasingMap = Readonly<Record<EasingName, EasingPair>>;

/** Duration tokens in milliseconds. */
export type DurationName = "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "hero";
export type DurationMap = Readonly<Record<DurationName, number>>;

/** Stagger tokens in seconds (Framer Motion uses seconds). */
export type StaggerName = "tight" | "default" | "loose" | "section";
export type StaggerMap = Readonly<Record<StaggerName, number>>;

/** A single, fully-described animation. Lives in `animations/variants/*`
 *  and `animations/presets/*`. Mirrors the catalog in ANIMATION_PATTERNS.md. */
export interface AnimationConfig {
  /** Stable identifier for the pattern (matches §number in patterns doc). */
  id: string;
  /** Human label for tooling / logs. */
  name: string;
  /** Pattern category. */
  type:
    | "entrance"
    | "scroll-trigger"
    | "scroll-bound"
    | "hover"
    | "persistent"
    | "transition"
    | "micro";
  /** What initiates the animation. */
  trigger:
    | "mount"
    | "fonts-ready"
    | "in-view"
    | "pointer-enter"
    | "pointer-leave"
    | "route-change"
    | "raf"
    | "scroll-velocity"
    | "scroll-progress";
  /** ms for time-based; "scrub" if tied to scroll position. */
  duration: number | "scrub";
  /** Named easing token. */
  easing: EasingName;
  /** Optional stagger between sibling elements (ms). */
  stagger?: number;
  /** Viewport entry threshold, only for `scroll-trigger`. */
  inViewThreshold?: number;
  /** Whether the animation should play only once per session. */
  once?: boolean;
  /** If true, the animation is paused when the user prefers reduced motion. */
  respectsReducedMotion: boolean;
  /** Optional notes, surfaced in dev-only overlays. */
  notes?: string;
}

/** Variant tuple used directly with Framer Motion. */
export interface MotionVariantPair<T = Record<string, unknown>> {
  hidden: T;
  show: T;
}

/* =========================================================================
 * 5. Layout & route context
 * ========================================================================= */

export type RouteName =
  | "home"
  | "projects"
  | "projectDetail"
  | "about"
  | "contact";

export interface RouteMeta {
  name: RouteName;
  path: string;
  /** Pre-baked metadata (title, description, OG); merged with per-page overrides. */
  defaultSeo: {
    title: string;
    description: string;
    ogImage?: Url | string;
  };
}

/* =========================================================================
 * 6. Component prop types
 *
 * Grouped by folder to match `components/`.
 * ========================================================================= */

/* ---------- layout ---------- */

export interface NavigationProps {
  /** Initial transparency (true over hero, becomes opaque on scroll). */
  transparentOnTop?: boolean;
  /** Show the contact CTA on the right side. */
  showContactCta?: boolean;
}

export interface FooterProps {
  /** When true, applies the scrubbed "peel" reveal. */
  peelOnScroll?: boolean;
}

export interface PageTransitionProps {
  children: React.ReactNode;
  /** Color of the wipe overlay. Defaults to brand orange. */
  overlayColor?: `#${string}`;
  /** Duration in ms for each half of the transition. */
  durationMs?: number;
}

export interface CursorProps {
  /** Color of the cursor dot. */
  color?: `#${string}`;
  /** Lerp factor (0–1). Lower = more delay/smoothing. Default 0.18. */
  lerpFactor?: number;
}

export interface SmoothScrollProps {
  /** Lenis duration option. Default 1.2. */
  duration?: number;
  /** Disable smooth scrolling entirely (useful for testing). */
  disabled?: boolean;
  children?: React.ReactNode;
}

/* ---------- sections ---------- */

export interface HeroProps {
  eyebrow?: string;
  /** Pre-split lines; each renders inside its own mask. */
  lines: string[];
  /** Optional accent words rendered in brand orange. Matched by exact substring. */
  accentWords?: string[];
  /** Supporting body copy beneath the headline. */
  body?: string;
  /** Primary call-to-action. */
  cta?: { label: string; href: string };
  /** When provided, renders the signature curly-tube WebGL scene behind text. */
  visual?: "curl-tubes" | "none";
}

export interface ServicesGridProps {
  services: Service[];
  /** Layout variant. `cards` is default; `editorial` is the lusion-style asymmetric layout. */
  layout?: "cards" | "editorial";
}

export interface FeaturedProjectsProps {
  /** Already filtered to featured + published. */
  projects: ProjectSummary[];
  /** Max number to render. */
  limit?: number;
  heading?: string;
  eyebrow?: string;
}

export interface ProcessStepsProps {
  steps: Array<{
    number: string; // "01", "02", …
    title: string;
    description: string;
  }>;
}

export interface HorizontalShowcaseProps {
  /** Each panel is full-viewport wide. */
  panels: Array<{ id: string; content: React.ReactNode }>;
  /** Total scroll distance multiplier of viewport height. Default 3. */
  scrollMultiplier?: number;
}

export interface StatsRowProps {
  stats: Array<{ label: string; value: number; suffix?: string; prefix?: string }>;
}

export interface MarqueeProps {
  children: React.ReactNode;
  /** Pixels per second. Default 40. */
  speed?: number;
  /** Pause animation on hover. Default true. */
  pauseOnHover?: boolean;
  /** Reverse direction. */
  reverse?: boolean;
}

export interface CallToActionProps {
  heading: string;
  body?: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
}

export interface ProjectHeroProps {
  project: Project;
}

export interface ProjectGalleryProps {
  images: ProjectImage[];
  /** Layout pattern for the gallery. */
  layout?: "stacked" | "two-column" | "masonry";
}

export interface ProjectMetricsProps {
  metrics: ProjectMetric[];
}

export interface RelatedProjectsProps {
  projects: ProjectSummary[];
}

/* ---------- ui ---------- */

export type ButtonVariant = "primary" | "ghost" | "link";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonOwnProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Render with magnetic-hover behavior. */
  magnetic?: boolean;
  /** Pending state shows a small inline indicator and disables the control. */
  pending?: boolean;
}
export type ButtonProps<E extends React.ElementType = "button"> =
  PolymorphicProps<E, ButtonOwnProps & { children: React.ReactNode }>;

export interface MagneticButtonProps extends Omit<ButtonOwnProps, "magnetic"> {
  /** 0–1; how strongly the button follows the pointer. Default 0.4. */
  strength?: number;
  /** Activation radius around the button center in px. Default 80. */
  radius?: number;
  children: React.ReactNode;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

export interface LinkOwnProps {
  /** Underline behavior. */
  underline?: "always" | "hover" | "none";
  /** Open external links in a new tab. Adds appropriate rel attrs. */
  external?: boolean;
}
export type LinkProps = PolymorphicProps<"a", LinkOwnProps & { children: React.ReactNode; href: string }>;

export interface TagProps {
  children: React.ReactNode;
  /** Filled tags use orange tint; default tags use a thin border. */
  variant?: "outline" | "filled";
}

export interface EyebrowProps {
  children: React.ReactNode;
}

export interface HeadingOwnProps {
  /** Visual size token, decoupled from semantic level. */
  size?: "display" | "h1" | "h2" | "h3" | "h4";
  /** Highlight matched substrings in orange. */
  accentWords?: string[];
}
export type HeadingProps<E extends React.ElementType = "h2"> =
  PolymorphicProps<E, HeadingOwnProps & { children: React.ReactNode }>;

export interface ProseProps {
  children: React.ReactNode;
  /** Constrains line length. Default 65ch. */
  maxWidth?: string;
}

export interface ContainerProps {
  children: React.ReactNode;
  /** Bleed to full viewport width. */
  bleed?: boolean;
  /** Override the standard max-width. */
  maxWidth?: number | string;
}

export interface DividerProps {
  /** Animate the line drawing in on scroll. */
  animate?: boolean;
  /** Optional label aligned to one end. */
  label?: string;
  align?: "left" | "right";
}

export interface CounterProps {
  to: number;
  /** Format function; defaults to `toLocaleString()`. */
  format?: (n: number) => string;
  /** ms; default 1600. */
  durationMs?: number;
}

export interface ScrambleProps {
  value: string;
  /** Trigger: on mount or when in view. Default in-view. */
  trigger?: "mount" | "in-view";
}

export interface ImageProps extends Omit<React.ComponentProps<"img">, "src" | "alt"> {
  src: Url | string;
  alt: string;
  width: number;
  height: number;
  /** Apply the clip-path reveal on entry. */
  reveal?: boolean;
  /** Aspect ratio class applied to wrapper. */
  aspect?: ProjectImage["aspect"];
  /** Eager-load the LCP image. */
  priority?: boolean;
}

/* ---------- animations ---------- */

export interface MaskRevealProps {
  children: React.ReactNode;
  /** ms. Default 900. */
  durationMs?: number;
  /** Easing token. Default "out". */
  easing?: EasingName;
  /** Stagger between children, in seconds. */
  stagger?: number;
  /** When true, play only once per session. Default true. */
  once?: boolean;
}

export interface SplitTextProps {
  children: string;
  /** Split granularity. */
  by?: "line" | "word" | "char";
  /** Stagger token. */
  stagger?: StaggerName;
  /** Trigger source. */
  trigger?: "mount" | "in-view";
}

export interface FadeInProps {
  children: React.ReactNode;
  /** Y offset in px the element starts at. Default 24. */
  fromY?: number;
  /** ms. Default 700. */
  durationMs?: number;
  /** Easing token. */
  easing?: EasingName;
  /** Delay in seconds. */
  delay?: number;
  /** Viewport margin for in-view detection. */
  viewportMargin?: string;
}

export interface ParallaxLayerProps {
  children: React.ReactNode;
  /** Negative values move slower than scroll, positive faster. */
  speed: number;
  /** Cap pixel offset. */
  maxOffsetPx?: number;
}

export interface HorizontalPinProps {
  children: React.ReactNode;
  /** Multiplier of viewport height. Default 3. */
  scrollMultiplier?: number;
}

export interface ClipRevealProps {
  children: React.ReactNode;
  /** Direction the clip retreats. */
  direction?: "top" | "bottom" | "left" | "right";
}

export interface StaggerChildrenProps {
  children: React.ReactNode;
  /** Stagger token. */
  stagger?: StaggerName;
  /** Viewport margin. */
  viewportMargin?: string;
}

export interface FooterPeelProps {
  children: React.ReactNode;
}

/* ---------- projects ---------- */

export interface ProjectCardProps {
  project: ProjectSummary;
  /** Layout variant. */
  variant?: "default" | "featured" | "compact";
  /** Card index within a grid (used to derive stagger). */
  index?: number;
}

export interface ProjectCardGridProps {
  projects: ProjectSummary[];
  /** Number of columns at desktop breakpoint. */
  columns?: 1 | 2 | 3 | 4;
}

export interface ProjectFilterProps {
  categories: ProjectCategory[];
  active: ProjectCategory | "all";
  onChange: (next: ProjectCategory | "all") => void;
}

export interface ProjectTagListProps {
  tags: string[];
  /** Max number of tags rendered before "+N more". */
  max?: number;
}

export interface ProjectImageProps {
  image: ProjectImage;
  /** Apply hover distortion shader. */
  distort?: boolean;
  /** Eager-load. */
  priority?: boolean;
}

/* =========================================================================
 * 7. Three.js / WebGL types
 * ========================================================================= */

export interface SceneProps {
  /** Pause render loop when offscreen. */
  pauseWhenHidden?: boolean;
  /** Cap device pixel ratio. */
  dprCap?: number;
  /** Background color of the canvas; null for transparent. */
  background?: `#${string}` | null;
  /** Reduce geometry detail (mobile). */
  lowDetail?: boolean;
  children?: React.ReactNode;
}

export interface CurlTubesProps {
  /** Number of tubes. */
  count?: number;
  /** Brand-tinted glow color. */
  color?: `#${string}`;
  /** Animation speed multiplier. */
  speed?: number;
  /** Light-scattering anisotropy `g`. Range 0–1; default 0.7. */
  anisotropy?: number;
  /** Reduce tube radial segments on mobile. */
  radialSegments?: number;
}

export interface DistortPlaneProps {
  texture: string | Url;
  /** Max UV distortion amount on hover. Default 0.15. */
  maxDistortion?: number;
}

/* =========================================================================
 * 8. Context / providers
 * ========================================================================= */

export type CursorMode = "default" | "hover" | "label";

export interface CursorContextValue {
  mode: CursorMode;
  label?: string;
  setMode: (mode: CursorMode, label?: string) => void;
}

export interface MotionContextValue {
  reducedMotion: boolean;
  /** Globally pause non-essential motion (debug / focus mode). */
  paused: boolean;
  togglePaused: () => void;
}

/* =========================================================================
 * 9. Icon registry
 * ========================================================================= */

/** All icon names allowed by the `<Icon>` component. Keep this list closed —
 *  adding an icon requires adding both the SVG asset and the name here. */
export type IconName =
  | "arrow-right"
  | "arrow-up-right"
  | "chevron-down"
  | "close"
  | "menu"
  | "play"
  | "mute"
  | "branding"
  | "marketing"
  | "digital"
  | "ai"
  | "plus";

/* =========================================================================
 * 10. Data-loader contracts
 *
 * These describe what `lib/content/*` returns. They're declared here so that
 * a future CMS swap can be type-checked against the existing call sites.
 * ========================================================================= */

export interface ContentRepository {
  getAllProjects(): Promise<Project[]>;
  getProjectBySlug(slug: Slug): Promise<Project | null>;
  getFeaturedProjects(limit?: number): Promise<ProjectSummary[]>;
  getProjectsByCategory(category: ProjectCategory): Promise<ProjectSummary[]>;
  getRelatedProjects(slug: Slug, limit?: number): Promise<ProjectSummary[]>;

  getServices(): Promise<Service[]>;
  getService(key: ServiceKey): Promise<Service | null>;

  getTeam(): Promise<TeamMember[]>;
  getTestimonials(projectSlug?: Slug): Promise<Testimonial[]>;
  getSiteConfig(): Promise<SiteConfig>;
}

/* =========================================================================
 * 11. Page-level data shapes
 * ========================================================================= */

export interface HomePageData {
  hero: {
    eyebrow?: string;
    lines: string[];
    accentWords?: string[];
    body?: string;
    cta?: { label: string; href: string };
  };
  services: Service[];
  featuredProjects: ProjectSummary[];
  testimonials: Testimonial[];
}

export interface ProjectsIndexPageData {
  projects: ProjectSummary[];
  categories: ProjectCategory[];
}

export interface ProjectDetailPageData {
  project: Project;
  related: ProjectSummary[];
}

export interface AboutPageData {
  team: TeamMember[];
  testimonials: Testimonial[];
}

/* =========================================================================
 * 12. Re-exports
 *
 * In the real project, types are split across files under types/ and this
 * `index.ts` style barrel re-exports them. The names below are stable and
 * SHOULD NOT be renamed without a project-wide search/replace plan.
 * ========================================================================= */

// (Nothing to re-export here — every type above is already exported.)
