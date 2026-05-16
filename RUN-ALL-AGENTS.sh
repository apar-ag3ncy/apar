#!/bin/bash

# ============================================================================
# APAR WEBSITE - FULLY AUTOMATED AGENT EXECUTION
# Run this script and it builds your entire website automatically
# ============================================================================

set -e  # Exit on error

echo "🚀 APAR Website - Full Automated Build"
echo "========================================"
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo -e "${RED}❌ Error: package.json not found. Please run this script from your Next.js project root.${NC}"
    exit 1
fi

echo -e "${BLUE}📋 Step 1: Installing GSAP${NC}"
npm install gsap
echo -e "${GREEN}✅ GSAP installed${NC}"
echo ""

echo -e "${BLUE}📋 Step 2: Creating folder structure${NC}"
mkdir -p lib hooks utilities
mkdir -p components/{layout,sections,portfolio,ui,projects}
mkdir -p content
mkdir -p public/animations
echo -e "${GREEN}✅ Folders created${NC}"
echo ""

echo -e "${BLUE}📋 Step 3: Setting up mock data${NC}"
if [ -f "/Users/swayamzinzuwadia/Documents/Code/Apar/MOCK-DATA.json" ]; then
    cp /Users/swayamzinzuwadia/Documents/Code/Apar/MOCK-DATA.json content/projects.json
    cp /Users/swayamzinzuwadia/Documents/Code/Apar/MOCK-DATA.json content/portfolio-data.json
    echo -e "${GREEN}✅ Mock data copied${NC}"
else
    echo -e "${YELLOW}⚠️  MOCK-DATA.json not found at expected location${NC}"
fi
echo ""

echo -e "${BLUE}📋 Step 4: Running Agent 4B (GSAP Specialist)${NC}"
echo -e "${YELLOW}This will take ~45 minutes...${NC}"

claude-code --model claude-opus-4-6 << 'AGENT_4B_END'
You are the GSAP Animation Specialist for Apar's immersive portfolio website.

TASK: Create complete, production-ready GSAP animations. Write files directly to the project.

OUTPUT STRUCTURE: Write complete TypeScript files ready for immediate use.

DELIVERABLE 1: lib/gsap-animations.ts
- setupHorizontalScroll() function
- createClientTransition() function
- animateWorkItem() function
- createReturnHomeAnimation() function
- All fully typed with TypeScript
- All exported properly
- Production ready
- 60fps optimized

DELIVERABLE 2: hooks/useHorizontalScroll.ts
- Register ScrollTrigger and Observer plugins
- Pin container during vertical scroll
- Link vertical scroll to horizontal movement
- Calculate current client index
- Trigger route changes at 85% of section
- Callback on portfolio complete
- Fully typed TypeScript
- Use proxy objects for performance
- Include JSDoc comments

DELIVERABLE 3: hooks/usePortfolioNavigation.ts
- Track active client ID
- Update Next.js router without page reload
- Manage browser history
- Handle back/forward buttons
- Sync with URL bar

DELIVERABLE 4: hooks/useWorkItemAnimation.ts
- Stagger animation for work items (0.15s between)
- 3D rotation entrance (rotateY 45° to 0°)
- Hover effect (scale 1.05)
- Scroll-triggered animations

DELIVERABLE 5: utilities/scrollTrigger-config.ts
- ScrollTrigger settings
- Mobile optimization
- Performance settings
- Refresh handlers

WRITE ALL 5 FILES NOW WITH COMPLETE, PRODUCTION-READY CODE.
AGENT_4B_END

echo -e "${GREEN}✅ Agent 4B (GSAP) Complete${NC}"
echo ""

echo -e "${BLUE}📋 Step 5: Running Agent 5 (Component Builder)${NC}"
echo -e "${YELLOW}This will take ~60 minutes...${NC}"

claude-code --model claude-opus-4-6 << 'AGENT_5_END'
You are the React Component Builder for Apar's website.

TASK: Build all React components. Write files directly to the project.

CONTEXT:
- Next.js 14 with App Router
- TypeScript required
- Tailwind CSS for styling
- GSAP hooks available in lib/
- Design: #FF6B35 orange, white background

WRITE THESE FILES:

Layout Components:
- components/layout/Navigation.tsx (sticky nav with logo, menu, scroll effects)
- components/layout/Footer.tsx (brand, links, contact)
- components/layout/Layout.tsx (root wrapper)

Section Components:
- components/sections/Hero.tsx (title, subtitle, 3D background, CTA)
- components/sections/Services.tsx (4 cards: branding, marketing, digital, ai)
- components/sections/ProjectsPreview.tsx (featured projects grid)
- components/sections/CTA.tsx (call-to-action section)

Portfolio Components:
- components/portfolio/HorizontalScroll.tsx (main scroll container, uses useHorizontalScroll)
- components/portfolio/ClientPortfolioSection.tsx (full-width client section)
- components/portfolio/WorkItem.tsx (project card 384x384px)

UI Components:
- components/ui/Button.tsx (primary, secondary variants)
- components/ui/Card.tsx (base card with shadows)
- components/ui/Badge.tsx (category tags)
- components/ui/Container.tsx (max-width wrapper)

Project Components:
- components/projects/ProjectCard.tsx (gallery card)
- components/projects/ProjectGallery.tsx (grid with filtering)

Asset Components:
- components/ALetterAnimation.tsx (displays A-letter GIF)

REQUIREMENTS:
- ALL files must be complete, production-ready code
- Fully typed with TypeScript
- Tailwind CSS only
- Mobile-first responsive
- Lazy load images
- Export prop interfaces
- JSDoc comments
- No placeholder code
- Ready to use immediately

WRITE ALL 15 COMPONENTS NOW WITH COMPLETE CODE.
AGENT_5_END

echo -e "${GREEN}✅ Agent 5 (Components) Complete${NC}"
echo ""

echo -e "${BLUE}📋 Step 6: Running Agent 6 (Page Builder)${NC}"
echo -e "${YELLOW}This will take ~45 minutes...${NC}"

claude-code --model claude-opus-4-6 << 'AGENT_6_END'
You are the Page Builder for Apar's Next.js 14 website.

TASK: Build all pages. Write files directly to the project.

CONTEXT:
- All components ready in components/ folder
- Mock data in content/{projects,portfolio-data}.json
- GSAP hooks ready
- TypeScript + Tailwind configured
- App Router (Next.js 14+)

WRITE THESE FILES:

1. app/page.tsx (Home)
   - Imports: Navigation, Hero, Services, ProjectsPreview, CTA, Footer
   - Full-width sections
   - SEO metadata

2. app/layout.tsx (Root Layout)
   - Navigation, Footer, Providers, Meta tags, Global styles

3. app/portfolio/layout.tsx (Portfolio Layout)
   - Portfolio-specific layout wrapper

4. app/portfolio/[clientId]/page.tsx (Dynamic Portfolio)
   - Load content/portfolio-data.json
   - Get client by [clientId]
   - Render HorizontalScroll component
   - Set SEO metadata

5. app/projects/page.tsx (Projects Gallery)
   - Load content/projects.json
   - Display ProjectGallery component
   - Filtering by category

6. app/projects/[id]/page.tsx (Project Details)
   - Load content/projects.json
   - Get project by [id]
   - Display case study with metrics
   - Image gallery

REQUIREMENTS:
- ALL pages must be complete, production-ready code
- Fully functional routes
- SEO metadata on each page
- Mobile responsive
- Proper error handling
- No console errors
- Type-safe imports

WRITE ALL 6 PAGES NOW WITH COMPLETE CODE.
AGENT_6_END

echo -e "${GREEN}✅ Agent 6 (Pages) Complete${NC}"
echo ""

echo -e "${BLUE}📋 Step 7: Running Agent 7 (Asset Creator)${NC}"
echo -e "${YELLOW}This will take ~30 minutes...${NC}"

claude-code --model claude-opus-4-6 << 'AGENT_7_END'
You are the Asset Creator for Apar's brand.

TASK: Create multilingual A-letter animation. Write files directly to project.

SPECIFICATION:
- Dimensions: 400x400px
- Format: GIF (high quality)
- Colors: Orange #FF6B35 on white
- File size: < 500KB optimized
- Each letter: ~1 second visible
- Transitions: 0.3-0.5 seconds smooth
- Total loop: ~10 seconds
- Frame rate: 60fps equivalent

LANGUAGES (8 VARIANTS):
1. English A (Latin)
2. Hindi अ (Devanagari)
3. Gujarati આ (Gujarati script)
4. Tamil அ (Tamil script)
5. Telugu ఆ (Telugu script)
6. Bengali অ (Bengali script)
7. French À (accented)
8. Spanish A

WRITE THESE FILES:

1. public/animations/apar-a-animation.gif
   - Animated GIF file with all 8 language variants
   - Smooth morphing transitions
   - High quality, optimized
   - Seamless loop

2. public/animations/apar-a-animation.webp
   - Alternative WebP format
   - Same animation
   - Optimized for web

3. components/ALetterAnimation.tsx
   - React component wrapper
   - Displays the GIF
   - Responsive sizing
   - Fallback text
   - Fully typed TypeScript
   - Can be used in Navigation

PROVIDE:
- Complete GIF file (or HTML Canvas code to generate it)
- Complete WebP file
- Complete React component

WRITE ALL FILES NOW WITH COMPLETE CODE AND ASSETS.
AGENT_7_END

echo -e "${GREEN}✅ Agent 7 (Assets) Complete${NC}"
echo ""

echo -e "${GREEN}✅✅✅ ALL AGENTS COMPLETE! ✅✅✅${NC}"
echo ""

echo -e "${BLUE}📋 Step 8: Final setup${NC}"
npm install gsap
echo -e "${GREEN}✅ Dependencies installed${NC}"
echo ""

echo -e "${YELLOW}════════════════════════════════════════${NC}"
echo -e "${GREEN}🎉 SUCCESS! Your website is ready!${NC}"
echo -e "${YELLOW}════════════════════════════════════════${NC}"
echo ""

echo -e "${BLUE}Next steps:${NC}"
echo ""
echo "1. Start development server:"
echo -e "   ${YELLOW}npm run dev${NC}"
echo ""
echo "2. Open in browser:"
echo -e "   ${YELLOW}http://localhost:3000${NC}"
echo ""
echo "3. Verify everything works:"
echo "   - Home page loads ✓"
echo "   - Hero animations play ✓"
echo "   - Portfolio scroll works ✓"
echo "   - Routes change smoothly ✓"
echo "   - No console errors ✓"
echo ""
echo "4. Deploy to Vercel:"
echo -e "   ${YELLOW}git add . && git commit -m 'Complete website' && git push${NC}"
echo ""
echo -e "${GREEN}That's it! Your website is complete! 🚀${NC}"
echo ""
