# Current State Analysis - Existing Codebase

## Executive Summary
The existing codebase is a **premium outdoor gear e-commerce website** built with Next.js 16, showcasing "EVASION" brand smart bottles and outdoor accessories. The site features sophisticated scroll-based animations, a one-page layout, and high-end visual design.

---

## Technical Stack

### Core Technologies
- **Framework**: Next.js 16.0.10 (App Router)
- **React**: 19.2.0
- **TypeScript**: v5
- **Styling**: Tailwind CSS v4 + tailwindcss-animate
- **UI Components**: Shadcn/ui (Radix UI primitives)
- **Analytics**: Vercel Analytics
- **Font**: Inter (Google Fonts)

### Key Dependencies
- **Form Handling**: react-hook-form v7.60.0 + zod v3.25.76
- **Date Utilities**: date-fns v4.1.0
- **Carousel**: embla-carousel-react v8.5.1
- **Charts**: recharts v2.15.4
- **Toasts**: sonner v1.7.4
- **Icons**: lucide-react v0.454.0

---

## Architecture Analysis

### File Structure
```
/app
  ├── layout.tsx          # Root layout with Inter font, Analytics
  └── page.tsx            # Main homepage with all sections

/components
  ├── header.tsx          # Fixed header with scroll detection
  ├── fade-image.tsx      # Lazy-loading image with intersection observer
  └── sections/
      ├── hero-section.tsx
      ├── philosophy-section.tsx
      ├── featured-products-section.tsx
      ├── technology-section.tsx
      ├── gallery-section.tsx
      ├── collection-section.tsx
      ├── editorial-section.tsx
      ├── testimonials-section.tsx
      └── footer-section.tsx

/components/ui/
  └── [60+ Shadcn UI components]

/public/images/
  └── [Product and lifestyle images]
```

### Component Architecture Pattern
**All sections follow a consistent pattern:**
1. `"use client"` directive (client-side rendering)
2. React hooks for scroll tracking (`useState`, `useRef`, `useEffect`)
3. `requestAnimationFrame` for smooth animations
4. Intersection Observer for lazy loading
5. Responsive design with Tailwind breakpoints (md:, lg:)
6. Semantic HTML with accessibility considerations

---

## Section-by-Section Analysis

### 1. Header Component
**File**: `components/header.tsx`

**Features**:
- Fixed position with centered layout
- Scroll-triggered styling changes:
  - Transparent background → Frosted glass effect (`backdrop-blur-md`)
  - White text → Dark text
  - No shadow → Multi-layer shadow
- Responsive navigation (desktop links, mobile hamburger)
- Smooth transitions (300ms duration)

**Navigation Links**:
- Products
- Technology
- Gallery
- Accessories
- CTA: "Buy the product" / "Reserve"

**State Management**:
```typescript
const [isMenuOpen, setIsMenuOpen] = useState(false);
const [isScrolled, setIsScrolled] = useState(false);
```

**Scroll Detection**:
```typescript
useEffect(() => {
  const handleScroll = () => {
    setIsScrolled(window.scrollY > 50);
  };
  window.addEventListener("scroll", handleScroll, { passive: true });
}, []);
```

---

### 2. Hero Section
**File**: `components/sections/hero-section.tsx`

**Animation Mechanics**:
1. **Full viewport sticky container** (h-screen + sticky top-0)
2. **Scroll progress calculation**:
   - Total scroll space: 200vh (main section)
   - Progress: `scrolled / (window.innerHeight * 2)`
3. **Two-phase animation**:
   - Phase 1 (0-0.2): Text fades out
   - Phase 2 (0.2-1.0): Images transform into bento grid

**Visual Transformations**:
- Center image: 100% width → 42% width, 100% height → 70% height
- Side columns: Hidden (0% width) → Visible (22% width each)
- Border radius: 0px → 24px
- Gap between images: 0px → 16px
- Side columns slide in from -100% / +100% translateX

**Hero Text**:
- Word: "EVASION" (split into animated letters)
- Animation: slideUp with staggered delays (0.08s increment)
- Opacity: 1 → 0 during Phase 1

**Images Layout**:
```
[Left Column]  [Center Hero]  [Right Column]
    22%            42%             22%
```

**Tagline**:
- "Lightweight, durable and adventure-ready."
- Positioned below scroll animation area
- Large responsive text (2xl → 3xl → 2.5rem)

---

### 3. Philosophy Section
**File**: `components/sections/philosophy-section.tsx`

**Animation Mechanics**:
1. **200vh scroll space** for animation
2. **Sticky container** with centered content
3. **Dual product reveal**:
   - Left product (Alpine): Slides from -100% → 0%
   - Right product (Forest): Slides from +100% → 0%
   - Title opacity: 1 → 0 as products come together

**Visual Design**:
- Grid: 2 cards with aspect-[4/3] ratio
- Rounded corners: rounded-2xl (16px)
- Price badges: Frosted glass overlay (backdrop-blur-md)
- Background: `rgba(255,255,255,0.2)` with white text

**Products**:
1. Alpine - $299 (Backpack in alpine setting)
2. Forest - $199 (Thermal mug in forest setting)

**Description Section**:
- "First generation" label (uppercase, tracked)
- 3xl text describing products
- Generous spacing (py-20 → py-28 → py-36)

---

### 4. Featured Products Section
**File**: `components/sections/featured-products-section.tsx`

**Layout**:
- Grid: 1 column → 3 columns (md:)
- 6 feature cards
- FadeImage component for lazy loading

**Card Structure**:
```
┌─────────────────┐
│                 │
│  Feature Image  │
│  (aspect-[4/3]) │
│                 │
├─────────────────┤
│ CATEGORY        │  ← uppercase, tracked, muted
│ Feature Title   │  ← xl font-semibold
└─────────────────┘
```

**Features List**:
1. Smart Temperature Control (Innovation)
2. Ultra-Light Carbon Frame (Performance)
3. Weather-Resistant Design (Durability)
4. Integrated GPS Tracking (Navigation)
5. Built-In LED Flashlight (Visibility)
6. Self-Heating Technology (Comfort)

**Hover Effect**: `group-hover:scale-105` on images

---

### 5. Technology Section
**File**: `components/sections/technology-section.tsx`

**Complex Animation Flow**:
1. **First Phase**: Hero bento grid (similar to main hero)
   - Full screen → Splits into 3 columns with side images
   - Title "Technology Meets Wilderness" fades out word-by-word with blur
2. **Second Phase**: Scroll-reveal text section
   - Words change from gray (#e4e4e7) → foreground color
   - Progressive reveal based on scroll position

**Bento Grid Animation**:
- Center image: 100% → 42% width
- Side columns: 0% → 22% width
- Dark overlay on center image: `bg-foreground/40`
- Title blur: 0px → 10px as it fades out

**Scroll-Reveal Text Component**:
```typescript
const words = text.split(" ");
words.map((word, index) => {
  const wordProgress = index / words.length;
  const isRevealed = progress > wordProgress;
  return <span style={{color: isRevealed ? "var(--foreground)" : "#e4e4e7"}}>
});
```

**Description Text**:
"Experience outdoor gear reimagined with cutting-edge technology. Alpine & Forest accessories combine ultra-lightweight materials, intelligent temperature control, and weather-resistant engineering to elevate every adventure."

---

### 6. Gallery Section
**File**: `components/sections/gallery-section.tsx`

**Horizontal Scroll Animation**:
1. **Dynamic height calculation**:
   - `sectionHeight = viewportHeight + (containerWidth - viewportWidth)`
2. **Sticky container** with horizontal transform
3. **Transform**: `translate3d(${translateX}px, 0, 0)`
4. **Hardware acceleration**: `translateZ(0)`, `backfaceVisibility: 'hidden'`

**Gallery Layout**:
- 8 images in horizontal row
- Image size: 85vw → 60vw (md:) → 45vw (lg:)
- Aspect ratio: ~[4/3] (70vh height)
- Gap: 1.5rem (24px)
- Border radius: rounded-2xl

**Images**:
- bottle-bike, bottle-lake, bottle-water, bottle-stream
- bottle-fire, bottle-snow, bottle-mountain, bottle-canyon
- Priority loading for first 3 images

**Performance Optimizations**:
- `requestAnimationFrame` for smooth scrolling
- `passive: true` event listeners
- Hardware-accelerated transforms

---

### 7. Collection Section (Accessories)
**File**: `components/sections/collection-section.tsx`

**Responsive Layout**:
- **Mobile**: Horizontal carousel with snap-scroll
  - Width: 75vw per item
  - Snap: `snap-x snap-mandatory scrollbar-hide`
- **Desktop**: 3-column grid

**Card Layout**:
```
┌─────────────────┐
│                 │
│  Product Image  │
│  (aspect-[2/3]) │
│                 │
├─────────────────┤
│ Product Name    │
│ Description     │  ← text-sm, muted
│              $XX│  ← price aligned right
└─────────────────┘
```

**Products** (6 accessories):
1. Wireless Charging Stand - $89
2. Protective Silicone Sleeve - $45
3. Carbon Fiber Bike Mount - $129
4. Premium Carry Strap - $39
5. Carabiner Clip System - $29
6. Bluetooth Speaker Base - $149

---

### 8. Editorial Section
**File**: `components/sections/editorial-section.tsx`

**Layout Elements**:
1. **Specs Grid** (4 columns on desktop, 2 on mobile)
   - Border layout: top, bottom, right borders
   - Centered content
   - Large text: 4xl for values

**Specs**:
- Weight: 400g
- Capacity: 0.5L - 2L
- Setup: 2 min
- Packed size: 30 x 15 cm

2. **Full-width Video**:
   - Aspect ratio: 16:9 → 21:9 (md:)
   - Autoplay, loop, muted, playsInline
   - Video hosted on Vercel blob storage

---

### 9. Testimonials Section
**File**: `components/sections/testimonials-section.tsx`

**Content**:
- Large statement text (2xl → 3xl → 2.5rem)
- Full-width image (aspect-[16/9])
- Gradient overlay: `bg-gradient-to-t from-background via-background/60`

**Statement**:
"Alpine & Forest accessories combine aerospace-grade materials with cutting-edge technology — designed for explorers who refuse to compromise on quality or performance in the wild."

---

### 10. Footer Section
**File**: `components/sections/footer-section.tsx`

**Structure**:
```
┌──────────────────────────────────────┐
│ EVASION          Explore   About   Service │
│ Description      Links      Links    Links  │
│                                            │
├──────────────────────────────────────┤
│ 2026 EVASION   Instagram Twitter YouTube  │
└──────────────────────────────────────┘
```

**Link Categories**:
1. **Explore**: Products, Technology, Gallery, Accessories
2. **About**: Our Story, Team, Careers, Contact
3. **Service**: FAQ, Shipping, Returns, Warranty

**Styling**:
- Border-top separation
- Grid layout: 2 cols → 4 cols (md:) → 5 cols (lg:)
- Brand section spans 2 columns
- Social links in bottom bar
- Muted text with hover transitions

---

## Animation Patterns & Techniques

### 1. Scroll Progress Calculation
```typescript
const rect = sectionRef.current.getBoundingClientRect();
const scrolled = -rect.top;
const progress = Math.max(0, Math.min(1, scrolled / totalScrollDistance));
```

### 2. RequestAnimationFrame Pattern
```typescript
const rafRef = useRef<number | null>(null);
const handleScroll = () => {
  if (rafRef.current) cancelAnimationFrame(rafRef.current);
  rafRef.current = requestAnimationFrame(updateTransform);
};
```

### 3. Intersection Observer (FadeImage)
```typescript
const observer = new IntersectionObserver(([entry]) => {
  if (entry.isIntersecting) {
    setIsVisible(true);
    observer.disconnect();
  }
}, { threshold: 0.1, rootMargin: "50px" });
```

### 4. Smooth Interpolation
```typescript
const centerWidth = 100 - (imageProgress * 58);     // 100% to 42%
const sideWidth = imageProgress * 22;               // 0% to 22%
const sideTranslateLeft = -100 + (imageProgress * 100); // -100% to 0%
```

---

## Design System

### Typography Scale
- **Hero**: 22vw (text-[22vw])
- **Section Titles**: 3xl → 4xl → 5xl (responsive)
- **Large Text**: 2xl → 3xl → 2.5rem
- **Body**: base → sm → xs
- **Labels**: xs uppercase tracking-widest

### Spacing Scale
- **Section Padding**:
  - Vertical: py-20 → py-28 → py-32
  - Horizontal: px-6 → px-12 → px-20
- **Content Max Width**: max-w-2xl, max-w-4xl, max-w-5xl
- **Gaps**: gap-4, gap-6, gap-8, gap-12

### Border Radius
- **Images**: rounded-2xl (16px)
- **Header**: rounded-full (9999px)
- **Animated borders**: 0px → 24px (based on scroll)

### Colors
- **Foreground**: var(--foreground)
- **Background**: var(--background)
- **Muted**: var(--muted-foreground)
- **Border**: var(--border)
- **Frosted glass**: rgba(255,255,255,0.2) with backdrop-blur

### Transitions
- **Duration**: 300ms (header), 700ms (images), 150ms (text)
- **Easing**: ease-out, cubic-bezier(0.86, 0, 0.07, 1)

---

## Responsive Breakpoints

```css
sm:  640px
md:  768px
lg:  1024px
xl:  1280px
2xl: 1536px
```

**Common responsive patterns**:
- Mobile-first grid: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`
- Text scaling: `text-2xl md:text-3xl lg:text-4xl`
- Padding: `px-6 md:px-12 lg:px-20`
- Hidden on mobile: `hidden md:flex`
- Mobile carousel: `flex md:grid`

---

## Performance Optimizations

### Image Optimization
- Next.js Image component with automatic optimization
- Priority loading for above-fold images
- Lazy loading with FadeImage component
- Placeholder blur support

### Scroll Performance
- `passive: true` event listeners
- `requestAnimationFrame` for smooth updates
- Hardware acceleration: `transform: translate3d()`, `translateZ(0)`
- `will-change-transform` on animated elements
- `backfaceVisibility: 'hidden'` to prevent flicker

### Code Splitting
- "use client" directives for client-side only components
- Dynamic imports potential (not currently used)
- React Server Components for static content (layout)

---

## Key Insights for Transformation

### What Works Well
1. **Scroll animations are smooth and performant**
2. **Component architecture is clean and reusable**
3. **Responsive design is thorough and consistent**
4. **Visual design is premium and modern**
5. **Code is well-organized and typed**

### Reusable Patterns
1. **Scroll-triggered animations** → Can adapt for tour reveals
2. **Bento grid layout** → Perfect for tour galleries
3. **Card grids** → Can display tour packages
4. **Horizontal scrolling** → Great for destination showcases
5. **Fade-in images** → Essential for tour photos

### Structure to Preserve
1. Header scroll behavior (perfect as-is)
2. Section-based architecture
3. Animation timing and easing
4. Responsive breakpoint system
5. Shadcn UI component library

---

## Metadata to Update

**Current**:
```typescript
title: 'VILDMARK | Go Further'
description: 'High-performance outdoor gear engineered for the modern explorer.'
```

**Target**:
```typescript
title: 'BestBalkanTours | Discover the Balkans'
description: 'Premium guided tours through Albania and the Balkans. Authentic experiences, expert guides, unforgettable journeys.'
```

---

## Next Steps
See: `02-ITINERARIES-DATA-ANALYSIS.md` for tour content structure
See: `03-TARGET-STATE-REQUIREMENTS.md` for transformation requirements
