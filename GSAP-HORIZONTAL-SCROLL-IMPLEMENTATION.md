# GSAP HORIZONTAL SCROLL IMPLEMENTATION
**Advanced Horizontal Scrolling with Route Transitions**

---

## 🎬 VISION: IMMERSIVE CLIENT PORTFOLIO EXPERIENCE

Instead of traditional project pages, users experience:

```
HOME
  ↓ (smooth transition)
CLIENT 1 PORTFOLIO
  ├─ Horizontal scroll through all client 1 work
  ├─ Each project slides in/out with animations
  └─ Route: /portfolio/client-1
  
When scroll reaches end:
  ↓ (seamless slide + route change)
  
CLIENT 2 PORTFOLIO
  ├─ Horizontal scroll through all client 2 work
  └─ Route: /portfolio/client-2
  
(repeat for all clients)

When all clients are viewed:
  ↓ (smooth transition back)
  
HOME (full circle)
```

---

## 🎯 KEY FEATURES

### **1. Infinite Horizontal Scroll**
- Vertical scroll = Horizontal content movement
- User scrolls down, content moves left → right
- Seamless looping experience
- GSAP ScrollTrigger for scroll linking

### **2. Client Section Transitions**
- When user reaches end of Client 1 work
- Smooth slide transition to Client 2
- **Route changes silently** (no page reload)
- New content loads seamlessly

### **3. Dynamic Route Management**
- Routes change: `/portfolio/client-1` → `/portfolio/client-2`
- Browser history tracked (can use back button)
- No full page reloads
- Smooth URL transitions

### **4. Return to Home**
- After viewing all clients
- Smooth reverse transition
- Route changes back to `/`
- All animations reverse smoothly

---

## 📦 TECH STACK ADDITIONS

Add to your dependencies:

```bash
npm install gsap
npm install next/router  # Already in Next.js
```

Key GSAP modules:
- `gsap` - Core animation library
- `ScrollTrigger` - Scroll-linked animations
- `Observer` - Custom scroll behavior

---

## 🏗️ ARCHITECTURE UPDATE

### **New Component Structure**

```
components/
├── portfolio/
│   ├── HorizontalScroll.tsx          ← GSAP container
│   ├── ClientPortfolioSection.tsx    ← Single client section
│   ├── WorkItem.tsx                  ← Individual project card
│   ├── PortfolioTransition.tsx       ← Route transition handler
│   └── usePortfolioScroll.ts         ← GSAP scroll hook
├── ...existing components
```

### **Pages Structure**

```
app/
├── page.tsx                          (home)
├── portfolio/
│   ├── layout.tsx                    (portfolio layout)
│   ├── [clientId]/
│   │   └── page.tsx                  (dynamic portfolio page)
│   └── all-clients/                  (streaming view)
│       └── page.tsx                  (all clients horizontally)
```

### **Data Structure**

```typescript
// content/portfolio-data.json
{
  "clients": [
    {
      "id": "client-1",
      "name": "Client Name",
      "description": "Brand positioning for...",
      "works": [
        {
          "id": "work-1",
          "title": "Project Name",
          "category": "branding|marketing|digital|ai",
          "description": "Project description",
          "image": "url",
          "metrics": "...",
          "beforeAfter": ["before.jpg", "after.jpg"]
        }
        // more works...
      ]
    },
    // more clients...
  ]
}
```

---

## 🎨 GSAP ANIMATION PATTERNS

### **Pattern 1: Vertical Scroll → Horizontal Content Movement**

```javascript
// Hook: useHorizontalScroll.ts
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const useHorizontalScroll = (containerRef) => {
  useEffect(() => {
    const container = containerRef.current;
    const horizontalScroll = gsap.to(container, {
      x: () => -(container.scrollWidth - window.innerWidth),
      ease: "none",
      scrollTrigger: {
        trigger: container,
        pin: true,
        scrub: 1,              // Smooth scrubbing
        end: () => "+=" + (container.scrollWidth - window.innerWidth),
        onUpdate: (self) => {
          // Handle route changes at scroll progress points
          handleRouteTransition(self.progress);
        }
      }
    });

    return () => {
      horizontalScroll.kill();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [containerRef]);
};
```

### **Pattern 2: Client Section Transition (Slide + Route Change)**

```javascript
// When scroll progress hits ~90% of current client section
const handleRouteTransition = async (scrollProgress) => {
  const clientIndex = Math.floor(scrollProgress * clients.length);
  const currentClientId = clients[clientIndex]?.id;
  
  if (currentClientId && currentClientId !== activeClientId) {
    // Smooth transition animation
    gsap.to(sectionRef.current, {
      opacity: 0.9,
      scale: 0.95,
      duration: 0.5,
      ease: "power2.inOut"
    });
    
    // Change route silently (no page reload)
    await router.push(`/portfolio/${currentClientId}`, undefined, { 
      shallow: true  // Prevent full page reload
    });
    
    // Fade back in
    gsap.to(sectionRef.current, {
      opacity: 1,
      scale: 1,
      duration: 0.5,
      ease: "power2.inOut"
    });
    
    setActiveClientId(currentClientId);
  }
};
```

### **Pattern 3: Work Item Reveal Animation**

```javascript
// Individual project cards slide in and out
export const useWorkItemAnimation = (itemRef, index) => {
  useEffect(() => {
    gsap.fromTo(itemRef.current,
      {
        opacity: 0,
        x: 100,
        rotateY: 45
      },
      {
        opacity: 1,
        x: 0,
        rotateY: 0,
        duration: 0.8,
        delay: index * 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: itemRef.current,
          start: "left center",
          end: "center center"
        }
      }
    );
  }, [itemRef, index]);
};
```

### **Pattern 4: Stagger Animation for Multiple Work Items**

```javascript
// All work items for a client appear in sequence
gsap.to(workItems, {
  opacity: 1,
  x: 0,
  stagger: 0.15,           // 150ms between each
  duration: 0.6,
  ease: "power2.out",
  scrollTrigger: {
    trigger: containerRef,
    start: "left 80%"
  }
});
```

### **Pattern 5: Return to Home Transition**

```javascript
// When user reaches the very end of all clients
const handleReturnHome = async () => {
  // Reverse animation
  gsap.to(portfolioContainer, {
    duration: 1,
    opacity: 0,
    y: 50,
    ease: "power2.inOut"
  });
  
  // Wait for animation
  await new Promise(r => setTimeout(r, 1000));
  
  // Change route back to home
  await router.push('/', undefined, { shallow: true });
  
  // Reset state
  gsap.to(portfolioContainer, {
    duration: 0.5,
    opacity: 1,
    y: 0
  });
};
```

---

## 📄 DETAILED AGENT PROMPTS

### **NEW: AGENT 4B - GSAP ANIMATION SPECIALIST**

Add this as a specialized agent after Agent 4 (Animation Engineer):

```
You are the GSAP Animation Specialist for Apar's portfolio experience.

TASK: Build sophisticated GSAP scroll-linked animations for horizontal scrolling portfolio.

REQUIREMENTS:

1. Create lib/gsap-animations.ts with:

   export const setupHorizontalScroll = (containerRef) => {
     // Pin container and link vertical scroll to horizontal movement
     // Return cleanup function
   }
   
   export const createClientTransition = (fromClientId, toClientId) => {
     // Smooth fade/scale animation between client sections
     // Change route during transition
     // Return promise when complete
   }
   
   export const animateWorkItem = (itemRef, index) => {
     // Individual work item entrance animation
     // 3D rotation + fade in
   }
   
   export const createReturnHomeAnimation = (containerRef) => {
     // Reverse all animations and return to home
   }

2. Create hooks/useHorizontalScroll.ts:
   - Pin container during scroll
   - Convert vertical scroll to horizontal movement
   - Manage scroll progress
   - Handle route transitions at specific scroll points
   - Performance optimized (use proxy objects)

3. Create hooks/usePortfolioNavigation.ts:
   - Track current client
   - Handle route changes without page reload
   - Manage browser history
   - Handle back/forward buttons

4. Create hooks/useWorkItemAnimation.ts:
   - Animate individual project cards
   - Stagger animations for multiple items
   - Trigger on scroll
   - Handle viewport visibility

5. Create utilities/scrollTrigger-config.ts:
   - ScrollTrigger configuration presets
   - Refresh on window resize
   - Optimization settings
   - Mobile considerations

SPECIFIC FEATURES:

1. Horizontal Scroll System:
   - User scrolls down vertically
   - Content moves horizontally (left to right)
   - Smooth scrubbing (1 = 1px scroll = 1px animation)
   - Container stays pinned during horizontal scroll

2. Client Transitions:
   - When scroll reaches 90% of current client section
   - Trigger smooth transition animation
   - Change route silently (no page reload)
   - New client section fades/slides in
   - Seamless experience (no loading states visible)

3. Route Management:
   - Route: / (home)
   - Route: /portfolio/[clientId] (client portfolio)
   - Route changes via Next.js router
   - Browser back/forward works
   - No page reloads during transitions

4. Return Home:
   - After viewing last client's last work item
   - Show "Return to Home" prompt or auto-trigger
   - Smooth reverse animation
   - Route changes back to /
   - Home page loads seamlessly

PERFORMANCE REQUIREMENTS:
- 60fps smooth animations
- No layout shifts (use transform only)
- GPU acceleration enabled
- Optimize ScrollTrigger (kill unused triggers)
- Lazy load images for work items
- Debounce window resize

BROWSER COMPATIBILITY:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Fallback for no-js scenario

DELIVERABLE:
- Complete GSAP animation library
- All hooks implemented
- Ready to use in components
- Well documented with JSDoc
```

---

## 🧩 COMPONENT IMPLEMENTATIONS

### **1. HorizontalScroll.tsx**

```typescript
// components/portfolio/HorizontalScroll.tsx
'use client';

import { useRef, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useHorizontalScroll } from '@/hooks/useHorizontalScroll';
import ClientPortfolioSection from './ClientPortfolioSection';
import portfolioData from '@/content/portfolio-data.json';

export default function HorizontalScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const [activeClientIndex, setActiveClientIndex] = useState(0);

  // Setup GSAP horizontal scroll
  useHorizontalScroll(containerRef, {
    onClientChange: (clientIndex) => {
      if (clientIndex !== activeClientIndex) {
        const clientId = portfolioData.clients[clientIndex]?.id;
        if (clientId) {
          router.push(`/portfolio/${clientId}`, { shallow: true });
          setActiveClientIndex(clientIndex);
        }
      }
    },
    onComplete: async () => {
      // When user scrolls to the very end
      await router.push('/', { shallow: true });
    }
  });

  return (
    <div
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden bg-white"
    >
      {/* Horizontal scrolling container */}
      <div className="flex h-full">
        {portfolioData.clients.map((client, index) => (
          <ClientPortfolioSection
            key={client.id}
            client={client}
            index={index}
            isActive={index === activeClientIndex}
          />
        ))}

        {/* Return to home section */}
        <div className="w-screen h-screen flex-shrink-0 flex items-center justify-center bg-gradient-to-b from-white to-orange-50">
          <div className="text-center">
            <h2 className="text-4xl font-bold mb-4">Thank you for exploring our work</h2>
            <p className="text-xl text-gray-600 mb-8">Ready to start your project?</p>
            <button 
              onClick={() => router.push('/contact')}
              className="px-8 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600"
            >
              Get in Touch
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
```

### **2. ClientPortfolioSection.tsx**

```typescript
// components/portfolio/ClientPortfolioSection.tsx
'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import WorkItem from './WorkItem';
import { Client } from '@/lib/types';

interface ClientPortfolioSectionProps {
  client: Client;
  index: number;
  isActive: boolean;
}

export default function ClientPortfolioSection({
  client,
  index,
  isActive
}: ClientPortfolioSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  // Animate title entrance
  useEffect(() => {
    if (isActive && titleRef.current) {
      gsap.fromTo(titleRef.current,
        {
          opacity: 0,
          y: 30
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out"
        }
      );
    }
  }, [isActive]);

  return (
    <section
      ref={sectionRef}
      className="w-screen h-screen flex-shrink-0 relative p-12 overflow-hidden"
    >
      {/* Client Header */}
      <div ref={titleRef} className="mb-12">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          {client.name}
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl">
          {client.description}
        </p>
      </div>

      {/* Work Items Horizontal Scroll */}
      <div className="relative h-[calc(100%-200px)] overflow-x-auto scrollbar-hide">
        <div className="flex gap-8 h-full">
          {client.works.map((work, workIndex) => (
            <WorkItem
              key={work.id}
              work={work}
              index={workIndex}
              clientIndex={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
```

### **3. WorkItem.tsx**

```typescript
// components/portfolio/WorkItem.tsx
'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import Image from 'next/image';
import { Work } from '@/lib/types';

interface WorkItemProps {
  work: Work;
  index: number;
  clientIndex: number;
}

export default function WorkItem({ work, index, clientIndex }: WorkItemProps) {
  const itemRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  // Stagger animation for each work item
  useEffect(() => {
    if (itemRef.current) {
      // Initial state
      gsap.set(itemRef.current, {
        opacity: 0,
        x: 50,
        rotateY: 45
      });

      // Animate in
      gsap.to(itemRef.current, {
        opacity: 1,
        x: 0,
        rotateY: 0,
        duration: 0.8,
        delay: index * 0.15,
        ease: "power3.out"
      });

      // Hover effect
      itemRef.current.addEventListener('mouseenter', () => {
        gsap.to(imageRef.current, {
          scale: 1.05,
          duration: 0.3,
          ease: "power2.out"
        });
      });

      itemRef.current.addEventListener('mouseleave', () => {
        gsap.to(imageRef.current, {
          scale: 1,
          duration: 0.3,
          ease: "power2.out"
        });
      });
    }
  }, [index]);

  return (
    <div
      ref={itemRef}
      className="w-96 h-96 flex-shrink-0 rounded-xl overflow-hidden shadow-lg bg-white cursor-pointer"
    >
      {/* Image Container */}
      <div
        ref={imageRef}
        className="relative w-full h-full overflow-hidden"
      >
        <Image
          src={work.image}
          alt={work.title}
          fill
          className="object-cover"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
          <div>
            <h3 className="text-white font-bold text-lg mb-2">{work.title}</h3>
            <p className="text-white/90 text-sm">{work.category}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
```

### **4. useHorizontalScroll.ts Hook**

```typescript
// hooks/useHorizontalScroll.ts
'use client';

import { useEffect, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { Observer } from 'gsap/dist/Observer';

gsap.registerPlugin(ScrollTrigger, Observer);

interface HorizontalScrollOptions {
  onClientChange?: (clientIndex: number) => void;
  onComplete?: () => void;
}

export const useHorizontalScroll = (
  containerRef: React.RefObject<HTMLDivElement>,
  options: HorizontalScrollOptions = {}
) => {
  const { onClientChange, onComplete } = options;

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const proxy = { x: 0 },
      proxyAnimation = gsap.to(proxy, {
        x: 0,
        duration: 0.8,
        ease: "power1.inOut",
        overwrite: "auto"
      }),
      maxScroll = ScrollTrigger.maxScroller(window),
      activeProxy = false,
      allowAnimation = true;

    // Prevent initial scroll jump
    ScrollTrigger.addEventListener("wheel", onWheel);

    function onWheel(e: any) {
      allowAnimation && e.deltaY > 0
        ? scrollSeries(Series.next)
        : allowAnimation && e.deltaY < 0 && scrollSeries(Series.prev);
    }

    // Setup horizontal scroll trigger
    gsap.set(container, { transformOrigin: "center center" });

    const scrollTween = gsap.to(container, {
      x: () => -(container.scrollWidth - window.innerWidth),
      ease: "none",
      scrollTrigger: {
        trigger: container,
        pin: true,
        scrub: 1,
        end: () => "+=" + (container.scrollWidth - window.innerWidth),
        onUpdate: (self) => {
          // Calculate which client is currently visible
          const clientWidth = window.innerWidth;
          const totalWidth = container.scrollWidth;
          const scrollProgress = self.progress;
          const numClients = container.children.length - 1; // -1 for return home section
          const currentClientIndex = Math.floor(scrollProgress * numClients);

          // Trigger route change
          if (onClientChange && currentClientIndex < numClients) {
            onClientChange(currentClientIndex);
          }

          // Check if at end
          if (scrollProgress > 0.95 && onComplete) {
            onComplete();
          }
        }
      }
    });

    // Cleanup
    return () => {
      ScrollTrigger.removeEventListener("wheel", onWheel);
      scrollTween.kill();
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, [containerRef, onClientChange, onComplete]);
};
```

---

## 🎯 IMPLEMENTATION CHECKLIST

### **Phase 2B: Add GSAP Integration**

After Agent 5 (Component Builder) completes:

- [ ] Install GSAP: `npm install gsap`
- [ ] Create Agent 4B (GSAP Specialist) 
- [ ] Run Agent 4B to generate:
  - [ ] `lib/gsap-animations.ts`
  - [ ] `hooks/useHorizontalScroll.ts`
  - [ ] `hooks/usePortfolioNavigation.ts`
  - [ ] `hooks/useWorkItemAnimation.ts`

### **Phase 2C: Build Portfolio Components**

- [ ] Create `components/portfolio/HorizontalScroll.tsx`
- [ ] Create `components/portfolio/ClientPortfolioSection.tsx`
- [ ] Create `components/portfolio/WorkItem.tsx`
- [ ] Create `content/portfolio-data.json` (structured client data)

### **Phase 2D: Update Pages**

- [ ] Create `app/portfolio/layout.tsx`
- [ ] Create `app/portfolio/[clientId]/page.tsx` (dynamic)
- [ ] Update home page to link to `/portfolio`
- [ ] Update navigation to highlight portfolio section

### **Phase 3: Testing & Optimization**

- [ ] Test horizontal scroll on all devices
- [ ] Verify route changes occur smoothly
- [ ] Test back/forward browser buttons
- [ ] Performance profiling (target 60fps)
- [ ] Mobile responsiveness
- [ ] Image lazy loading

---

## 🔌 INTEGRATION WITH EXISTING STRUCTURE

### **Updated Architecture Flow**

```
Design System (Agent 1)
         ↓
Architecture (Agent 3)
         ↓
    ┌────┴──────┐
    ↓           ↓
Animation    GSAP
(Agent 4)  (Agent 4B) ← NEW
    ↓           ↓
    └────┬──────┘
         ↓
    Components
    (Agent 5)
         ↓
  ┌──────┴──────────┐
  ↓                 ↓
Portfolio        Other
Components      Components
  ↓
Pages (Agent 6)
```

### **Data Flow**

```
portfolio-data.json
       ↓
HorizontalScroll (container)
       ↓
  ┌────┴─────┐
  ↓          ↓
Client    useHorizontal
Section   Scroll (hook)
  ↓          ↓
Work Item  Route Change
  ↓          ↓
GSAP       Next.js Router
Animation
```

---

## 📊 PORTFOLIO DATA STRUCTURE

```typescript
// content/portfolio-data.json
{
  "clients": [
    {
      "id": "client-name-1",
      "name": "Client Name",
      "description": "2-3 sentence description of the brand positioning work",
      "logo": "url",
      "industry": "industry type",
      "works": [
        {
          "id": "work-1",
          "title": "Project Name",
          "category": "branding|marketing|digital|ai",
          "description": "What was created",
          "image": "url",
          "beforeAfter": {
            "before": "url",
            "after": "url"
          },
          "metrics": {
            "metric1": "+45% increase",
            "metric2": "result"
          },
          "tags": ["tag1", "tag2"]
        },
        // More works for this client...
      ]
    },
    // More clients...
  ]
}
```

---

## ⚡ PERFORMANCE OPTIMIZATIONS

### **GSAP Best Practices**

```javascript
// 1. Use transforms (GPU-accelerated)
gsap.to(element, {
  x: 100,        // ✅ Use transform
  y: 100,
  // NOT: left: 100px, top: 100px (causes repaints)
});

// 2. Use proxy objects for scroll
const proxy = { x: 0 },
  proxyAnimation = gsap.to(proxy, {
    x: 0,
    duration: 0.8,
    ease: "power1.inOut"
  });
// Prevents redrawing container repeatedly

// 3. Kill unused triggers
ScrollTrigger.getAll().forEach(trigger => trigger.kill());

// 4. Batch animations
gsap.to(items, {
  stagger: 0.1,    // Spread animations
  duration: 0.6
});

// 5. Use will-change sparingly
// Only on elements that will be animated

// 6. Lazy load images
<Image loading="lazy" ... />
```

### **Mobile Optimization**

```typescript
// Adjust for touch devices
const isMobile = /iPhone|iPad|Android/i.test(navigator.userAgent);

if (isMobile) {
  // Reduce animation duration
  gsap.to(element, {
    duration: 0.4,  // Shorter on mobile
    ease: "power2.out"
  });
  
  // Simpler animations
  // Skip 3D rotations
}
```

---

## 🎬 ANIMATION TIMELINE EXAMPLE

```
USER SCROLL START
    ↓
GSAP HorizontalScroll trigger fires
    ↓
Container pinned, vertical scroll → horizontal movement
    ↓
Work items stagger in (0.15s between each)
    ↓
Hover effect on work items (scale animation)
    ↓
User continues scrolling
    ↓
Scroll progress reaches ~85% of client section
    ↓
Route silently changes to next client
    ↓
ClientPortfolioSection fades/scales
    ↓
New client section fades in
    ↓
New work items stagger in again
    ↓
(Repeat for all clients)
    ↓
Scroll reaches end
    ↓
onComplete callback fires
    ↓
Route changes to home
    ↓
Reverse animation: portfolio fades out
    ↓
Home page loads
    ↓
Back to HOME
```

---

## 🧪 TESTING CHECKLIST

- [ ] Horizontal scroll works smoothly (60fps)
- [ ] Route changes silently during scroll
- [ ] Work items animate in with stagger
- [ ] Hover effects work on all devices
- [ ] Route changes reflect in URL bar
- [ ] Back button works correctly
- [ ] Forward button works correctly
- [ ] Mobile scroll is smooth
- [ ] Images load correctly
- [ ] No console errors
- [ ] Accessibility: keyboard navigation works
- [ ] Performance: Lighthouse score maintained 90+

---

## 🚀 EXECUTION TIMELINE WITH GSAP

```
WEEK 1: Planning (Days 1-4)
├─ Agents 1, 2, 3 as before
└─ Plus: Create portfolio-data.json

WEEK 2: Building (Days 5-9)
├─ Day 5: Agent 4 (Animation Engineer) - as before
├─ Day 5.5: Agent 4B (GSAP Specialist) ← NEW
│  └─ Creates GSAP animations & hooks
├─ Day 6: Agent 5 (Component Builder) - updated with portfolio components
├─ Day 7: Agent 6 (Page Builder) - adds portfolio pages
├─ Day 8: Agent 7 (Asset Creator) - as before
└─ Day 9: Integration of all components

WEEK 3: Testing (Days 10-14)
├─ Day 10: GSAP animation testing
├─ Days 11-12: Route transition testing
├─ Day 13: Performance optimization
└─ Day 14: Deployment

Timeline: Still 14 days (GSAP runs in parallel with other agents)
```

---

## 📝 UPDATED AGENT PROMPTS

### **Agent 5 (Component Builder) - UPDATED**

Add this to the existing prompt:

```
ADDITIONAL TASK: Create Portfolio Components

In components/portfolio/ folder, create:

1. HorizontalScroll.tsx
   - Main container for horizontal scrolling
   - Manages client sections
   - Handles route transitions
   - Shows return-to-home section at end

2. ClientPortfolioSection.tsx
   - Individual client section (full viewport width)
   - Client title and description
   - Grid/carousel of work items
   - Client logo

3. WorkItem.tsx
   - Individual project card
   - Image with overlay
   - Title, category, metrics
   - Hover animation triggers

4. usePortfolioData.ts
   - Load portfolio-data.json
   - Manage client state
   - Handle data transformations

All components must:
- Work with GSAP hooks from Animation Engineer
- Support smooth transitions
- Be fully responsive
- Lazy load images
```

### **Agent 6 (Page Builder) - UPDATED**

Add this to the existing prompt:

```
ADDITIONAL TASK: Create Portfolio Pages

Create:

1. app/portfolio/layout.tsx
   - Wrapper for portfolio section
   - Manages portfolio-specific styling
   - Handles scroll context

2. app/portfolio/[clientId]/page.tsx
   - Dynamic client portfolio page
   - Metadata for each client
   - Works with HorizontalScroll component

3. Update app/page.tsx (Home)
   - Add CTA button to view portfolio
   - Link to /portfolio/all-clients

4. Update Navigation
   - Add "Portfolio" link
   - Highlight when on portfolio pages
   - Link to first client portfolio

All pages must:
- Support smooth transitions from HorizontalScroll
- Work with route changes during scroll
- Maintain performance (90+ Lighthouse)
```

---

## 🎁 BONUS: BEFORE/AFTER SLIDER

Optional enhancement for work items:

```typescript
// components/portfolio/BeforeAfterSlider.tsx
export function BeforeAfterSlider({ before, after }) {
  const [sliderPosition, setSliderPosition] = useState(50);

  return (
    <div className="relative overflow-hidden h-full">
      {/* After image (base) */}
      <img src={after} alt="After" className="w-full h-full object-cover" />
      
      {/* Before image (overlaid, clipped) */}
      <div 
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${sliderPosition}%` }}
      >
        <img src={before} alt="Before" className="w-full h-full object-cover" />
      </div>
      
      {/* Slider handle */}
      <div 
        className="absolute top-0 w-1 h-full bg-white cursor-col-resize"
        style={{ left: `${sliderPosition}%` }}
        onMouseMove={(e) => setSliderPosition(...)}
      />
    </div>
  );
}
```

---

## 🔗 RESOURCES & REFERENCES

**GSAP Documentation:**
- https://gsap.com/docs/v3/
- ScrollTrigger: https://gsap.com/docs/v3/Plugins/ScrollTrigger/
- Observer: https://gsap.com/docs/v3/Plugins/Observer/

**Horizontal Scroll Patterns:**
- https://gsap.com/docs/v3/Plugins/ScrollTrigger/horizontal-scrolling/

**Next.js Router:**
- https://nextjs.org/docs/app/api-reference/functions/use-router

---

## ✅ SUCCESS CRITERIA FOR GSAP IMPLEMENTATION

- ✅ Smooth 60fps horizontal scroll
- ✅ Route changes during scroll (no page reloads)
- ✅ Client transitions are seamless
- ✅ Return to home works smoothly
- ✅ Works on mobile and desktop
- ✅ Browser back/forward buttons work
- ✅ Lighthouse score: 90+
- ✅ No animation jank or stuttering
- ✅ Images load efficiently
- ✅ Accessibility maintained

---

**GSAP transforms your portfolio from traditional pages into an immersive, cinematic experience. Users flow through your work like a journey, not a website. 🎬✨**
