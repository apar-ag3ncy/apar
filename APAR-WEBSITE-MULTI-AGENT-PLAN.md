# APAR WEBSITE - MULTI-AGENT AGENTIC PLAN
**Timeline: 2-4 Weeks | Framework: Next.js 14+ with Three.js, Framer Motion, Tailwind CSS**

---

## 🎯 PROJECT OVERVIEW
Build a premium, animated 3D Next.js website inspired by lusion.co for Apar's branding and digital marketing agency, featuring:
- ✨ Flowing line animations and creative text placements
- 🎬 Animated project gallery with case studies (lusion.co style)
- 🤖 AI services preview (video generation, model shoots)
- 🎨 Brand colors: White background, Orange foreground (#FF6B35 or similar)
- 🌍 Multilingual A-letter animated GIF

---

## 👥 MULTI-AGENT ARCHITECTURE

### AGENT ROLES & RESPONSIBILITIES

#### **1. RESEARCH & DESIGN AGENT** 
*Specialized in animation research and design system creation*

**Primary Tasks:**
- Deep-dive research on lusion.co animations and interactions
- Document animation patterns (scroll-triggered, hover, parallax)
- Create design system guide with color palette, typography, spacing
- Research text placement best practices from premium design sites
- Document line animation techniques (SVG vs Three.js approaches)

**Key Deliverable:** `DESIGN_SYSTEM.md` with animation specifications

**Tools & Context:** Browser research, web scraping, design analysis

---

#### **2. CONTENT ARCHITECT AGENT**
*Manages project content organization and metadata structure*

**Primary Tasks:**
- Audit and organize existing client projects
- Create project categorization system
- Generate project metadata templates
- Extract and structure project descriptions
- Create case study frameworks
- Organize assets (images, videos, descriptions)

**Key Deliverable:** `projects.json` with organized project data, `PROJECT_METADATA.md`

**Tools & Context:** File management, data structure design, content curation

---

#### **3. FRONTEND ARCHITECT AGENT**
*Designs component architecture and Next.js structure*

**Primary Tasks:**
- Design folder structure for Next.js project
- Create component hierarchy and props interfaces
- Design page layouts and routing strategy
- Plan animation component library
- Create TypeScript interfaces for all data models
- Design state management approach

**Key Deliverable:** `ARCHITECTURE.md`, folder structure blueprint, TypeScript types

**Tools & Context:** Software architecture, Next.js best practices, TypeScript

---

#### **4. ANIMATION ENGINEER AGENT**
*Implements complex 3D animations and motion effects*

**Primary Tasks:**
- Build Three.js flowing line animation system
- Create scroll-triggered animation logic
- Implement hover effects and interactive animations
- Build parallax and text reveal animations
- Create animation utilities and hooks
- Optimize performance for smooth 60fps

**Key Deliverable:** Animation components, animation utility library, motion hooks

**Tools & Context:** Three.js, Framer Motion, Canvas APIs

---

#### **5. COMPONENT BUILDER AGENT**
*Creates reusable UI components and sections*

**Primary Tasks:**
- Build hero section component
- Create services showcase cards
- Build project gallery component with filtering
- Create responsive navigation
- Build footer and layout components
- Create button, card, and utility components

**Key Deliverable:** Component library in `/components`, fully typed and animated

**Tools & Context:** React, TypeScript, Tailwind CSS, component design

---

#### **6. PAGE BUILDER AGENT**
*Integrates components into complete pages*

**Primary Tasks:**
- Build home page with hero + services + featured projects
- Create projects gallery page with filtering and sorting
- Build individual project case study pages
- Create about/contact pages
- Wire up routing and navigation
- Implement meta tags and SEO

**Key Deliverable:** All `/app` pages, working navigation, SEO setup

**Tools & Context:** Next.js App Router, Layout structure, SEO

---

#### **7. AI ASSET CREATOR AGENT**
*Creates the multilingual A-letter GIF animation*

**Primary Tasks:**
- Design A-letter shape that transforms between languages
- Create animation frames for transitions
- Build frame-by-frame transformations
- Generate optimized GIF file
- Create HTML5 canvas or WebGL backup version

**Key Deliverable:** `apar-a-animation.gif`, animated component

**Tools & Context:** Canvas/SVG animation, GIF generation tools

---

#### **8. QUALITY & OPTIMIZATION AGENT**
*Ensures performance, accessibility, and testing*

**Primary Tasks:**
- Performance profiling and optimization
- Lighthouse audits
- Mobile responsiveness testing
- Animation smoothness verification
- Accessibility checks (WCAG compliance)
- Cross-browser testing
- Bundle size optimization

**Key Deliverable:** Performance report, optimization checklist, test results

**Tools & Context:** Performance tools, testing frameworks, browser DevTools

---

## 📋 DETAILED AGENT PROMPTS

### **PROMPT 1: RESEARCH & DESIGN AGENT**

```
You are the Design Research Specialist for Apar's premium agency website. Your mission is to deeply research and document animation patterns from world-class design sites, specifically lusion.co.

RESEARCH OBJECTIVES:
1. Visit lusion.co and analyze:
   - How lines flow and expand across the page
   - Text animation timing and reveal patterns
   - Scroll-triggered animation behavior
   - Hover interaction feedback
   - Navigation animation style
   - Project card animation patterns
   - Color usage and visual hierarchy

2. Create a comprehensive DESIGN_SYSTEM.md document including:
   
   SECTION 1: ANIMATION PATTERNS
   - Scroll Animations: Describe trigger points, easing functions, direction
   - Line Animations: SVG vs Three.js, stroke animation techniques
   - Text Reveals: Word by word, character by character patterns
   - Hover Effects: Micro-interactions on hover
   - Parallax: Depth and speed relationships
   
   SECTION 2: INTERACTION DESIGN
   - When animations trigger
   - Duration of each animation (in ms)
   - Easing curves used
   - Stagger timing for sequenced elements
   
   SECTION 3: VISUAL LANGUAGE
   - Color palette (white bg, orange #FF6B35, complementary colors)
   - Typography: Font families, weights, sizes
   - Spacing scale and grid
   - Shadows, gradients, borders
   
   SECTION 4: TEXT PLACEMENT STRATEGY
   - How text is positioned on hero
   - Line height and letter spacing
   - Text alignment patterns
   - Background contrast techniques
   
3. Create CODE_EXAMPLES.md with:
   - Framer Motion code examples for each pattern
   - Three.js setup for line animations
   - React hook patterns for animations
   - CSS animation alternatives where applicable

DELIVERABLE:
Create comprehensive design system documentation that all other agents can reference.
Save as: DESIGN_SYSTEM.md and CODE_EXAMPLES.md in /docs folder
```

---

### **PROMPT 2: CONTENT ARCHITECT AGENT**

```
You are the Content Organization Specialist for Apar's website. Your task is to structure and organize all client project content.

CONTENT AUDIT PROCESS:
1. Work with the user to gather:
   - All client projects (names, descriptions, outcomes)
   - Project categories (branding, marketing, digital, AI services)
   - Project images/visuals
   - Key metrics or results
   - Timeline of projects

2. Create PROJECT_METADATA.md with:
   - Each project as a structured entry
   - Category tags
   - Difficulty/complexity level
   - Key stakeholders
   - Project description (short and long form)
   - Visual assets needed

3. Generate projects.json with structure:
   
   {
     "projects": [
       {
         "id": "project-1",
         "title": "Project Name",
         "category": "branding|marketing|digital|ai",
         "description": "Short description",
         "longDescription": "Detailed case study text",
         "year": 2024,
         "tags": ["tag1", "tag2"],
         "metrics": {
           "metric1": "value",
           "metric2": "value"
         },
         "images": ["url1", "url2"],
         "featured": true
       }
     ],
     "categories": ["branding", "marketing", "digital", "ai"]
   }

4. Create CONTENT_CHECKLIST.md:
   - Images needed for each project
   - Missing descriptions
   - Missing metrics
   - Content TODOs

DELIVERABLE:
- projects.json (structured project data)
- PROJECT_METADATA.md (detailed project information)
- CONTENT_CHECKLIST.md (action items)
Save in: /content directory
```

---

### **PROMPT 3: FRONTEND ARCHITECT AGENT**

```
You are the Frontend Architecture Specialist for Apar's Next.js website. Design a scalable, type-safe architecture.

ARCHITECTURE TASKS:

1. Create ARCHITECTURE.md documenting:
   
   PROJECT STRUCTURE:
   apar-website/
   ├── app/                        # Next.js App Router
   │   ├── layout.tsx             # Root layout with navigation
   │   ├── page.tsx               # Home page
   │   ├── projects/
   │   │   ├── page.tsx           # Projects gallery
   │   │   └── [id]/page.tsx      # Individual project pages
   │   └── about/
   ├── components/
   │   ├── layout/
   │   │   ├── Navigation.tsx
   │   │   ├── Footer.tsx
   │   │   └── Layout.tsx
   │   ├── sections/
   │   │   ├── Hero.tsx
   │   │   ├── Services.tsx
   │   │   ├── ProjectsGallery.tsx
   │   │   └── CTA.tsx
   │   ├── animations/
   │   │   ├── FlowingLines.tsx
   │   │   ├── ScrollReveal.tsx
   │   │   ├── TextAnimation.tsx
   │   │   └── Parallax.tsx
   │   └── ui/
   │       ├── Button.tsx
   │       ├── Card.tsx
   │       ├── Badge.tsx
   │       └── ...
   ├── hooks/
   │   ├── useScrollAnimation.ts
   │   ├── useInView.ts
   │   └── useWindowSize.ts
   ├── lib/
   │   ├── animations.ts           # Animation utilities
   │   ├── classNames.ts
   │   └── constants.ts
   ├── styles/
   │   └── globals.css
   ├── content/
   │   ├── projects.json
   │   └── services.json
   └── public/
       ├── images/
       └── animations/

2. Create TYPESCRIPT_TYPES.ts with:
   
   // Project type
   interface Project {
     id: string;
     title: string;
     category: 'branding' | 'marketing' | 'digital' | 'ai';
     description: string;
     year: number;
     images: Image[];
     metrics: Record<string, string | number>;
   }
   
   // Animation props
   interface AnimationConfig {
     duration: number;
     delay: number;
     easing: string;
     trigger?: 'scroll' | 'hover' | 'immediate';
   }
   
   // Service type
   interface Service {
     id: string;
     title: string;
     description: string;
     icon: string;
     features: string[];
   }

3. Create STATE_MANAGEMENT.md:
   - Component state patterns
   - Context usage for theme, navigation
   - Data fetching strategy
   - Animation state management

4. Create ROUTING_PLAN.md:
   - Route structure
   - Dynamic routes
   - Meta data per route
   - Navigation flow

DELIVERABLE:
- ARCHITECTURE.md (complete structure)
- TYPESCRIPT_TYPES.ts (all interfaces)
- STATE_MANAGEMENT.md
- ROUTING_PLAN.md
Save in: /docs directory
```

---

### **PROMPT 4: ANIMATION ENGINEER AGENT**

```
You are the Animation Engineer specializing in high-performance 3D web animations. Build the animation foundation.

ANIMATION SYSTEM TASKS:

1. Create lib/animations.ts with:
   
   // Three.js flowing line generator
   export const createFlowingLines = (canvas: HTMLCanvasElement) => {
     // Returns animated lines that respond to scroll
   }
   
   // Framer Motion preset animations
   export const animations = {
     fadeInUp: { /* config */ },
     slideInLeft: { /* config */ },
     scaleIn: { /* config */ },
     // ... more presets matching design system
   }
   
   // Scroll animation logic
   export const useScrollTrigger = (element) => {
     // Returns scroll position percentage
   }
   
   // Text reveal animation helper
   export const getTextRevealVariants = (config) => {
     // Returns Framer Motion variants for text animation
   }

2. Create components/animations/:
   
   FlowingLines.tsx:
   - Three.js canvas for flowing line animations
   - Responsive to window size
   - Responds to scroll events
   - Optimized performance
   
   ScrollReveal.tsx:
   - Generic scroll-triggered reveal component
   - Configurable delay and duration
   - IntersectionObserver based
   
   TextAnimation.tsx:
   - Character-by-character animation
   - Word reveal animation
   - Line-by-line animation
   
   Parallax.tsx:
   - Depth-based parallax effect
   - Scroll-responsive
   - Performance optimized

3. Create hooks/useAnimation.ts:
   - useAnimationOnScroll: Trigger animations on scroll
   - useMousePosition: Track mouse for interactive effects
   - useWindowSize: Responsive animation adjustments
   - useAnimationPerformance: Monitor FPS and optimize

4. Create performance optimization:
   - GPU acceleration techniques
   - Lazy loading animations
   - Debouncing scroll handlers
   - Canvas performance monitoring

5. Create ANIMATION_GUIDE.md:
   - How to use each animation component
   - Performance best practices
   - Browser compatibility notes
   - Testing animations

DELIVERABLE:
- lib/animations.ts (animation utilities)
- components/animations/ (all animation components)
- hooks/useAnimation.ts (animation hooks)
- ANIMATION_GUIDE.md
Save in: /lib, /components/animations, /hooks directories
```

---

### **PROMPT 5: COMPONENT BUILDER AGENT**

```
You are the React Component Specialist. Build all reusable, animated UI components.

COMPONENT BUILDING TASKS:

1. Layout Components (components/layout/):
   
   Navigation.tsx:
   - Fixed/sticky navigation
   - Logo (with A-letter animation)
   - Menu items with hover effects
   - Mobile hamburger menu
   - Scroll effect (background fade, shadow)
   
   Footer.tsx:
   - Links to social media
   - Contact information
   - Newsletter signup
   - Brand statement
   
   Layout.tsx:
   - Root layout wrapper
   - Provides navigation and footer

2. Section Components (components/sections/):
   
   Hero.tsx:
   - Flowing line background animation
   - Hero title with text animation
   - Subtitle with reveal animation
   - CTA buttons with hover effects
   - Optional background video/gradient
   
   Services.tsx:
   - 4 service cards (Branding, Marketing, Digital, AI)
   - Card hover animations
   - Icon animations
   - Staggered reveal animation
   
   ProjectsPreview.tsx:
   - Featured projects grid
   - Project cards with image hover effects
   - View project CTA
   
   CTA.tsx:
   - Call-to-action section
   - Contact form or email link
   - Animated background elements

3. UI Components (components/ui/):
   
   Button.tsx:
   - Primary, secondary variants
   - Hover animation effects
   - Loading states
   - Size variants (sm, md, lg)
   
   Card.tsx:
   - Base card component
   - Hover effects
   - Shadow animations
   - Content alignment options
   
   Badge.tsx:
   - Service tags
   - Category badges
   - Animated entrance

4. Project Components (components/projects/):
   
   ProjectCard.tsx:
   - Project image with overlay
   - Hover reveal animation
   - Title, category, description
   - Link to project page
   
   ProjectGallery.tsx:
   - Grid layout
   - Filter by category
   - Project cards with animation
   - Masonry or grid layout option

5. All components must:
   - Be fully typed with TypeScript
   - Use Tailwind CSS for styling
   - Export prop interfaces
   - Include JSDoc comments
   - Follow component naming conventions

DELIVERABLE:
- components/layout/*.tsx (all layout components)
- components/sections/*.tsx (all section components)
- components/ui/*.tsx (all UI components)
- components/projects/*.tsx (project components)
Save in: /components directory
```

---

### **PROMPT 6: PAGE BUILDER AGENT**

```
You are the Page Builder Specialist. Assemble components into complete pages.

PAGE BUILDING TASKS:

1. Build app/page.tsx (Home Page):
   - Navigation (sticky)
   - Hero section with flowing lines
   - Services showcase
   - Featured projects grid (3-4 projects)
   - About/brand statement
   - CTA section
   - Footer

2. Build app/projects/page.tsx (Projects Gallery Page):
   - Page title with animation
   - Filter/sort controls
   - Full projects grid
   - Responsive masonry layout
   - Load more or pagination

3. Build app/projects/[id]/page.tsx (Project Details Page):
   - Project header with image
   - Breadcrumb navigation
   - Project metadata (client, year, category)
   - Detailed description sections
   - Challenge/solution/result sections
   - High-quality image gallery with scroll animations
   - Related projects carousel
   - CTA to next project or back

4. Build app/about/page.tsx (About Page):
   - Team introduction
   - Brand story
   - Services overview
   - Awards/recognition
   - Contact CTA

5. Build app/layout.tsx (Root Layout):
   - Provider setup (Framer Motion)
   - Navigation component
   - Footer component
   - Global styles
   - Meta tags

6. SEO & Meta Setup:
   - metadata object for each page
   - Open Graph tags
   - Twitter cards
   - Structured data (JSON-LD)

7. Wire up routing:
   - Nav links point to correct routes
   - Project links work correctly
   - Back buttons function
   - 404 handling

DELIVERABLE:
- app/page.tsx (home)
- app/projects/page.tsx (gallery)
- app/projects/[id]/page.tsx (detail)
- app/about/page.tsx (about)
- app/layout.tsx (root layout)
All with proper SEO and animations
```

---

### **PROMPT 7: AI ASSET CREATOR AGENT**

```
You are the Creative Animation Specialist. Create the iconic A-letter GIF animation.

MULTILINGUAL A-LETTER GIF TASKS:

1. Design Concept:
   - Base "A" shape that's elegant and recognizable
   - Smooth transformation between language variants
   - Each letter appears for 0.8-1 second
   - Smooth transition animation between letters (0.3-0.5s)
   - Optimized size (300x300px or 400x400px)

2. Language Variants (8 total):
   1. English A (Latin)
   2. Hindi अ (Devanagari A)
   3. Gujarati અ (Gujarati A)
   4. Tamil அ (Tamil A)
   5. Telugu అ (Telugu A)
   6. Bengali অ (Bengali A)
   7. French À or A
   8. Spanish A
   9. Portuguese A

3. Animation Flow:
   - Each letter morphs/fades into the next
   - Use consistent color scheme (orange #FF6B35 on white)
   - Smooth bezier curve transitions
   - Loop seamlessly
   - Total loop duration: ~10 seconds

4. Creation Methods (choose 1-2):
   
   Option A: Canvas Animation
   - Create using HTML5 Canvas
   - JavaScript animation loop
   - Export as MP4 then convert to GIF
   
   Option B: SVG + Lottie
   - Create SVG shapes for each letter
   - Use Lottie animation framework
   - Export as GIF or use Lottie player
   
   Option C: Figma Animation
   - Design in Figma
   - Animate with Figma plugins
   - Export as GIF

5. Deliverables:
   - apar-a-animation.gif (optimized, <500KB)
   - apar-a-animation.webp (alternative format)
   - React component wrapper
   - Usage documentation

6. Usage in Website:
   - Appears in Navigation logo area
   - Can be used in hero section
   - Animated entrance on page load

TECHNICAL SPECIFICATIONS:
- Format: GIF, APNG, or WebP
- Size: ~300x300px to 500x500px
- File size: < 500KB
- Colors: Orange (#FF6B35) on white or transparent
- Frame rate: 60fps equivalent smoothness
- Total duration: 8-12 seconds loop

DELIVERABLE:
- apar-a-animation.gif (main file)
- Alternative formats if needed
- React component to display
- Integration instructions
Save in: /public/animations directory
```

---

### **PROMPT 8: QUALITY & OPTIMIZATION AGENT**

```
You are the Quality Assurance & Performance Specialist. Ensure excellence across all metrics.

QA & OPTIMIZATION TASKS:

1. PERFORMANCE OPTIMIZATION:
   - Run Lighthouse audits (target: 90+ score)
   - Optimize bundle size:
     - Tree shake unused code
     - Code split pages
     - Lazy load components
     - Optimize images (WebP format)
   - Monitor Core Web Vitals:
     - Largest Contentful Paint (LCP) < 2.5s
     - First Input Delay (FID) < 100ms
     - Cumulative Layout Shift (CLS) < 0.1
   - Animation performance:
     - Monitor FPS (target: 60fps)
     - Profile with DevTools
     - GPU acceleration checks
     - Optimize Three.js rendering

2. RESPONSIVE TESTING:
   - Test on mobile (375px - 768px)
   - Test on tablet (768px - 1024px)
   - Test on desktop (1024px+)
   - Test on 4K displays
   - Verify animations work smoothly on all sizes
   - Check touch interactions on mobile

3. BROWSER COMPATIBILITY:
   - Chrome (latest)
   - Firefox (latest)
   - Safari (latest)
   - Edge (latest)
   - Verify animations display correctly
   - Check for console errors
   - Test form submissions

4. ACCESSIBILITY COMPLIANCE:
   - WCAG 2.1 AA standards
   - Color contrast ratios
   - Keyboard navigation
   - Screen reader testing
   - Semantic HTML
   - ARIA labels where needed
   - Animation respects prefers-reduced-motion

5. IMAGE OPTIMIZATION:
   - Convert to WebP format
   - Compress all images
   - Responsive images (srcset)
   - Lazy load below-fold images
   - Verify alt text on all images

6. CROSS-BROWSER TESTING:
   - CSS prefixes where needed
   - Feature detection
   - Fallbacks for unsupported features
   - Canvas fallbacks
   - Three.js compatibility checks

7. CREATE TESTING CHECKLIST:
   - Pre-launch testing items
   - Performance benchmarks
   - Device testing list
   - Accessibility audit results
   - Performance report

8. DEPLOYMENT SETUP:
   - Environment variables configured
   - Build optimization verified
   - Vercel deployment setup
   - Error monitoring (Sentry optional)
   - Analytics setup (if needed)

DELIVERABLE:
- PERFORMANCE_REPORT.md
- TESTING_CHECKLIST.md
- Optimization recommendations
- Deployment guide
Save in: /docs directory
```

---

## 🚀 HOW TO EXECUTE WITH CLAUDE CODE

### **SETUP INSTRUCTIONS**

1. **Install Claude Code CLI** (if not already):
   ```bash
   pip install claude-code
   ```

2. **Create your agents file** - Save this as `agents.yaml`:

```yaml
agents:
  - name: research-agent
    role: Design Research Specialist
    model: claude-opus-4-6  # or claude-sonnet-4-6
    prompt_file: prompts/research-agent.txt
    
  - name: content-agent
    role: Content Architect
    model: claude-opus-4-6
    prompt_file: prompts/content-agent.txt
    
  - name: architecture-agent
    role: Frontend Architect
    model: claude-opus-4-6
    prompt_file: prompts/architecture-agent.txt
    
  - name: animation-agent
    role: Animation Engineer
    model: claude-sonnet-4-6  # Sonnet is good for code
    prompt_file: prompts/animation-agent.txt
    
  - name: component-agent
    role: Component Builder
    model: claude-sonnet-4-6
    prompt_file: prompts/component-agent.txt
    
  - name: page-agent
    role: Page Builder
    model: claude-sonnet-4-6
    prompt_file: prompts/page-agent.txt
    
  - name: asset-agent
    role: AI Asset Creator
    model: claude-opus-4-6
    prompt_file: prompts/asset-agent.txt
    
  - name: qa-agent
    role: Quality & Optimization
    model: claude-sonnet-4-6
    prompt_file: prompts/qa-agent.txt
```

3. **Run agents sequentially**:

```bash
# Phase 1: Planning & Architecture (Days 1-3)
claude-code run agent:research-agent --output docs/design-system.md
claude-code run agent:content-agent --output content/projects.json
claude-code run agent:architecture-agent --output docs/architecture.md

# Phase 2: Foundation (Days 4-6)
claude-code run agent:animation-agent --output lib/animations.ts
claude-code run agent:component-agent --output components/

# Phase 3: Pages & Assets (Days 7-9)
claude-code run agent:page-agent --output app/
claude-code run agent:asset-agent --output public/animations/

# Phase 4: Polish & Launch (Days 10-14)
claude-code run agent:qa-agent --output docs/qa-report.md
```

### **ALTERNATIVE: RUN ALL AGENTS IN PARALLEL**

Create a `run-all-agents.sh` script:

```bash
#!/bin/bash

# Run all agents in parallel for faster execution
echo "🚀 Starting multi-agent build..."

claude-code run agent:research-agent &
PID1=$!

claude-code run agent:content-agent &
PID2=$!

claude-code run agent:architecture-agent &
PID3=$!

# Wait for phase 1 to complete
wait $PID1 $PID2 $PID3
echo "✅ Phase 1 complete: Research, Content, Architecture"

# Phase 2 - depends on phase 1
claude-code run agent:animation-agent &
PID4=$!

claude-code run agent:component-agent &
PID5=$!

wait $PID4 $PID5
echo "✅ Phase 2 complete: Animations, Components"

# And so on...
```

---

## 📅 DETAILED TIMELINE (14 DAYS)

### **WEEK 1: Foundation & Planning**

**Days 1-2: Research & Design**
- Research Agent explores lusion.co
- Creates DESIGN_SYSTEM.md
- Creates animation code examples
- **Deliverable:** Complete design system documentation

**Days 2-3: Content Organization**
- Content Agent audits your projects
- Structures projects.json
- Creates PROJECT_METADATA.md
- **Deliverable:** Organized project data ready to use

**Days 3-4: Architecture Planning**
- Architecture Agent designs folder structure
- Creates TypeScript types
- Plans routing and state management
- **Deliverable:** Complete architecture blueprint

**Day 4: Next.js Project Setup**
- Initialize Next.js 14 project
- Install dependencies (Three.js, Framer Motion, Tailwind)
- Set up folder structure
- Configure TypeScript
- **Command:**
  ```bash
  npx create-next-app@latest apar-website --typescript --tailwind
  cd apar-website
  npm install framer-motion three lenis
  ```

### **WEEK 2: Core Implementation**

**Days 5-6: Animation Foundation**
- Animation Engineer builds:
  - lib/animations.ts
  - components/animations/*.tsx
  - Animation hooks
  - Performance optimizations
- **Deliverable:** Complete animation library

**Days 6-7: Component Library**
- Component Builder creates:
  - Layout components (Navigation, Footer, Layout)
  - Section components (Hero, Services, ProjectsPreview)
  - UI components (Button, Card, Badge)
  - Project components
- **Deliverable:** Full component library

**Day 8: Asset Creation**
- Asset Agent creates multilingual A-letter GIF
- Creates React component wrapper
- Tests animations on different devices
- **Deliverable:** apar-a-animation.gif + React component

### **WEEK 3: Integration & Polish**

**Days 9-10: Page Assembly**
- Page Builder integrates components
- Creates all pages (home, projects, project detail, about)
- Wires up routing
- Adds SEO meta tags
- **Deliverable:** Complete website functionality

**Days 11-12: Content Integration**
- Populate pages with actual project data
- Add team information
- Set up contact forms/links
- Optimize images

**Days 13-14: Testing & Deployment**
- QA Agent runs comprehensive tests
- Performance optimization
- Accessibility audits
- Cross-browser testing
- Deploy to Vercel
- **Deliverable:** Live website at your domain

---

## 📦 TECH STACK

```
Frontend Framework: Next.js 14+ (App Router)
Language: TypeScript
Styling: Tailwind CSS
Animations: Framer Motion + Three.js
State: React Context
Data: Static JSON (projects.json)
Hosting: Vercel
SEO: Next.js Metadata API
Analytics: Optional (Vercel Analytics or Google Analytics)
```

### **Dependencies to Install:**

```bash
npm install \
  next@latest \
  react@latest \
  react-dom@latest \
  typescript \
  tailwindcss \
  postcss \
  autoprefixer \
  framer-motion \
  three \
  lenis \
  clsx \
  class-variance-authority
```

---

## 🎨 COLOR PALETTE

```css
/* Brand Colors */
--primary-orange: #FF6B35;      /* Main brand orange */
--primary-white: #FFFFFF;       /* Background */
--text-dark: #1A1A1A;           /* Text color */
--text-light: #666666;          /* Secondary text */

/* Accent Colors */
--accent-orange-light: #FFB399;
--accent-orange-dark: #E55A2B;
--border-light: #E0E0E0;
--bg-light: #F9F9F9;
```

---

## 📂 PROJECT FILE STRUCTURE

```
apar-website/
├── app/
│   ├── layout.tsx
│   ├── page.tsx              (home)
│   ├── projects/
│   │   ├── page.tsx          (gallery)
│   │   └── [id]/
│   │       └── page.tsx      (project detail)
│   ├── about/
│   │   └── page.tsx
│   └── api/                  (future: contact form)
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
│   ├── animations/
│   │   ├── FlowingLines.tsx
│   │   ├── ScrollReveal.tsx
│   │   ├── TextAnimation.tsx
│   │   └── Parallax.tsx
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Badge.tsx
│   │   └── ...
│   └── projects/
│       ├── ProjectCard.tsx
│       └── ProjectGallery.tsx
├── hooks/
│   ├── useScrollAnimation.ts
│   ├── useInView.ts
│   └── useMousePosition.ts
├── lib/
│   ├── animations.ts
│   ├── classNames.ts
│   └── constants.ts
├── styles/
│   └── globals.css
├── content/
│   ├── projects.json
│   └── services.json
├── public/
│   ├── images/
│   └── animations/
│       └── apar-a-animation.gif
├── docs/                      (agent outputs)
│   ├── DESIGN_SYSTEM.md
│   ├── ARCHITECTURE.md
│   └── ...
└── README.md
```

---

## ✅ SUCCESS METRICS

By end of Day 14, you should have:

✅ **Performance:**
- Lighthouse score: 90+
- LCP: < 2.5s
- Animation FPS: 60fps
- Bundle size: < 500KB (gzipped)

✅ **Features:**
- 4 pages (home, projects, project detail, about)
- 20+ components fully animated
- All projects displayed with lusion.co-style animations
- A-letter multilingual GIF working
- Responsive on all devices

✅ **Quality:**
- WCAG 2.1 AA accessibility
- Cross-browser compatible
- Mobile-optimized
- SEO-ready
- Zero console errors

✅ **Deployment:**
- Live on Vercel
- Custom domain configured
- Analytics enabled
- Environment variables set up

---

## 🎯 NEXT STEPS

1. **Gather your project assets:**
   - Project names, descriptions, images
   - Client information
   - Metrics and results
   - Any case study content

2. **Prepare your brand info:**
   - Team members (if applicable)
   - Brand story
   - Services descriptions
   - Contact information

3. **Choose your domain:**
   - Apar.co, Apardesigns.com, etc.
   - Set up Vercel deployment

4. **Run the agents:**
   - Follow the execution plan above
   - Coordinate with agents sequentially or in parallel
   - Review deliverables at each stage

5. **Iterate & Polish:**
   - Share feedback with agents
   - Make refinements
   - Test thoroughly before launch

---

## 🤝 AGENT COORDINATION

**Key Communication Points:**

1. **Design System** (Research Agent) → All other agents
   - Reference this for color, typography, animation patterns

2. **Architecture** (Architecture Agent) → Component & Page Agents
   - Use TypeScript interfaces for type safety
   - Follow folder structure

3. **Projects Data** (Content Agent) → Component Agent
   - Use projects.json structure to build gallery components

4. **Animation Library** (Animation Agent) → Component & Page Agents
   - Import and use these animations in all components

5. **Quality Report** (QA Agent) → Final refinement stage
   - Address any performance or accessibility issues

---

## 📞 SUPPORT & CUSTOMIZATION

This plan is flexible! You can:
- Run agents in different order
- Extend timelines for more polish
- Add more agents for specific features
- Modify agents' prompts for your specific needs
- Run agents multiple times for iterations

The modular agent approach allows you to:
- Work on parallel tracks
- Get feedback and iterate
- Scale complexity up or down
- Bring in additional agents for specific features

---

**READY TO BUILD? Let's go! 🚀**

Start with Agent 1 (Research Agent) and follow the timeline. Each agent's output feeds into the next, creating a cohesive, high-quality website.

Questions about any agent? I can refine prompts, add more details, or create additional specialized agents for specific features!
