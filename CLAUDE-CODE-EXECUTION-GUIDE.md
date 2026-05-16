# CLAUDE CODE EXECUTION GUIDE
**Quick Start: Running Agents for Apar Website**

---

## 🎯 WHAT IS CLAUDE CODE?

Claude Code is a CLI tool that lets you delegate autonomous coding tasks to Claude. Each "agent" is a Claude instance with a specific prompt, working independently but coordinating toward a common goal.

**In plain terms:** You give Claude detailed instructions in a prompt, Claude executes them, and produces deliverables.

---

## 📋 PRE-REQUISITES

```bash
# 1. Install Claude Code (if you haven't)
pip install claude-code

# 2. Authenticate with your Anthropic API key
export ANTHROPIC_API_KEY="sk-ant-..."

# 3. Verify installation
claude-code --version
```

Get your API key from: https://console.anthropic.com

---

## 🚀 EXECUTION FLOW (Step-by-Step)

### **PHASE 1: RESEARCH & PLANNING (Days 1-4)**

#### **Step 1: Run Research Agent**

Create a file `run-research.txt` with:

```
You are the Design Research Specialist for Apar's premium agency website.

TASK: Deep research and document animation patterns from lusion.co

RESEARCH STEPS:
1. Visit https://lusion.co and analyze:
   - Line animation patterns (how lines flow across pages)
   - Text reveal and animation timing
   - Scroll-triggered animation behavior
   - Hover effects and micro-interactions
   - Navigation animations
   - Project card animations
   - Overall color and design language

2. Create detailed documentation:
   - ANIMATION_PATTERNS.md: Document each animation type with:
     * Type (scroll, hover, entrance, etc)
     * Trigger point
     * Duration
     * Easing function
     * Visual description
   
   - CODE_EXAMPLES.md: For each animation pattern, provide:
     * Framer Motion code example
     * Three.js equivalent (if applicable)
     * CSS animation alternative
     * Performance tips

3. Create DESIGN_SYSTEM.md with:
   - Color palette (primary: white bg, orange foreground #FF6B35)
   - Typography recommendations
   - Spacing and grid system
   - Shadow and depth effects
   - Complete animation library specification
   - Text placement best practices

DELIVERABLE: Three files with complete design documentation
```

**Run it:**
```bash
cd /Users/swayamzinzuwadia/Documents/Code/Apar/docs
claude-code run-prompt run-research.txt --output design-system-output.md
```

**What to expect:**
- Detailed animation analysis
- Code examples ready to use
- Design specifications
- ~2-3 hours execution time

---

#### **Step 2: Run Content Agent**

Create a file `run-content.txt`:

```
You are the Content Organization Specialist for Apar's website.

TASK: Organize and structure all client project content

STEPS:
1. Ask me (the user) about existing projects:
   - How many client projects do you have?
   - Can you list them with: name, category (branding/marketing/digital/ai), description, year?
   - Do you have images for each project?
   - Do you have metrics or results for each?

2. Once I provide projects, create:
   
   a) projects.json - Structured project data:
   {
     "projects": [
       {
         "id": "unique-id",
         "title": "Project Name",
         "category": "branding|marketing|digital|ai",
         "description": "Short description",
         "longDescription": "Detailed case study",
         "year": 2024,
         "tags": ["tag1", "tag2"],
         "metrics": {"metric1": "value"},
         "images": ["url1"],
         "featured": true
       }
     ]
   }
   
   b) PROJECT_METADATA.md with:
   - Project details
   - Missing information checklist
   - Image requirements
   
   c) CONTENT_CHECKLIST.md
   - What's complete
   - What needs work
   - Action items

3. Organize into categories:
   - Branding projects
   - Marketing projects
   - Digital services projects
   - AI service projects

DELIVERABLE: Fully structured, ready-to-use project data
```

**Run it:**
```bash
claude-code interactive run-content.txt --output projects.json
```

**What to expect:**
- Claude will ask you about your projects
- You provide details
- Gets organized into structured format
- Ready to import into website

---

#### **Step 3: Run Architecture Agent**

Create a file `run-architecture.txt`:

```
You are the Frontend Architecture Specialist for Apar's Next.js website.

TASK: Design complete Next.js architecture

CREATE:

1. FOLDER_STRUCTURE.md
   - Complete directory tree
   - Explanation of each folder
   - File naming conventions

2. TYPESCRIPT_TYPES.ts
   - All interfaces needed
   - Project type
   - Animation config type
   - Service type
   - Component prop types

3. ARCHITECTURE_PLAN.md
   - Component hierarchy
   - Page structure
   - Routing strategy
   - State management approach
   - Data flow diagrams

4. COMPONENT_INVENTORY.md
   - List all components needed
   - Component props
   - Component dependencies
   - Animation requirements

DELIVERABLE: Complete architecture blueprint ready for building
```

**Run it:**
```bash
claude-code run-prompt run-architecture.txt --output architecture-blueprint/
```

---

### **PHASE 2: IMPLEMENTATION (Days 5-9)**

At this point, initialize your Next.js project:

```bash
# Create the project
npx create-next-app@latest apar-website --typescript --tailwind --eslint

cd apar-website

# Install required dependencies
npm install framer-motion three lenis clsx class-variance-authority

# Create folders from architecture
mkdir -p src/{components/{layout,sections,animations,ui,projects},hooks,lib,content,styles}
```

#### **Step 4: Run Animation Engineer Agent**

Create a file `run-animations.txt`:

```
You are the Animation Engineer specializing in Next.js animations.

TASK: Build complete animation library

REQUIREMENTS FROM DESIGN SYSTEM:
[Paste key animations from design-system.md here]

CREATE:

1. lib/animations.ts
   - All animation presets (Framer Motion variants)
   - Three.js setup functions
   - Animation utilities
   - Easing functions
   - Scroll animation helpers

2. lib/three-helpers.ts
   - Flowing line generator
   - Canvas optimization
   - GPU acceleration setup
   - Responsive helpers

3. hooks/useScrollAnimation.ts
   - Scroll trigger logic
   - IntersectionObserver setup
   - Animation state management

4. hooks/useWindowSize.ts
   - Window resize detection
   - Responsive animation adjustments

5. components/animations/
   - FlowingLines.tsx (Three.js canvas component)
   - ScrollReveal.tsx (Generic scroll trigger)
   - TextAnimation.tsx (Text reveals)
   - Parallax.tsx (Depth effect)

6. ANIMATION_IMPLEMENTATION.md
   - How to use each animation
   - Performance notes
   - Browser compatibility

All code MUST be:
- Fully typed with TypeScript
- Optimized for 60fps performance
- Commented with usage examples
- Ready to import and use

DELIVERABLE: Production-ready animation library
```

**Run it:**
```bash
cd apar-website/src
claude-code run-prompt run-animations.txt --output animations-lib/
```

---

#### **Step 5: Run Component Builder Agent**

Create a file `run-components.txt`:

```
You are the React Component Builder specializing in animated UI.

TASK: Build all reusable components

USE THESE ANIMATIONS:
[Reference animation library and design system]

BUILD IN THIS ORDER:

1. components/ui/
   - Button.tsx (primary, secondary variants, loading states)
   - Card.tsx (base card with hover effects)
   - Badge.tsx (category badges)
   - Container.tsx (max-width wrapper)

2. components/layout/
   - Navigation.tsx (sticky nav with scroll effect)
   - Footer.tsx (brand, links, contact)
   - Layout.tsx (root wrapper)
   - Breadcrumb.tsx (for nested pages)

3. components/sections/
   - Hero.tsx (flowing lines, title, subtitle, CTA)
   - Services.tsx (4 service cards with staggered animation)
   - ProjectsPreview.tsx (featured projects grid)
   - CTA.tsx (call-to-action section)

4. components/projects/
   - ProjectCard.tsx (project card with hover)
   - ProjectGallery.tsx (grid with filtering)
   - ProjectHeader.tsx (hero for project pages)

REQUIREMENTS:
- All fully typed (TypeScript)
- Use Tailwind CSS only
- Import animations from lib/animations.ts
- Export prop interfaces
- Include JSDoc comments
- Responsive design (mobile-first)

DELIVERABLE: Complete component library (40+ components)
```

**Run it:**
```bash
claude-code run-prompt run-components.txt --output components-lib/
```

---

#### **Step 6: Run Page Builder Agent**

Create a file `run-pages.txt`:

```
You are the Page Specialist for Next.js app.

TASK: Build all pages using components

PAGES TO CREATE:

1. app/page.tsx (Home)
   - Navigation
   - Hero with animations
   - Services showcase
   - Featured projects (3-4)
   - CTA section
   - Footer

2. app/projects/page.tsx (Projects Gallery)
   - Page title
   - Filter controls
   - Complete projects grid
   - Responsive layout

3. app/projects/[id]/page.tsx (Project Detail)
   - Header with image
   - Breadcrumb
   - Metadata
   - Content sections
   - Image gallery
   - Related projects
   - CTA

4. app/about/page.tsx (About)
   - Team
   - Brand story
   - Services overview
   - Contact CTA

5. app/layout.tsx (Root Layout)
   - Navigation & Footer
   - Meta tags
   - Providers setup
   - Global styles

REQUIREMENTS:
- Use components from lib
- Add SEO metadata
- Wire up routing correctly
- Make all links work
- Responsive design

USE THIS DATA:
[Paste projects.json here]

DELIVERABLE: Complete, working website structure
```

**Run it:**
```bash
claude-code run-prompt run-pages.txt --output pages-output/
```

---

#### **Step 7: Run Asset Creator Agent**

Create a file `run-assets.txt`:

```
You are the Animation Creator specializing in branded assets.

TASK: Create multilingual A-letter animation GIF

SPECIFICATION:
- Dimensions: 400x400px
- Colors: Orange #FF6B35 on white background
- Each letter displays for ~1 second
- Smooth transition between letters (0.3-0.5s)
- Total loop: ~10 seconds
- Optimized: < 500KB file size

LANGUAGES (8 total):
1. English A
2. Hindi अ (Devanagari)
3. Gujarati આ
4. Tamil அ
5. Telugu ఆ
6. Bengali অ
7. French À
8. Spanish A

CREATION METHOD:
Use HTML5 Canvas or SVG to create:
1. Design shape for each letter
2. Animate transitions smoothly
3. Export as high-quality GIF
4. Optimize file size

ALSO CREATE:
- React component to display the GIF
- Alternative WebP/APNG format
- Usage documentation

DELIVERABLE: apar-a-animation.gif + React component
```

**Run it:**
```bash
claude-code run-prompt run-assets.txt --output assets-output/
```

---

### **PHASE 3: FINAL POLISH (Days 10-14)**

#### **Step 8: Run QA Agent**

Create a file `run-qa.txt`:

```
You are the Quality Assurance and Performance Specialist.

TASK: Test and optimize the complete website

TESTING CHECKLIST:

1. PERFORMANCE
   - Run Lighthouse audit
   - Measure Core Web Vitals
   - Check animation FPS (target 60)
   - Optimize bundle size
   - Analyze unused code

2. RESPONSIVE TESTING
   - Mobile: 375px width
   - Tablet: 768px width
   - Desktop: 1920px width
   - Test all animations on each

3. BROWSER TESTING
   - Chrome latest
   - Firefox latest
   - Safari latest
   - Check for console errors

4. ACCESSIBILITY
   - WCAG 2.1 AA compliance
   - Color contrast
   - Keyboard navigation
   - Screen reader testing
   - Prefers-reduced-motion respect

5. SEOQA
   - Meta tags present
   - Open Graph tags correct
   - Mobile-friendly
   - Structured data valid

CREATE REPORTS:
- PERFORMANCE_REPORT.md
- TESTING_RESULTS.md
- OPTIMIZATION_RECOMMENDATIONS.md
- ACCESSIBILITY_AUDIT.md

DELIVERABLE: Complete testing documentation + fixes
```

**Run it:**
```bash
claude-code run-prompt run-qa.txt --output qa-report/
```

---

## ⚡ QUICK REFERENCE: RUNNING AGENTS

### **Single Agent Execution**
```bash
claude-code run-prompt my-prompt.txt --output output-file.md
```

### **Interactive Agent (gets user input)**
```bash
claude-code interactive run-prompt my-prompt.txt
```

### **Async Execution (background)**
```bash
claude-code run-prompt my-prompt.txt --async --webhook https://your-webhook
```

### **Monitor Status**
```bash
claude-code status --job-id <job-id>
```

---

## 🔄 ITERATIVE WORKFLOW

Each agent can be run **multiple times** for refinement:

```bash
# First run - initial implementation
claude-code run-prompt run-components.txt --output components-v1/

# Review components, then refine
# Edit run-components.txt with feedback
claude-code run-prompt run-components.txt --output components-v2/

# Compare versions and pick the best
```

---

## 💡 PRO TIPS

1. **Be Specific in Prompts**
   - More detail = better results
   - Include examples from design system
   - Link to references (lusion.co patterns)

2. **Chain Agent Outputs**
   - Design System → use in all prompts
   - Architecture → use in component/page prompts
   - Projects.json → use in gallery prompt

3. **Break Large Tasks**
   - Instead of "build entire app"
   - Break into: components → pages → features

4. **Review & Iterate**
   - Each agent output is a starting point
   - You can refine and improve
   - Run agents multiple times

5. **Use Parallel Execution**
   - Once Phase 1 is done
   - Run Phase 2 agents in parallel
   - Save time on 2-4 week timeline

---

## 📊 EXPECTED OUTPUT SIZES

| Agent | Output Size | Time |
|-------|-----------|------|
| Research | ~50-100KB docs | 2-3 hrs |
| Content | ~30-50KB JSON | 30-60 min |
| Architecture | ~40-80KB docs | 1-2 hrs |
| Animation | ~60-100KB code | 2-3 hrs |
| Components | ~150-250KB code | 3-5 hrs |
| Pages | ~100-150KB code | 2-3 hrs |
| Assets | GIF + code | 1-2 hrs |
| QA | ~30-50KB reports | 1-2 hrs |

---

## 🆘 TROUBLESHOOTING

### **"Authentication Error"**
```bash
# Re-authenticate
export ANTHROPIC_API_KEY="your-key"
claude-code auth --verify
```

### **"Token Limit Exceeded"**
- Break prompt into smaller tasks
- Remove unnecessary examples
- Use opus-4-6 for complex tasks

### **"Timeout"**
- Increase timeout: `--timeout 3600`
- Run in background: `--async`
- Break into smaller steps

### **"Poor Output Quality"**
- Add more context to prompt
- Reference design system
- Include code examples
- Be more specific about requirements

---

## 📞 NEXT STEPS

1. **Copy the 8 prompt files** from this guide
2. **Customize them** with your brand details
3. **Run in sequence:** Research → Content → Architecture → Animations → Components → Pages → Assets → QA
4. **Review each output** and iterate if needed
5. **Assemble the final website**
6. **Deploy to Vercel**

---

**Ready to go? Start with Step 1 (Research Agent) and follow the flow! 🚀**

Each agent's output feeds into the next, creating a cohesive, high-quality website in 2-4 weeks.
