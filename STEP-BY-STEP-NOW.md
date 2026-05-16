# STEP-BY-STEP EXECUTION - RIGHT NOW
**Simplest Possible Guide - Do This Now**

---

## ✅ WHAT YOU NEED

✅ Terminal/Command line open
✅ Your Next.js project folder
✅ API key ready
✅ Copy-paste prompts (from COPY-PASTE-PROMPTS.md)

---

## 🚀 DO THIS NOW - 4 SIMPLE STEPS

### **STEP 1: Create GSAP Prompt File** (2 min)

**In your terminal:**

```bash
cd /path/to/apar-website
touch gsap-prompt.txt
```

**Open gsap-prompt.txt in your editor and paste this:**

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

For each file, show: File path, Complete code, Brief usage notes.
```

**Save the file.**

---

### **STEP 2: Run Agent 4B (GSAP)** (5 min to start, 45 min to complete)

**In terminal, run:**

```bash
claude-code run-prompt gsap-prompt.txt --output gsap-output.txt
```

**What will happen:**
- Claude starts processing
- You'll see: "Processing..." or similar
- Wait ~45 minutes for output
- File `gsap-output.txt` will be created

---

### **STEP 3: Extract GSAP Output** (10 min)

**When done, open `gsap-output.txt` and copy each section:**

Create these 5 files in your project:

**File 1: `lib/gsap-animations.ts`**
```bash
# Create the file
touch lib/gsap-animations.ts

# Open it and paste the GSAP animations code from gsap-output.txt
```

**File 2: `hooks/useHorizontalScroll.ts`**
```bash
touch hooks/useHorizontalScroll.ts
# Paste the hook code
```

**File 3: `hooks/usePortfolioNavigation.ts`**
```bash
touch hooks/usePortfolioNavigation.ts
# Paste the hook code
```

**File 4: `hooks/useWorkItemAnimation.ts`**
```bash
touch hooks/useWorkItemAnimation.ts
# Paste the hook code
```

**File 5: `utilities/scrollTrigger-config.ts`**
```bash
mkdir -p utilities
touch utilities/scrollTrigger-config.ts
# Paste the config code
```

---

### **STEP 4: Install GSAP** (1 min)

**In terminal:**

```bash
npm install gsap
```

---

## ⏭️ NEXT: COMPONENTS (If you haven't done this)

### **Create components-prompt.txt** with this content:

```
You are the React Component Builder for Apar's website.

TASK: Build complete, animated React component library for Next.js 14 project.

CONTEXT:
- Design system: #FF6B35 orange, white background
- Animation library exists: lib/animations.ts
- GSAP library exists: lib/gsap-animations.ts
- Tailwind CSS configured
- TypeScript in use

BUILD THESE COMPONENTS:

Layout Components (components/layout/):
- Navigation.tsx - sticky nav with logo, menu
- Footer.tsx - brand info, links, contact
- Layout.tsx - root wrapper

Section Components (components/sections/):
- Hero.tsx - title, subtitle, 3D background
- Services.tsx - 4 service cards with hover
- ProjectsPreview.tsx - featured projects grid
- CTA.tsx - call-to-action section

Portfolio Components (components/portfolio/):
- HorizontalScroll.tsx - main scroll container
- ClientPortfolioSection.tsx - client section
- WorkItem.tsx - project card 384x384px

UI Components (components/ui/):
- Button.tsx - primary, secondary
- Card.tsx - base card
- Badge.tsx - tags

Project Components (components/projects/):
- ProjectCard.tsx - gallery card
- ProjectGallery.tsx - grid + filtering

REQUIREMENTS:
- Fully typed TypeScript
- Tailwind CSS only
- Mobile-first responsive
- Lazy load images
- Export prop interfaces
- JSDoc comments

Show for each: File path, Complete code, Usage example.
```

**Run:**
```bash
claude-code run-prompt components-prompt.txt --output components-output.txt
```

**Wait ~60 minutes, then extract files to `components/` folder.**

---

## ⏭️ THEN: PAGES (If you haven't done this)

### **Create pages-prompt.txt:**

```
You are the Page Builder for Apar's Next.js 14 website.

TASK: Build all pages using existing components.

CONTEXT:
- Components exist in components/ folder
- Mock data in content/portfolio-data.json
- GSAP hooks ready
- TypeScript + Tailwind configured
- App Router (Next.js 14+)

BUILD THESE PAGES:

1. app/page.tsx (Home)
   - Navigation, Hero, Services, ProjectsPreview, CTA, Footer

2. app/layout.tsx (Root Layout)
   - Navigation, Footer, Providers, Meta tags

3. app/portfolio/layout.tsx (Portfolio Layout)
   - Portfolio-specific wrapper

4. app/portfolio/[clientId]/page.tsx (Dynamic Portfolio)
   - Load portfolio-data.json, get client by ID, render HorizontalScroll

5. app/projects/page.tsx (Projects Gallery)
   - Load projects.json, display ProjectGallery

6. app/projects/[id]/page.tsx (Project Details)
   - Load projects.json, get project by ID, display case study

REQUIREMENTS:
- All pages functional
- All routes working
- SEO metadata
- Mobile responsive
- No 404 errors

Show: File path, Complete code, Brief notes.
```

**Run:**
```bash
claude-code run-prompt pages-prompt.txt --output pages-output.txt
```

**Wait ~45 minutes, extract files to `app/` folder.**

---

## ⏭️ FINALLY: ASSETS (A-Letter GIF)

### **Create assets-prompt.txt:**

```
You are the Asset Creator for Apar's brand.

TASK: Create multilingual animated A-letter GIF.

SPECIFICATION:
- 400x400px
- Orange #FF6B35 on white
- < 500KB optimized
- 8 language variants: English A, Hindi अ, Gujarati આ, Tamil அ, Telugu ఆ, Bengali অ, French À, Spanish A
- Each letter 1 second
- Transitions 0.3-0.5 seconds
- Total loop 10 seconds
- Smooth 60fps equivalent

ALSO CREATE:
- React component: components/ALetterAnimation.tsx
- Component displays GIF
- Used in navigation

DELIVERABLES:
1. apar-a-animation.gif (main file)
2. apar-a-animation.webp (alternative)
3. components/ALetterAnimation.tsx (React component)

FILE LOCATIONS:
- GIFs: public/animations/
- Component: components/ALetterAnimation.tsx

REACT COMPONENT:
- Accept width, height props
- Display GIF with alt text
- Fallback if image doesn't load
- Responsive

Provide: GIF files or generation code, React component, integration instructions.
```

**Run:**
```bash
claude-code run-prompt assets-prompt.txt --output assets-output.txt
```

**Wait ~30 minutes, extract files.**

---

## ✅ AFTER ALL AGENTS COMPLETE

### **Copy mock data:**

```bash
cp MOCK-DATA.json content/projects.json
cp MOCK-DATA.json content/portfolio-data.json
```

### **Start dev server:**

```bash
npm run dev
```

### **Test locally:**

Go to http://localhost:3000

- [ ] Home page loads ✓
- [ ] Hero animations work ✓
- [ ] Services display ✓
- [ ] Portfolio page loads ✓
- [ ] Horizontal scroll works ✓
- [ ] Routes change ✓
- [ ] No errors in console ✓

---

## 🎯 TOTAL TIME ESTIMATE

```
Step 1 (GSAP prompt): 2 minutes
Step 2 (Run GSAP): 45 minutes (automatic)
Step 3 (Extract): 10 minutes
Step 4 (Install): 1 minute

Components: 60 minutes (automatic)
Extract: 15 minutes

Pages: 45 minutes (automatic)
Extract: 10 minutes

Assets: 30 minutes (automatic)
Extract: 5 minutes

Testing: 10 minutes

TOTAL: ~3-4 hours of agent time + 1 hour of manual work
```

---

## 🚀 THAT'S IT!

### **Summary of what you do:**

1. Create prompt file (copy-paste)
2. Run Claude Code command
3. Wait for output
4. Extract files
5. Copy to correct folders
6. Run next agent
7. Repeat 4 times

**That's literally all you need to do.**

The agents do 95% of the work.

---

## 📝 QUICK COMMAND REFERENCE

```bash
# Create prompt file
touch gsap-prompt.txt
# (paste content)

# Run agent
claude-code run-prompt gsap-prompt.txt --output gsap-output.txt

# When done:
npm install gsap

# Create folders
mkdir -p lib hooks utilities components/layout components/sections components/portfolio components/ui components/projects public/animations content

# Copy mock data
cp MOCK-DATA.json content/projects.json
cp MOCK-DATA.json content/portfolio-data.json

# Start dev server
npm run dev

# Visit
open http://localhost:3000
```

---

## 🎉 RESULT

After following these steps:

✅ GSAP horizontal scroll portfolio (your killer feature)
✅ 40+ animated components
✅ All pages with routing
✅ A-letter animated logo
✅ Fully functional website
✅ Ready to test

**Then swap in your real data whenever you're ready. Zero code changes needed.**

---

## 🆘 IF SOMETHING DOESN'T WORK

**"Cannot find module GSAP"**
```bash
npm install gsap
npm run dev
```

**"Cannot find module [component]"**
- Check file path in import
- Make sure file is in correct folder
- Restart dev server

**"Image not loading"**
- Unsplash URLs valid? (check in browser)
- Restart dev server
- Clear browser cache

**"Horizontal scroll not working"**
- Did GSAP files get copied?
- Did you run `npm install gsap`?
- Check browser console for errors
- Restart dev server

---

## ✨ FINAL WORDS

You literally just need to:
1. Copy-paste prompts
2. Run commands
3. Extract output
4. Copy files

**That's it. The agents do everything else.**

In 3-4 hours, you'll have a production-ready website that would cost $10K-20K from an agency.

---

**Ready? Start with Step 1 right now. You've got this! 🚀**
