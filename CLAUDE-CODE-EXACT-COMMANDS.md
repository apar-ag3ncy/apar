# CLAUDE CODE - EXACT COMMANDS TO RUN
**Copy & Paste Commands for Every Agent**

---

## ✅ WHAT YOU'VE ALREADY DONE

- ✅ Agent 1 (Research) - Design System
- ✅ Agent 3 (Architecture) - Folder Structure
- ✅ Skipped Agent 2 (using mock data)
- ✅ Agent 4 (Animation Engineer) - Framer Motion + Three.js
- ✅ (Potentially) Agent 5 (Components)
- ✅ (Potentially) Agent 6 (Pages)

---

## ⏳ WHAT YOU STILL NEED

1. **Agent 4B: GSAP Specialist** (PRIORITY)
2. **Agent 5: Components** (if not done yet)
3. **Agent 6: Pages** (if not done yet)
4. **Agent 7: Asset Creator**

**Skip Agent 2 & Agent 8 (QA) for now**

---

## 🚀 AGENT 4B: GSAP SPECIALIST (HIGH PRIORITY)

### **Step 1: Create the prompt file**

Create a file named `agent-4b-gsap.txt`:

```
You are the GSAP Animation Specialist for Apar's immersive portfolio.

TASK: Create production-ready GSAP animations for horizontal scrolling portfolio.

DELIVERABLES:

1. Create lib/gsap-animations.ts with:
   - setupHorizontalScroll(containerRef, options)
   - createClientTransition(fromId, toId)
   - animateWorkItem(itemRef, index)
   - createReturnHomeAnimation(containerRef)
   - All fully typed with TypeScript

2. Create hooks/useHorizontalScroll.ts:
   - Register GSAP plugins (ScrollTrigger, Observer)
   - Pin container during scroll
   - Link vertical scroll to horizontal movement
   - Calculate client transitions
   - Callback on route changes
   - Callback on portfolio complete
   - Performance optimized (proxy objects)

3. Create hooks/usePortfolioNavigation.ts:
   - Track active client
   - Update route via Next.js router
   - Handle browser history
   - Manage back/forward buttons
   - No full page reloads

4. Create hooks/useWorkItemAnimation.ts:
   - Stagger animation for work items
   - Hover effects (scale 1.05 on hover)
   - 3D rotation entrance (rotateY: 45 to 0)
   - Scroll-triggered animations

5. Create utilities/scrollTrigger-config.ts:
   - ScrollTrigger refresh settings
   - Optimization configuration
   - Mobile-specific settings
   - Performance tuning

REQUIREMENTS:

Horizontal Scroll System:
- User scrolls down vertically
- Container moves horizontally
- Container stays pinned during scroll
- Use proxy object for performance
- 60fps target on all devices
- GPU acceleration (transform only)

Client Transitions:
- At ~85% of current client section
- Smooth fade/scale animation
- Change route silently (Next.js router.push with shallow: true)
- No full page reloads
- Next client fades in

Route Management:
- Routes: /portfolio/client-1, /portfolio/client-2, etc
- Browser back/forward works
- URL bar updates
- No loading indicators

Performance:
- 60fps on desktop and mobile
- GPU acceleration (transform only)
- Lazy load images
- Kill unused ScrollTriggers
- Optimize bundle size

Code Quality:
- Fully typed with TypeScript
- Well documented with JSDoc
- Production ready
- Performance optimized
- No console errors

OUTPUT FORMAT:
Create all files with complete, working code. Export all functions properly. Include usage comments.

FOLDER STRUCTURE:
lib/
  └── gsap-animations.ts
hooks/
  ├── useHorizontalScroll.ts
  ├── usePortfolioNavigation.ts
  └── useWorkItemAnimation.ts
utilities/
  └── scrollTrigger-config.ts

All code should be copy-paste ready for a Next.js project.
```

### **Step 2: Run the command**

```bash
cd /path/to/apar-website

claude-code run-prompt agent-4b-gsap.txt --output gsap-output.txt
```

### **Step 3: Extract the files**

When complete, Claude will output all the code. Copy each file:

```bash
# lib/gsap-animations.ts
# hooks/useHorizontalScroll.ts
# hooks/usePortfolioNavigation.ts
# hooks/useWorkItemAnimation.ts
# utilities/scrollTrigger-config.ts
```

Copy each into your project folders.

### **Step 4: Install GSAP**

```bash
npm install gsap
```

---

## 🎨 AGENT 5: COMPONENTS (If not done)

### **Step 1: Create prompt file**

Create `agent-5-components.txt`:

```
You are the React Component Builder for Apar's website.

TASK: Build all reusable, animated UI components.

USE THESE INPUTS:
- Design System from Agent 1 (colors: #FF6B35 orange, white bg, animations, typography)
- Animation library from Agent 4 (lib/animations.ts)
- GSAP hooks from Agent 4B (useHorizontalScroll, etc)
- TypeScript types from Agent 3 (architecture)

COMPONENTS TO CREATE:

1. Layout Components (components/layout/):
   - Navigation.tsx (sticky, with logo, menu, scroll effects)
   - Footer.tsx (links, contact, brand statement)
   - Layout.tsx (root wrapper)

2. Section Components (components/sections/):
   - Hero.tsx (3D lines, title, subtitle, CTA)
   - Services.tsx (4 service cards with hover effects)
   - ProjectsPreview.tsx (featured projects grid)
   - CTA.tsx (call-to-action section)

3. Portfolio Components (components/portfolio/):
   - HorizontalScroll.tsx (main container, uses useHorizontalScroll)
   - ClientPortfolioSection.tsx (single client section)
   - WorkItem.tsx (project card with stagger animation)

4. UI Components (components/ui/):
   - Button.tsx (primary, secondary variants)
   - Card.tsx (base card with shadows)
   - Badge.tsx (category tags)

5. Projects Components (components/projects/):
   - ProjectCard.tsx (gallery card)
   - ProjectGallery.tsx (grid + filtering)

REQUIREMENTS:
- All fully typed with TypeScript
- Use Tailwind CSS only
- Import animations from lib/animations.ts
- Use GSAP hooks where needed
- Export prop interfaces
- Include JSDoc comments
- Responsive (mobile-first)
- Lazy load images

All components must be production-ready, optimized, and ready to assemble into pages.

Output all code with proper exports and prop interfaces.
```

### **Step 2: Run it**

```bash
claude-code run-prompt agent-5-components.txt --output components-output.txt
```

### **Step 3: Copy files to components/**

```bash
components/layout/Navigation.tsx
components/layout/Footer.tsx
components/layout/Layout.tsx
components/sections/Hero.tsx
components/sections/Services.tsx
components/sections/ProjectsPreview.tsx
components/sections/CTA.tsx
components/portfolio/HorizontalScroll.tsx
components/portfolio/ClientPortfolioSection.tsx
components/portfolio/WorkItem.tsx
components/ui/Button.tsx
components/ui/Card.tsx
components/ui/Badge.tsx
components/projects/ProjectCard.tsx
components/projects/ProjectGallery.tsx
```

---

## 📄 AGENT 6: PAGES (If not done)

### **Step 1: Create prompt**

Create `agent-6-pages.txt`:

```
You are the Page Builder for Apar's Next.js website.

TASK: Assemble all pages using components.

USE THESE INPUTS:
- All components from Agent 5 (components/ folder)
- Mock data: content/portfolio-data.json
- Types from Agent 3

PAGES TO CREATE:

1. app/page.tsx (Home)
   - Import: Navigation, Hero, Services, ProjectsPreview, CTA, Footer
   - Layout: full-width sections
   - Route: /

2. app/layout.tsx (Root Layout)
   - Navigation, Footer
   - Providers setup
   - Meta tags
   - Global styles

3. app/portfolio/layout.tsx (Portfolio Layout)
   - Specific styling for portfolio
   - Context setup if needed

4. app/portfolio/[clientId]/page.tsx (Portfolio Page)
   - Dynamic route for each client
   - Import: HorizontalScroll
   - Load data from portfolio-data.json
   - Set metadata

5. app/projects/page.tsx (Projects Gallery)
   - Import: ProjectGallery
   - Display all projects
   - Filtering by category

6. app/projects/[id]/page.tsx (Project Details)
   - Individual project case study
   - Full layout
   - Image gallery

REQUIREMENTS:
- All pages fully functional
- All routes wired correctly
- SEO metadata on each page
- Mobile responsive
- Import correct components
- No errors

Output all pages with complete code ready to use.
```

### **Step 2: Run it**

```bash
claude-code run-prompt agent-6-pages.txt --output pages-output.txt
```

### **Step 3: Copy to app/**

```bash
app/page.tsx
app/layout.tsx
app/portfolio/layout.tsx
app/portfolio/[clientId]/page.tsx
app/projects/page.tsx
app/projects/[id]/page.tsx
```

---

## 🎁 AGENT 7: ASSET CREATOR

### **Step 1: Create prompt**

Create `agent-7-assets.txt`:

```
You are the Creative Asset Specialist for Apar's website.

TASK: Create the multilingual A-letter animated GIF.

SPECIFICATION:
- Format: GIF (or MP4 → convert to GIF)
- Size: 400x400px
- Colors: Orange #FF6B35 on white background
- Each letter: ~1 second display
- Transition: 0.3-0.5 seconds between letters
- Total loop: ~10 seconds
- File size: < 500KB optimized

LANGUAGES (8 variants):
1. English A (Latin)
2. Hindi अ (Devanagari)
3. Gujarati આ (Gujarati script)
4. Tamil அ (Tamil script)
5. Telugu ఆ (Telugu script)
6. Bengali অ (Bengali script)
7. French À (with accent)
8. Spanish A (Latin)

CREATION METHOD:
Use HTML5 Canvas or SVG with JavaScript animation:
1. Create shape for each letter
2. Animate transitions smoothly
3. Export as high-quality GIF
4. Optimize file size

ALSO CREATE:
- React component to display: components/ALetterAnimation.tsx
- Export both GIF and WebP formats
- Usage documentation

OUTPUT:
- apar-a-animation.gif (main file)
- apar-a-animation.webp (alternative)
- components/ALetterAnimation.tsx (React component)
- Code to generate the animation

Files go to: public/animations/
```

### **Step 2: Run it**

```bash
claude-code run-prompt agent-7-assets.txt --output assets-output.txt
```

### **Step 3: Move files**

```bash
# GIF files
public/animations/apar-a-animation.gif
public/animations/apar-a-animation.webp

# React component
components/ALetterAnimation.tsx
```

---

## 🎯 COMPLETE EXECUTION CHECKLIST

### **Run these commands in order:**

```bash
# Agent 4B: GSAP (FIRST - highest priority)
claude-code run-prompt agent-4b-gsap.txt --output gsap-output.txt

# Agent 5: Components (or verify already done)
claude-code run-prompt agent-5-components.txt --output components-output.txt

# Agent 6: Pages (or verify already done)
claude-code run-prompt agent-6-pages.txt --output pages-output.txt

# Agent 7: Assets (A-letter GIF)
claude-code run-prompt agent-7-assets.txt --output assets-output.txt
```

**Wait for each to complete before starting next.**

---

## 📁 FILE PLACEMENT GUIDE

After running agents, place files in your Next.js project:

```
apar-website/
├── app/
│   ├── page.tsx
│   ├── layout.tsx
│   ├── portfolio/
│   │   ├── layout.tsx
│   │   └── [clientId]/page.tsx
│   ├── projects/
│   │   ├── page.tsx
│   │   └── [id]/page.tsx
│   └── about/page.tsx (optional)
├── components/
│   ├── layout/
│   │   ├── Navigation.tsx
│   │   ├── Footer.tsx
│   │   └── Layout.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── Services.tsx
│   │   ├── ProjectsPreview.tsx
│   │   └── CTA.tsx
│   ├── portfolio/
│   │   ├── HorizontalScroll.tsx
│   │   ├── ClientPortfolioSection.tsx
│   │   └── WorkItem.tsx
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   └── Badge.tsx
│   ├── projects/
│   │   ├── ProjectCard.tsx
│   │   └── ProjectGallery.tsx
│   ├── ALetterAnimation.tsx
│   └── ... (other components)
├── hooks/
│   ├── useHorizontalScroll.ts
│   ├── usePortfolioNavigation.ts
│   ├── useWorkItemAnimation.ts
│   └── ... (other hooks)
├── lib/
│   ├── gsap-animations.ts
│   ├── animations.ts
│   └── ... (other utilities)
├── utilities/
│   └── scrollTrigger-config.ts
├── content/
│   ├── projects.json (from MOCK-DATA.json)
│   └── portfolio-data.json (from MOCK-DATA.json)
├── public/
│   ├── animations/
│   │   ├── apar-a-animation.gif
│   │   └── apar-a-animation.webp
│   └── images/
└── ...
```

---

## 🔗 FINAL INTEGRATION STEPS

After all agents complete:

### **Step 1: Install GSAP**
```bash
npm install gsap
```

### **Step 2: Copy mock data**
```bash
# Copy MOCK-DATA.json to content folder
cp MOCK-DATA.json content/projects.json
cp MOCK-DATA.json content/portfolio-data.json
```

### **Step 3: Start dev server**
```bash
npm run dev
```

### **Step 4: Test locally**
- Visit http://localhost:3000
- Test home page
- Test portfolio scroll
- Test route changes
- Test animations

### **Step 5: Check for errors**
- Console should be clean
- No import errors
- All images load
- GSAP scroll works

---

## ⚡ QUICK COMMAND REFERENCE

```bash
# Agent 4B (GSAP) - HIGHEST PRIORITY
claude-code run-prompt agent-4b-gsap.txt --output gsap-output.txt

# Agent 5 (Components) - if not done
claude-code run-prompt agent-5-components.txt --output components-output.txt

# Agent 6 (Pages) - if not done
claude-code run-prompt agent-6-pages.txt --output pages-output.txt

# Agent 7 (Assets)
claude-code run-prompt agent-7-assets.txt --output assets-output.txt

# After all complete:
npm install gsap
npm run dev
```

---

## 🎯 WHAT EACH AGENT PRODUCES

| Agent | Output | Goes To | Priority |
|-------|--------|---------|----------|
| **4B: GSAP** | `lib/gsap-animations.ts`, hooks (3), utilities | `lib/`, `hooks/`, `utilities/` | 🔴 NOW |
| **5: Components** | 15+ components | `components/` | Yellow (if missing) |
| **6: Pages** | All pages | `app/` | Yellow (if missing) |
| **7: Assets** | GIF + React component | `public/animations/`, `components/` | Green (later) |

---

## ✅ SUCCESS CHECKLIST

After running all agents:

- [ ] GSAP agents output received
- [ ] All files in correct folders
- [ ] MOCK-DATA.json copied to content/
- [ ] `npm install gsap` complete
- [ ] `npm run dev` runs without errors
- [ ] Home page loads
- [ ] Portfolio page loads
- [ ] Horizontal scroll works
- [ ] Route changes work
- [ ] Animations are smooth
- [ ] No console errors

---

## 🚨 TROUBLESHOOTING

### **"Cannot find module"**
- Make sure you copied files to correct folders
- Check import paths match your file structure
- Restart dev server: `npm run dev`

### **"GSAP is not defined"**
- Run `npm install gsap`
- Restart dev server
- Clear node_modules: `rm -rf node_modules && npm install`

### **"Images not loading"**
- Check image URLs in MOCK-DATA.json are valid HTTPS
- Make sure Unsplash URLs are accessible
- Clear browser cache

### **"Routes not working"**
- Check file structure matches
- Restart dev server
- Check [clientId] syntax in route file names
- Make sure portfolio-data.json has correct client IDs

---

## 🎉 FINAL STEP

After everything is working locally:

```bash
# Deploy to Vercel
git add .
git commit -m "Add all agents output"
git push origin main

# Vercel auto-deploys
# Visit your site in browser
# Done!
```

---

**That's it! Copy, paste, run, and watch your website build itself. 🚀**
