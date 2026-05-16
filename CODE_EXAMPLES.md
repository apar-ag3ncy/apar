# CODE_EXAMPLES.md

> Production-ready code snippets for every pattern in `ANIMATION_PATTERNS.md`. Each section pairs **Framer Motion**, **Three.js** (when applicable), and a **CSS-only fallback**, with performance notes.

**Assumed stack.** Next.js (App Router) + React + TypeScript + Framer Motion 11+ + GSAP 3.12+ (with ScrollTrigger) + Three.js 0.160+ + `@react-three/fiber` + `@studio-freight/lenis`.

---

## Conventions used

```ts
// Standard easings reused throughout
export const ease = {
  out:    [0.16, 1, 0.3, 1],     // expo.out — primary
  inOut:  [0.87, 0, 0.13, 1],    // expo.inOut
  smooth: [0.25, 0.1, 0.25, 1],  // power2-ish out
  spring: { type: "spring", stiffness: 260, damping: 28 }
} as const;
```

```css
:root {
  --ease-out:    cubic-bezier(0.16, 1, 0.3, 1);
  --ease-inOut:  cubic-bezier(0.87, 0, 0.13, 1);
  --ease-smooth: cubic-bezier(0.25, 0.1, 0.25, 1);
  --orange: #FF6B35;
}
```

---

## 1. Hero entrance — masked text reveal

**Framer Motion**

```tsx
import { motion } from "framer-motion";

const line = {
  hidden: { y: "110%", skewY: 4 },
  show:   { y: "0%",   skewY: 0,
            transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } }
};

export function Hero({ lines }: { lines: string[] }) {
  return (
    <h1 className="hero">
      {lines.map((text, i) => (
        <span key={i} className="line-mask">
          <motion.span
            className="line"
            variants={line}
            initial="hidden"
            animate="show"
            transition={{ delay: i * 0.06 }}
          >
            {text}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}
```

```css
.line-mask { display: block; overflow: hidden; }
.line      { display: block; will-change: transform; }
```

**CSS-only fallback**

```css
@keyframes line-reveal {
  from { transform: translateY(110%) skewY(4deg); }
  to   { transform: translateY(0)    skewY(0); }
}
.line { animation: line-reveal 0.9s var(--ease-out) both; }
.line:nth-child(2) { animation-delay: 0.06s; }
.line:nth-child(3) { animation-delay: 0.12s; }
```

**Performance.** Wait for `document.fonts.ready` before mounting; otherwise layout shifts mid-animation produce a "snap". Apply `will-change: transform` only on the animating element, and unset it on `onAnimationComplete`.

---

## 2. Scroll cue — persistent pulse

**CSS-only (best fit)**

```css
.scroll-cue {
  width: 1px;
  height: 32px;
  background: currentColor;
  transform-origin: top;
  animation: cue-pulse 1.8s var(--ease-smooth) infinite;
}
@keyframes cue-pulse {
  0%   { transform: scaleY(0); transform-origin: top; }
  45%  { transform: scaleY(1); transform-origin: top; }
  55%  { transform: scaleY(1); transform-origin: bottom; }
  100% { transform: scaleY(0); transform-origin: bottom; }
}
```

Auto-hide on scroll:

```tsx
const [hide, setHide] = useState(false);
useEffect(() => {
  const onScroll = () => window.scrollY > 100 && setHide(true);
  window.addEventListener("scroll", onScroll, { passive: true, once: true });
  return () => window.removeEventListener("scroll", onScroll);
}, []);
```

---

## 3. Curly noise tubes (Three.js, signature line)

**Component (R3F)**

```tsx
"use client";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { shaderMaterial } from "@react-three/drei";
import { extend } from "@react-three/fiber";

const CurlMaterial = shaderMaterial(
  { uTime: 0, uColor: new THREE.Color("#FF6B35"), uAniso: 0.7 },
  /* vertex */ `
    varying vec3 vNormal;
    varying vec3 vView;
    void main() {
      vNormal = normalize(normalMatrix * normal);
      vec4 mv = modelViewMatrix * vec4(position, 1.0);
      vView = normalize(-mv.xyz);
      gl_Position = projectionMatrix * mv;
    }`,
  /* fragment */ `
    uniform vec3 uColor;
    uniform float uAniso;
    varying vec3 vNormal;
    varying vec3 vView;
    void main() {
      float fres = pow(1.0 - max(dot(vNormal, vView), 0.0), 2.0);
      float scatter = mix(1.0 - uAniso, 1.0, fres);
      gl_FragColor = vec4(uColor * scatter, 0.85);
    }`
);
extend({ CurlMaterial });

function buildCurl(points: number, length: number, seed: number) {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i < points; i++) {
    const t = i / (points - 1);
    pts.push(new THREE.Vector3(
      Math.sin(t * Math.PI * 2 + seed) * 1.4,
      (t - 0.5) * length,
      Math.cos(t * Math.PI * 3 + seed) * 1.2
    ));
  }
  return new THREE.CatmullRomCurve3(pts, false, "catmullrom", 0.5);
}

export function CurlTubes({ count = 6 }) {
  const refs = useRef<THREE.Mesh[]>([]);
  const curves = useMemo(
    () => Array.from({ length: count }, (_, i) =>
      new THREE.TubeGeometry(buildCurl(80, 6, i * 1.7), 200, 0.04, 16, false)
    ),
    [count]
  );
  useFrame((state) => {
    const t = state.clock.getElapsedTime() * 0.12;
    refs.current.forEach((m, i) => {
      if (!m) return;
      m.rotation.y = t + i * 0.4;
      m.rotation.z = Math.sin(t + i) * 0.15;
    });
  });
  return (
    <>
      {curves.map((geo, i) => (
        <mesh key={i} geometry={geo} ref={(el) => { if (el) refs.current[i] = el; }}>
          {/* @ts-ignore */}
          <curlMaterial transparent uTime={0} />
        </mesh>
      ))}
    </>
  );
}
```

**Performance.**

- Cap DPR: `<Canvas dpr={[1, 1.5]}>` — going higher costs heavily on retina with no perceptual gain on translucent geometry.
- Build geometry once (`useMemo`); update **uniforms**, not buffers.
- `radialSegments: 8` on mobile, `16` on desktop — detect once at mount.
- Render at `frameloop="demand"` if the scene is static and only animate uniforms; here we need `"always"`.
- Disable entirely when `prefers-reduced-motion: reduce` — replace with a static SVG.

---

## 4. Scroll-triggered section headline reveal

**GSAP + ScrollTrigger (preferred for scroll work)**

```tsx
"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import SplitType from "split-type";
gsap.registerPlugin(ScrollTrigger);

export function SectionHeadline({ children }: { children: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const split = new SplitType(ref.current, { types: "lines, words" });
    gsap.set(split.words, { yPercent: 110, skewY: 4 });
    const tl = gsap.to(split.words, {
      yPercent: 0, skewY: 0,
      duration: 0.9, ease: "power3.out",
      stagger: 0.04,
      scrollTrigger: { trigger: ref.current, start: "top 75%", toggleActions: "play none none none" }
    });
    return () => { tl.scrollTrigger?.kill(); split.revert(); };
  }, []);
  return <h2 ref={ref} className="section-headline">{children}</h2>;
}
```

```css
.section-headline .line { overflow: hidden; }
.section-headline .word { display: inline-block; }
```

**Framer Motion alternative**

```tsx
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export function Headline({ words }: { words: string[] }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -25% 0px" });
  return (
    <h2 ref={ref}>
      {words.map((w, i) => (
        <span key={i} style={{ display: "inline-block", overflow: "hidden" }}>
          <motion.span
            initial={{ y: "110%", skewY: 4 }}
            animate={inView ? { y: 0, skewY: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: i * 0.04 }}
            style={{ display: "inline-block" }}
          >{w}&nbsp;</motion.span>
        </span>
      ))}
    </h2>
  );
}
```

---

## 5. Project card hover — image zoom + tag slide

**Framer Motion**

```tsx
import { motion } from "framer-motion";

export function ProjectCard({ title, image, tags }: any) {
  return (
    <motion.a className="card" initial="rest" whileHover="hover" animate="rest">
      <div className="card-image-mask">
        <motion.img
          src={image}
          variants={{ rest: { scale: 1 }, hover: { scale: 1.06 } }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
      <h3>{title}</h3>
      <motion.ul className="tags" variants={{ hover: {}, rest: {} }}>
        {tags.map((t: string, i: number) => (
          <motion.li
            key={t}
            variants={{
              rest:  { y: 8, opacity: 0.6 },
              hover: { y: 0, opacity: 1 }
            }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: i * 0.04 }}
          >{t}</motion.li>
        ))}
      </motion.ul>
    </motion.a>
  );
}
```

```css
.card-image-mask { overflow: hidden; aspect-ratio: 4 / 5; }
.card-image-mask img { width: 100%; height: 100%; object-fit: cover; }
.card h3 { position: relative; }
.card h3::after {
  content: ""; position: absolute; left: 0; bottom: -4px;
  width: 100%; height: 1px; background: currentColor;
  transform: scaleX(0); transform-origin: left;
  transition: transform 0.5s var(--ease-out) 0.2s;
}
.card:hover h3::after { transform: scaleX(1); }
```

---

## 6. Project card scroll-in (staggered grid)

**Framer Motion**

```tsx
const grid = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const item = {
  hidden: { y: 60, opacity: 0 },
  show:   { y: 0,  opacity: 1, transition: { duration: 1.0, ease: [0.16, 1, 0.3, 1] } }
};

export function CardGrid({ children }: any) {
  return (
    <motion.div className="grid"
      variants={grid}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
    >
      {children.map((c: any, i: number) => (
        <motion.div key={i} variants={item}>{c}</motion.div>
      ))}
    </motion.div>
  );
}
```

---

## 7. Image clip-path reveal

**CSS-only (uses `view-timeline`, modern browsers)**

```css
@supports (animation-timeline: view()) {
  .clip-reveal {
    clip-path: inset(0 0 100% 0);
    animation: clip-in linear both;
    animation-timeline: view();
    animation-range: entry 0% entry 60%;
  }
  @keyframes clip-in { to { clip-path: inset(0); } }
}
```

**Framer Motion fallback**

```tsx
<motion.div
  initial={{ clipPath: "inset(0 0 100% 0)" }}
  whileInView={{ clipPath: "inset(0 0 0 0)" }}
  viewport={{ once: true, margin: "0px 0px -10% 0px" }}
  transition={{ duration: 1.1, ease: [0.87, 0, 0.13, 1] }}
>
  <motion.img
    src={src}
    initial={{ scale: 1.08 }}
    whileInView={{ scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
  />
</motion.div>
```

---

## 8. Horizontal pinned scroll

**GSAP (best tool for this)**

```tsx
"use client";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

export function HorizontalPin({ children }: any) {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (!wrap.current || !track.current) return;
    const ctx = gsap.context(() => {
      const distance = track.current!.scrollWidth - window.innerWidth;
      gsap.to(track.current, {
        x: -distance,
        ease: "none",
        scrollTrigger: {
          trigger: wrap.current,
          start: "top top",
          end: () => `+=${distance}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true
        }
      });
    }, wrap);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={wrap} className="horiz-pin">
      <div ref={track} className="horiz-track">{children}</div>
    </section>
  );
}
```

```css
.horiz-pin { height: 100vh; overflow: hidden; }
.horiz-track { display: flex; height: 100%; will-change: transform; }
.horiz-track > * { flex: 0 0 100vw; height: 100%; }
```

**Performance.** Use `invalidateOnRefresh` so the distance recalculates on resize. Avoid combining with Lenis's `wrapper` option here — pinned panels and smooth-scroll containers conflict. Use Lenis's `__refreshScroll` after ScrollTrigger refreshes.

---

## 9. Page transition — overlay wipe

**Framer Motion (Next.js App Router)**

```tsx
"use client";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";

export function PageTransition({ children }: any) {
  const pathname = usePathname();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ clipPath: "inset(100% 0 0 0)" }}
        animate={{ clipPath: "inset(0 0 0 0)" }}
        exit={{    clipPath: "inset(0 0 100% 0)" }}
        transition={{ duration: 0.9, ease: [0.87, 0, 0.13, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
```

For a layered effect, also animate a full-bleed overlay:

```tsx
<motion.div
  className="route-overlay"
  initial={{ y: "100%" }}
  animate={{ y: "-100%" }}
  exit={{ y: "100%" }}
  transition={{ duration: 0.9, ease: [0.87, 0, 0.13, 1] }}
/>
```

```css
.route-overlay {
  position: fixed; inset: 0;
  background: var(--orange);
  z-index: 9999;
  pointer-events: none;
}
```

---

## 10. Custom cursor

```tsx
"use client";
import { useEffect, useRef } from "react";

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const pos    = useRef({ x: 0, y: 0 });
  const scale  = useRef(1);

  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    document.documentElement.style.cursor = "none";

    const onMove = (e: PointerEvent) => { target.current = { x: e.clientX, y: e.clientY }; };
    window.addEventListener("pointermove", onMove);

    const interactive = document.querySelectorAll('a, button, [data-cursor="hover"]');
    const onEnter = () => (scale.current = 2.4);
    const onLeave = () => (scale.current = 1);
    interactive.forEach(el => {
      el.addEventListener("pointerenter", onEnter);
      el.addEventListener("pointerleave", onLeave);
    });

    let rafId = 0;
    const tick = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.18;
      pos.current.y += (target.current.y - pos.current.y) * 0.18;
      if (dot.current) {
        dot.current.style.transform =
          `translate(${pos.current.x}px, ${pos.current.y}px) translate(-50%, -50%) scale(${scale.current})`;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      interactive.forEach(el => {
        el.removeEventListener("pointerenter", onEnter);
        el.removeEventListener("pointerleave", onLeave);
      });
      document.documentElement.style.cursor = "";
    };
  }, []);

  return <div ref={dot} className="cursor-dot" aria-hidden />;
}
```

```css
.cursor-dot {
  position: fixed; top: 0; left: 0;
  width: 10px; height: 10px;
  background: var(--orange);
  border-radius: 50%;
  pointer-events: none;
  z-index: 10000;
  transition: scale 0.26s var(--ease-out);
  mix-blend-mode: difference;
}
@media (pointer: coarse) { .cursor-dot { display: none; } }
```

**Performance.** Single rAF loop drives all cursor updates. Never set state per frame. `mix-blend-mode: difference` is GPU-accelerated; avoid filter-based effects.

---

## 11. Magnetic CTA hover

```tsx
"use client";
import { useRef } from "react";

export function MagneticButton({ children, strength = 0.4 }: any) {
  const ref = useRef<HTMLButtonElement>(null);
  const onMove = (e: React.PointerEvent) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * strength;
    const y = (e.clientY - (r.top + r.height / 2)) * strength;
    el.style.transform = `translate(${x}px, ${y}px)`;
  };
  const onLeave = () => {
    const el = ref.current; if (!el) return;
    el.style.transition = "transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)";
    el.style.transform = "translate(0, 0)";
    setTimeout(() => { if (el) el.style.transition = ""; }, 600);
  };
  return (
    <button ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} className="magnetic">
      {children}
    </button>
  );
}
```

---

## 12. Marquee / infinite text strip

```tsx
export function Marquee({ children, speed = 40 }: any) {
  return (
    <div className="marquee">
      <div className="marquee-track" style={{ animationDuration: `${(1000 / speed)}s` }}>
        <div className="marquee-row">{children}</div>
        <div className="marquee-row" aria-hidden>{children}</div>
      </div>
    </div>
  );
}
```

```css
.marquee { overflow: hidden; white-space: nowrap; }
.marquee-track { display: inline-flex; animation: scroll-x linear infinite; will-change: transform; }
.marquee-row   { padding-inline: 2rem; display: inline-flex; gap: 2rem; }
@keyframes scroll-x {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}
.marquee:hover .marquee-track { animation-play-state: paused; }
```

---

## 13. Text scramble

```tsx
"use client";
import { useEffect, useRef } from "react";

const CHARS = "!<>-_\\/[]{}—=+*^?#________";

export function Scramble({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    let frame = 0;
    const queue: { from: string; to: string; start: number; end: number; char?: string }[] = [];
    const from = "";
    for (let i = 0; i < value.length; i++) {
      const start = Math.floor(Math.random() * 40);
      const end   = start + Math.floor(Math.random() * 40);
      queue.push({ from: from[i] || "", to: value[i], start, end });
    }
    let rafId = 0;
    const tick = () => {
      let output = "";
      let done = 0;
      for (const q of queue) {
        if (frame >= q.end) { done++; output += q.to; }
        else if (frame >= q.start) {
          if (!q.char || Math.random() < 0.28) q.char = CHARS[Math.floor(Math.random() * CHARS.length)];
          output += q.char;
        } else output += q.from;
      }
      if (ref.current) ref.current.textContent = output;
      if (done < queue.length) { frame++; rafId = requestAnimationFrame(tick); }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [value]);
  return <span ref={ref} aria-label={value} />;
}
```

---

## 14. Section divider line draw

```tsx
<motion.hr
  className="divider"
  initial={{ scaleX: 0 }}
  whileInView={{ scaleX: 1 }}
  viewport={{ once: true, margin: "0px 0px -20% 0px" }}
  transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1] }}
  style={{ transformOrigin: "left" }}
/>
```

```css
.divider {
  border: 0;
  height: 1px;
  background: currentColor;
  opacity: 0.2;
  margin: 0;
}
```

---

## 15. Number counter

```tsx
"use client";
import { useInView, useMotionValue, useSpring, useTransform, motion } from "framer-motion";
import { useEffect, useRef } from "react";

export function Counter({ to }: { to: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { duration: 1600, bounce: 0 });
  const rounded = useTransform(spring, v => Math.round(v).toLocaleString());
  useEffect(() => { if (inView) mv.set(to); }, [inView, mv, to]);
  return <motion.span ref={ref}>{rounded}</motion.span>;
}
```

---

## 16. Image distortion shader on hover

**R3F**

```tsx
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { shaderMaterial } from "@react-three/drei";
import { extend } from "@react-three/fiber";
import { useRef, useState } from "react";

const DistortMaterial = shaderMaterial(
  { uTex: new THREE.Texture(), uTime: 0, uHover: 0, uPointer: new THREE.Vector2(0.5, 0.5) },
  `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,
  `
    uniform sampler2D uTex;
    uniform float uTime;
    uniform float uHover;
    uniform vec2  uPointer;
    varying vec2 vUv;
    // simple pseudo-noise
    float n(vec2 p) { return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
    void main() {
      vec2 uv = vUv;
      float d = distance(uv, uPointer);
      vec2 dir = normalize(uv - uPointer);
      float amt = uHover * 0.15 * smoothstep(0.5, 0.0, d);
      uv -= dir * amt;
      gl_FragColor = texture2D(uTex, uv);
    }`
);
extend({ DistortMaterial });

export function DistortImage({ src }: { src: string }) {
  const mat = useRef<any>(null);
  const [hover, setHover] = useState(0);
  const tex = useMemo(() => new THREE.TextureLoader().load(src), [src]);
  useFrame((state) => {
    if (!mat.current) return;
    mat.current.uHover += (hover - mat.current.uHover) * 0.1;
    mat.current.uTime = state.clock.getElapsedTime();
  });
  return (
    <mesh
      onPointerEnter={() => setHover(1)}
      onPointerLeave={() => setHover(0)}
      onPointerMove={(e) => mat.current && (mat.current.uPointer.set(e.uv!.x, e.uv!.y))}
    >
      <planeGeometry args={[1, 1.25, 32, 32]} />
      {/* @ts-ignore */}
      <distortMaterial ref={mat} uTex={tex} />
    </mesh>
  );
}
```

---

## 17. Scroll velocity → global tilt (Lenis)

```tsx
"use client";
import Lenis from "@studio-freight/lenis";
import { useEffect } from "react";

export function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.2, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    document.documentElement.style.setProperty("--scroll-skew", "0deg");
    let lerped = 0;
    lenis.on("scroll", ({ velocity }: any) => {
      lerped += (velocity * 0.02 - lerped) * 0.1;
      const clamped = Math.max(-2, Math.min(2, lerped));
      document.documentElement.style.setProperty("--scroll-skew", `${clamped}deg`);
    });
    const raf = (t: number) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);
  return null;
}
```

```css
.tilt-on-scroll { transform: skewY(var(--scroll-skew, 0deg)); will-change: transform; }
```

---

## 18. Footer peel (scrubbed)

```tsx
"use client";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

export function FooterPeel({ children }: any) {
  const ref = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(ref.current, { clipPath: "inset(0 0 100% 0)" },
        { clipPath: "inset(0)", ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom bottom", scrub: 1 }
        });
    });
    return () => ctx.revert();
  }, []);
  return <footer ref={ref}>{children}</footer>;
}
```

---

## Global performance checklist

1. **Lazy-mount WebGL.** Render `<Canvas>` only when its container scrolls into view (use `IntersectionObserver`). Tear it down when offscreen for sections that won't be revisited.
2. **One rAF, many subscribers.** Lenis + GSAP + custom cursor + WebGL should all consume the same animation frame. Drive GSAP's ticker from Lenis: `lenis.on('scroll', ScrollTrigger.update)` and `gsap.ticker.lagSmoothing(0)`.
3. **Cap DPR.** `Math.min(window.devicePixelRatio, 1.5)` everywhere a canvas exists.
4. **Avoid layout-thrash properties.** Animate `transform` and `opacity` only. Never animate `top`, `left`, `width`, `height`, `box-shadow`.
5. **`will-change` discipline.** Apply per element during the active animation window, then remove. Permanent `will-change: transform` on many elements causes memory pressure.
6. **`prefers-reduced-motion` switch.** A top-level `MotionConfig` (Framer Motion) and a CSS `:root[data-motion="reduce"]` selector can disable transitions globally.
7. **Pre-warm fonts.** Use `font-display: swap` plus `<link rel="preload" as="font">` for hero typefaces.
8. **Image sizing.** Use `next/image` with explicit `sizes`. Decode `priority` only for hero. Lazy-load everything else.
9. **Pin discipline.** Each `ScrollTrigger.pin` allocates a pin spacer; use `pinSpacing: false` carefully and `invalidateOnRefresh: true` always.
10. **Test on mid-tier mobile.** A Pixel 6a / iPhone 12 should hold 60fps on the hero and 50+ on heavy scenes. If not, lower segment counts and disable post-processing on small viewports.

---

## Reduced-motion utility

```tsx
"use client";
import { MotionConfig } from "framer-motion";
import { useEffect, useState } from "react";

export function MotionRoot({ children }: any) {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const fn = () => setReduced(mq.matches);
    mq.addEventListener("change", fn);
    return () => mq.removeEventListener("change", fn);
  }, []);
  return (
    <MotionConfig reducedMotion={reduced ? "always" : "never"}>
      <div data-motion={reduced ? "reduce" : "full"}>{children}</div>
    </MotionConfig>
  );
}
```

```css
[data-motion="reduce"] * {
  animation-duration: 0.01ms !important;
  animation-iteration-count: 1 !important;
  transition-duration: 0.01ms !important;
}
```
