# 🚀 BUILD YOUR WEBSITE - 5 SEQUENTIAL STEPS

Each step builds on the previous one. Run them in order. No parallel execution needed.

---

## **STEP 1: Foundation & Hero3D**
**Time: ~15 minutes**

```bash
cd /path/to/apar-website
claude-code --model claude-opus-4-6 --task "$(cat /Users/swayamzinzuwadia/Documents/Code/Apar/STEP-1-FOUNDATION-HERO.txt)"
```

**What happens:**
- Installs all npm dependencies
- Creates Hero3D component with Three.js + physics
- Creates types.ts and mock data
- Creates components/sections/ folder

**After completion:**
- Hero3D renders with 3D objects and physics
- Mock data ready
- All imports working

---

## **STEP 2: Premium Animation Sections**
**Time: ~20 minutes**

```bash
cd /path/to/apar-website
claude-code --model claude-opus-4-6 --task "$(cat /Users/swayamzinzuwadia/Documents/Code/Apar/STEP-2-PREMIUM-SECTIONS.txt)"
```

**What happens:**
- Creates ScrollRibbon.tsx (Lenis + GSAP + shaders)
- Creates ParallaxGrid.tsx (asymmetric parallax)
- Creates FeaturedWork.tsx (clip-path text reveals)
- All with Splitting.js, GSAP, GPU transforms

**After completion:**
- Smooth scroll ribbon section renders
- Parallax grid with hover expansion works
- Text reveal animations trigger on scroll
- 60+ FPS maintained

---

## **STEP 3: UI Components**
**Time: ~15 minutes**

```bash
cd /path/to/apar-website
claude-code --model claude-opus-4-6 --task "$(cat /Users/swayamzinzuwadia/Documents/Code/Apar/STEP-3-UI-COMPONENTS.txt)"
```

**What happens:**
- Creates all 18 reusable components
- Navigation, Footer, Cards, Buttons, etc
- All fully typed, Tailwind styled
- Responsive mobile-first

**After completion:**
- Navigation renders with logo
- Footer displays
- All UI components importable
- Fully responsive

---

## **STEP 4: Pages & Routing**
**Time: ~15 minutes**

```bash
cd /path/to/apar-website
claude-code --model claude-opus-4-6 --task "$(cat /Users/swayamzinzuwadia/Documents/Code/Apar/STEP-4-PAGES-ROUTING.txt)"
```

**What happens:**
- Creates 8 pages with Next.js routing
- Root layout.tsx with Navigation + Footer
- Home, About, Services, Contact pages
- Dynamic project detail pages
- Dynamic client portfolio pages

**After completion:**
- All routes working
- Pages render with components/sections
- Mock data populating pages
- Navigation links all active

---

## **STEP 5: Assets & Final Polish**
**Time: ~10 minutes**

```bash
cd /path/to/apar-website
claude-code --model claude-opus-4-6 --task "$(cat /Users/swayamzinzuwadia/Documents/Code/Apar/STEP-5-ASSETS-FINAL.txt)"
```

**What happens:**
- Creates animated A-letter GIF (400x400px)
- Creates ALetterAnimation React component
- Provides final checklist
- Provides testing instructions

**After completion:**
- A-letter logo animates in Navigation
- All assets in place
- Ready for verification

---

## ⏱️ TOTAL TIME

```
Step 1: ~15 minutes
Step 2: ~20 minutes
Step 3: ~15 minutes
Step 4: ~15 minutes
Step 5: ~10 minutes
────────────────────────
TOTAL: ~75 minutes
```

---

## ✅ AFTER ALL 5 STEPS COMPLETE

### **Copy Mock Data**
```bash
mkdir -p content
cp /Users/swayamzinzuwadia/Documents/Code/Apar/MOCK-DATA.json content/projects.json
cp /Users/swayamzinzuwadia/Documents/Code/Apar/MOCK-DATA.json content/portfolio-data.json
```

### **Start Dev Server**
```bash
npm run dev
```

### **Visit Website**
```
http://localhost:3000
```

---

## 🎯 EXPECTED RESULT

You'll see:
- ✅ Home page with 3D physics hero
- ✅ Smooth scroll ribbon animation
- ✅ Parallax grid with hover effects
- ✅ Featured work with text reveals
- ✅ Navigation with animated logo
- ✅ All pages and routes working
- ✅ Mobile responsive design
- ✅ 60+ FPS performance
- ✅ Zero console errors

---

## 📋 QUICK REFERENCE

| Step | File | Time | Output |
|------|------|------|--------|
| 1 | STEP-1-FOUNDATION-HERO.txt | 15m | Hero3D, types, mock data |
| 2 | STEP-2-PREMIUM-SECTIONS.txt | 20m | ScrollRibbon, ParallaxGrid, FeaturedWork |
| 3 | STEP-3-UI-COMPONENTS.txt | 15m | 18 UI components |
| 4 | STEP-4-PAGES-ROUTING.txt | 15m | 8 pages + routing |
| 5 | STEP-5-ASSETS-FINAL.txt | 10m | GIF + component |

---

## 🚀 START NOW

Run Step 1 first:

```bash
cd /path/to/apar-website
claude-code --model claude-opus-4-6 --task "$(cat /Users/swayamzinzuwadia/Documents/Code/Apar/STEP-1-FOUNDATION-HERO.txt)"
```

Then wait for completion. When done, run Step 2. And so on.

**Don't skip steps. Don't run in parallel. Run them sequentially.**

---

**You've got this! Let's build something amazing! 🎉**
