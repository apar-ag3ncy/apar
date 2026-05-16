# COPY-PASTE READY PROMPTS
**Exact Prompts for Remaining Agents - Copy & Paste to Run**

---

## 🚀 AGENT 4B: GSAP SPECIALIST (RUN THIS FIRST)

Copy everything below and save as `gsap-prompt.txt`:

```
You are the GSAP Animation Specialist for Apar's immersive portfolio website.

CRITICAL TASK: Create complete, production-ready GSAP animations for horizontal scrolling portfolio experience.

OUTPUT STRUCTURE:
Provide fully functional, copy-paste-ready code for a Next.js 14+ project.

DELIVERABLE 1: lib/gsap-animations.ts
Provide TypeScript file with these functions:
- setupHorizontalScroll() - Main GSAP setup, pins container, links scroll
- createClientTransition() - Smooth transition between clients with route change
- animateWorkItem() - 3D entrance animation for project cards
- createReturnHomeAnimation() - Return to home animation

DELIVERABLE 2: hooks/useHorizontalScroll.ts
Provide custom hook that:
- Registers ScrollTrigger and Observer plugins
- Pins container during vertical scroll
- Converts vertical scroll to horizontal movement
- Calculates current client index
- Triggers route changes at 85% of section
- Has callback for portfolio complete
- Fully typed with TypeScript
- Uses proxy objects for performance

DELIVERABLE 3: hooks/usePortfolioNavigation.ts
Provide custom hook that:
- Tracks active client ID
- Updates Next.js router without page reload
- Manages browser history
- Handles back/forward buttons
- Syncs with URL bar

DELIVERABLE 4: hooks/useWorkItemAnimation.ts
Provide custom hook that:
- Staggers work items (0.15s between each)
- 3D rotation entrance (rotateY 45° to 0°)
- Hover effect (scale 1.05)
- Scroll-triggered entrance

DELIVERABLE 5: utilities/scrollTrigger-config.ts
Provide configuration file with:
- ScrollTrigger settings
- Mobile optimization settings
- Performance settings
- Refresh handlers

REQUIREMENTS:
- All code fully typed with TypeScript
- All functions exported properly
- Include usage examples in comments
- Optimize for 60fps
- Use GPU acceleration (transform only)
- No console errors
- Production ready

RESPONSE FORMAT:
For each file, show:
1. File path
2. Complete code
3. Brief usage notes

START NOW:
```

### **How to run:**

```bash
# Terminal command:
claude-code run-prompt gsap-prompt.txt --output gsap-complete.txt

# Wait for completion (30-45 min)
# Claude will output all 5 files worth of code
```

---

## 🎨 AGENT 5: COMPONENTS (If not already done)

Copy below and save as `components-prompt.txt`:

```
You are the React Component Builder for Apar's website.

TASK: Build complete, animated React component library for Next.js 14 project.

CONTEXT:
- Design system: #FF6B35 orange, white background, premium design
- Animation library exists: lib/animations.ts with Framer Motion presets
- GSAP library exists: lib/gsap-animations.ts with scroll animations
- Tailwind CSS is configured
- TypeScript is in use

BUILD THESE COMPONENT GROUPS:

GROUP 1: Layout Components (components/layout/)
- Navigation.tsx: Sticky nav with scroll effects, logo, menu
- Footer.tsx: Brand info, links, contact CTA
- Layout.tsx: Root wrapper component

GROUP 2: Section Components (components/sections/)
- Hero.tsx: Large hero with title, subtitle, CTA, 3D lines background
- Services.tsx: 4 service cards (branding, marketing, digital, ai) with hover
- ProjectsPreview.tsx: Featured projects grid, 3-4 projects
- CTA.tsx: Call-to-action section

GROUP 3: Portfolio Components (components/portfolio/)
- HorizontalScroll.tsx: Main container using useHorizontalScroll hook
- ClientPortfolioSection.tsx: Full-width client section
- WorkItem.tsx: Project card (384x384px) with stagger animation

GROUP 4: UI Components (components/ui/)
- Button.tsx: Primary, secondary, loading states
- Card.tsx: Base card with hover shadows
- Badge.tsx: Category tags
- Container.tsx: Max-width wrapper

GROUP 5: Project Components (components/projects/)
- ProjectCard.tsx: Gallery card with image, title, category
- ProjectGallery.tsx: Grid with category filtering

REQUIREMENTS FOR ALL:
- Fully typed with TypeScript
- Tailwind CSS only (no other styling)
- Responsive mobile-first design
- Lazy load images
- Export prop interfaces
- JSDoc comments
- Import animations where needed
- No external dependencies beyond what's installed

RESPONSE FORMAT:
For each component, show:
1. File path: components/group/ComponentName.tsx
2. Complete code
3. Prop interface at top
4. Usage example in comments

IMPORTANT:
- Make components standalone (can be used independently)
- Don't worry about data, use placeholder props
- Focus on reusability and animation
- All code must be copy-paste ready

START NOW:
```

### **How to run:**

```bash
claude-code run-prompt components-prompt.txt --output components-complete.txt
```

---

## 📄 AGENT 6: PAGES (If not already done)

Copy below and save as `pages-prompt.txt`:

```
You are the Page Builder for Apar's Next.js 14 website.

TASK: Build all pages using existing components.

CONTEXT:
- Components exist in components/ folder
- Mock data in content/portfolio-data.json
- GSAP hooks ready for use
- TypeScript + Tailwind configured
- App Router (Next.js 14+)

BUILD THESE PAGES:

1. app/page.tsx (Home)
   - Imports: Navigation, Hero, Services, ProjectsPreview, CTA, Footer
   - Full-width sections
   - No data props needed (use components as-is)

2. app/layout.tsx (Root Layout)
   - Navigation at top
   - Footer at bottom
   - Providers setup
   - Meta tags (title, description)
   - Global styles
   - Font setup (Inter or similar)

3. app/portfolio/layout.tsx (Portfolio Layout)
   - Layout specific to portfolio pages
   - Can be simple wrapper

4. app/portfolio/[clientId]/page.tsx (Dynamic Portfolio)
   - Load portfolio-data.json
   - Get client by ID from params
   - Render HorizontalScroll component
   - Set metadata based on client
   - Route: /portfolio/client-1, etc

5. app/projects/page.tsx (Projects Gallery)
   - Load projects.json
   - Display ProjectGallery component
   - Pass projects as prop
   - Route: /projects

6. app/projects/[id]/page.tsx (Project Details)
   - Load projects.json
   - Get project by ID
   - Display full case study layout
   - Image gallery
   - Metrics
   - Route: /projects/project-id

REQUIREMENTS:
- All pages fully functional
- All routes working
- SEO metadata on each page
- Mobile responsive
- No 404 errors
- Type-safe imports
- Proper error handling

RESPONSE FORMAT:
For each page, show:
1. File path: app/path/page.tsx
2. Complete code
3. Brief notes on what it does

REMEMBER:
- pages.tsx files MUST export default component
- Use dynamic imports if needed
- Import components from correct paths
- Use 'use client' directive if needed for interactivity

START NOW:
```

### **How to run:**

```bash
claude-code run-prompt pages-prompt.txt --output pages-complete.txt
```

---

## 🎁 AGENT 7: ASSET CREATOR

Copy below and save as `assets-prompt.txt`:

```
You are the Asset Creator for Apar's brand.

TASK: Create multilingual animated A-letter GIF.

SPECIFICATION:
- Dimensions: 400x400px
- Format: GIF (high quality)
- Colors: Orange #FF6B35 on white background
- Performance: < 500KB file size
- Smoothness: Frame rate equivalent to smooth 60fps playback
- Each letter visible: ~1 second
- Transition between letters: 0.3-0.5 seconds
- Total loop duration: ~10 seconds
- Loop seamlessly

LANGUAGES (8 VARIANTS):
1. English A (Latin script)
2. Hindi अ (Devanagari script)
3. Gujarati આ (Gujarati script)
4. Tamil அ (Tamil script)
5. Telugu ఆ (Telugu script)
6. Bengali অ (Bengali script)
7. French À (with accent)
8. Spanish A

ANIMATION SEQUENCE:
A → अ → આ → அ → ఆ → অ → À → A (loop back to English A)

CREATION METHOD:
Use HTML5 Canvas + JavaScript to:
1. Create base A shape
2. Transform for each language variant
3. Animate smooth transitions between letters
4. Export as high-quality GIF
5. Optimize for web

ALSO CREATE:
- React component: components/ALetterAnimation.tsx
- Component displays the GIF as logo
- Can be used in navigation
- Has fallback text if GIF doesn't load
- Fully typed TypeScript

DELIVERABLES:
1. apar-a-animation.gif (main GIF file)
2. apar-a-animation.webp (alternative format)
3. components/ALetterAnimation.tsx (React component wrapper)
4. Canvas/SVG animation source code (optional)

FILE LOCATIONS:
- GIF files: public/animations/
- React component: components/ALetterAnimation.tsx

REACT COMPONENT SHOULD:
- Accept optional width, height props
- Display GIF with alt text
- Fallback if image doesn't load
- Be responsive

RESPONSE FORMAT:
Provide:
1. Complete GIF/WebP files (or instructions to generate)
2. Full React component code
3. HTML Canvas code to generate animation (if applicable)
4. Integration instructions

NOTE: If you cannot generate actual image files, provide complete Canvas/JavaScript code that user can run to generate the GIF themselves.

START NOW:
```

### **How to run:**

```bash
claude-code run-prompt assets-prompt.txt --output assets-complete.txt
```

---

## 🎯 EXECUTION ORDER

### **Run these commands in sequence (wait for each to complete):**

```bash
# 1. GSAP (HIGHEST PRIORITY - most complex, do first)
claude-code run-prompt gsap-prompt.txt --output gsap-complete.txt
# Wait ~45 minutes

# 2. Components (if not already done)
claude-code run-prompt components-prompt.txt --output components-complete.txt
# Wait ~60 minutes

# 3. Pages (if not already done)
claude-code run-prompt pages-prompt.txt --output pages-complete.txt
# Wait ~45 minutes

# 4. Assets (A-letter GIF)
claude-code run-prompt assets-prompt.txt --output assets-complete.txt
# Wait ~30 minutes
```

---

## 📋 AFTER EACH AGENT COMPLETES

### **When Agent 4B (GSAP) finishes:**
1. Open `gsap-complete.txt`
2. Copy each file section:
   - `lib/gsap-animations.ts`
   - `hooks/useHorizontalScroll.ts`
   - `hooks/usePortfolioNavigation.ts`
   - `hooks/useWorkItemAnimation.ts`
   - `utilities/scrollTrigger-config.ts`
3. Create those files in your project
4. Paste the code into each file
5. Run `npm install gsap`

### **When Agent 5 (Components) finishes:**
1. Open `components-complete.txt`
2. Copy each component
3. Create files in `components/` folder
4. Paste code into each file

### **When Agent 6 (Pages) finishes:**
1. Open `pages-complete.txt`
2. Copy each page
3. Create files in `app/` folder
4. Paste code into each file

### **When Agent 7 (Assets) finishes:**
1. Open `assets-complete.txt`
2. Copy GIF code or instructions
3. Generate GIF file
4. Save to `public/animations/apar-a-animation.gif`
5. Copy React component
6. Save to `components/ALetterAnimation.tsx`

---

## ✅ FINAL CHECKLIST

After all agents complete and files are copied:

```bash
# Install GSAP
npm install gsap

# Copy mock data
cp MOCK-DATA.json content/projects.json
cp MOCK-DATA.json content/portfolio-data.json

# Start dev server
npm run dev

# Visit http://localhost:3000
# Test:
- [ ] Home page loads
- [ ] Hero animations work
- [ ] Services display
- [ ] Portfolio page loads
- [ ] Horizontal scroll works
- [ ] Routes change correctly
- [ ] No console errors
- [ ] Responsive on mobile
- [ ] Images load
- [ ] A-letter GIF appears in nav
```

---

## 🎉 YOU'RE READY

You now have:
✅ Exact prompts to copy-paste
✅ Clear execution order
✅ File placement guide
✅ Success checklist

**Just run the commands, wait for output, copy files, and your website builds itself! 🚀**

---

**Next: Create the three .txt files above and run them in order. That's all!**
