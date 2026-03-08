# Target State Requirements - BestBalkanTours Website

## Executive Summary
Transform the existing EVASION outdoor gear e-commerce site into **BestBalkanTours**, a premium tour booking platform for Albanian and Balkan tours. **Preserve ALL design and animation elements** while replacing content and adding booking/admin functionality.

---

## Core Principles

### MUST PRESERVE (Do NOT change)
✅ All scroll animations and timing
✅ Bento grid layouts and transformations
✅ Section architecture and component structure
✅ Responsive breakpoints and patterns
✅ Color scheme and design system
✅ Shadcn UI components
✅ Next.js App Router structure
✅ TypeScript strict typing
✅ Tailwind CSS classes and utilities
✅ Animation easing functions
✅ FadeImage lazy loading component
✅ Header scroll behavior (perfect as-is)

### MUST CHANGE (Content only)
📝 Text content (brand name, descriptions, copy)
📝 Images (product photos → tour destination photos)
📝 Navigation links (Products → Tours, etc.)
📝 Data structure (products → tours)
📝 Metadata (title, description, OG tags)

### MUST ADD (New functionality)
➕ Tour detail pages with booking forms
➕ Backend API for bookings
➕ Admin dashboard for tour/booking management
➕ Email notification system
➕ Database for tours, bookings, and images
➕ Authentication system for admin

---

## Content Transformation Map

### 1. Header Component
**File**: `components/header.tsx`

**Changes**:
```typescript
// CHANGE:
Logo: "EVASION" → "BEST BALKAN TOURS"

// CHANGE: Navigation links
"Products" → "Tours"
"Technology" → "Why Us"
"Gallery" → "Destinations"
"Accessories" → "About"

// CHANGE: CTA button
"Buy the product" → "Book Your Tour"
href: "#reserve" → "/booking" or trigger booking modal
```

**Preserve**: All scroll detection logic, styling transitions, mobile menu behavior

---

### 2. Hero Section
**File**: `components/sections/hero-section.tsx`

**Changes**:
```typescript
// CHANGE: Hero text
word = "EVASION" → "THE BALKANS"
// Note: "THE BALKANS" = 11 letters vs "EVASION" = 7
// Adjust letter animation delay: 0.08s → 0.06s to compensate

// CHANGE: Side images (4 images)
Left column:
  - Albanian Riviera (Dhermi/Himara beach)
  - Berat UNESCO old town
Right column:
  - Blue Eye natural spring
  - Mountain landscape (Theth or Llogara)

// CHANGE: Center hero image
Current: "/images/hero-main.png" (camping tent)
New: Stunning Albanian landscape
  Options:
    - Gjirokastra stone houses panorama
    - Saranda coastline sunset
    - Berat "city of 1000 windows"
    - Llogara National Park vista

// CHANGE: Tagline
"Lightweight, durable and adventure-ready." →
"Authentic, immersive and unforgettable."
```

**Preserve**: All animation logic, scroll calculations, bento grid transforms

---

### 3. Philosophy Section → "Why BestBalkanTours"
**File**: `components/sections/philosophy-section.tsx`

**Changes**:
```typescript
// CHANGE: Title
"Meet Alpine & Forest." →
"Why Choose BestBalkanTours?"

// CHANGE: Two-card layout
// Instead of products, show VALUE PROPS

Card 1 (Left):
  Image: Albanian guide with tourists / Local market scene
  Label: "Local Expertise"
  Subtitle: "Albanian-owned & operated"

Card 2 (Right):
  Image: Small group at UNESCO site
  Label: "Premium Experience"
  Subtitle: "Small groups, big memories"

// CHANGE: Description section
"First generation" → "Since 2010" (or actual founding year)

Description:
"BestBalkanTours offers authentic, immersive experiences across Albania and the Balkans.
As a local Albanian company, we provide insider knowledge, premium service, and
unforgettable journeys that showcase the real heart of the region."
```

**Preserve**: Scroll-triggered slide-in animation, opacity transitions, layout structure

---

### 4. Featured Products Section → "Popular Tours"
**File**: `components/sections/featured-products-section.tsx`

**Changes**:
```typescript
// CHANGE: Section title
"Engineered for Excellence. Designed for Adventure." →
"Discover Our Most Popular Tours"

"Technology" → "Hand-picked Experiences"

// CHANGE: Features array → Tours array (6 featured tours)
const popularTours = [
  {
    id: "tour-2",
    name: "Albania Highlights",
    duration: "4 Days",
    startingPrice: "€750",
    image: "/uploads/tours/albania-highlights.jpg",
    slug: "albania-highlights"
  },
  {
    id: "tour-1",
    name: "Cultural Albania",
    duration: "6 Days",
    startingPrice: "€860",
    image: "/uploads/tours/cultural-albania.jpg",
    slug: "cultural-albania"
  },
  {
    id: "tour-3",
    name: "Grand Albania Tour",
    duration: "8 Days",
    startingPrice: "€850",
    image: "/uploads/tours/grand-albania.jpg",
    slug: "grand-albania-tour"
  },
  {
    id: "tour-8",
    name: "Albania & Ohrid",
    duration: "11 Days",
    startingPrice: "€1,140",
    image: "/uploads/tours/albania-ohrid.jpg",
    slug: "albania-ohrid-explorer"
  },
  {
    id: "tour-5",
    name: "Grand Balkan Odyssey",
    duration: "13 Days",
    startingPrice: "€1,230",
    image: "/uploads/tours/grand-balkan.jpg",
    slug: "grand-balkan-odyssey"
  },
  {
    id: "tour-6",
    name: "Western Balkans Discovery",
    duration: "9 Days",
    startingPrice: "€1,090",
    image: "/uploads/tours/western-balkans.jpg",
    slug: "western-balkans-discovery"
  }
];

// CHANGE: Card content structure
<div className="group cursor-pointer" onClick={() => router.push(`/tours/${tour.slug}`)}>
  <div className="relative aspect-[4/3]...">
    <FadeImage src={tour.image} alt={tour.name} />
  </div>
  <div className="py-6">
    <p className="mb-2 text-xs uppercase tracking-widest text-muted-foreground">
      {tour.duration}
    </p>
    <h3 className="text-foreground text-xl font-semibold">
      {tour.name}
    </h3>
    <p className="mt-2 text-sm text-muted-foreground">
      From {tour.startingPrice} per person
    </p>
  </div>
</div>
```

**Preserve**: 3-column grid, FadeImage component, hover scale effect, aspect ratio

---

### 5. Technology Section → "What's Included"
**File**: `components/sections/technology-section.tsx`

**Changes**:
```typescript
// CHANGE: Hero title
"Technology Meets Wilderness." →
"Premium Inclusions. Exceptional Value."

// CHANGE: Side images (4 landscape images)
Left column:
  - Comfortable tour bus / luxury vehicle
  - 4-star hotel room
Right column:
  - Traditional Albanian meal / wine tasting
  - Local guide explaining at UNESCO site

// CHANGE: Center image
Current: Aerial camping expedition
New: Group of tourists at scenic Albanian viewpoint
  Or: Panoramic Berat/Gjirokastra vista

// CHANGE: Description text
"Experience outdoor gear reimagined..." →
"Every BestBalkanTours journey includes private transportation, expert English-speaking guides,
carefully selected accommodations, museum entrance fees, and authentic culinary experiences.
From UNESCO World Heritage sites to hidden gems, we ensure every detail exceeds your expectations."
```

**Preserve**: Bento grid animation, word-by-word blur fade, scroll-reveal text effect

---

### 6. Gallery Section → "Destination Gallery"
**File**: `components/sections/gallery-section.tsx`

**Changes**:
```typescript
// CHANGE: Images array (8 destination photos)
const destinationImages = [
  { src: "/uploads/gallery/berat-sunset.jpg", alt: "Berat UNESCO city at sunset" },
  { src: "/uploads/gallery/albanian-riviera.jpg", alt: "Crystal waters of Albanian Riviera" },
  { src: "/uploads/gallery/blue-eye.jpg", alt: "Blue Eye natural spring" },
  { src: "/uploads/gallery/butrint.jpg", alt: "Ancient Butrint ruins" },
  { src: "/uploads/gallery/gjirokaster.jpg", alt: "Gjirokastra stone architecture" },
  { src: "/uploads/gallery/theth.jpg", alt: "Theth National Park mountains" },
  { src: "/uploads/gallery/saranda-beach.jpg", alt: "Saranda coastline" },
  { src: "/uploads/gallery/tirana.jpg", alt: "Colorful Tirana cityscape" },
];

// Optional: Add caption overlay on hover
<div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
  <p className="text-white text-sm font-medium backdrop-blur-sm bg-black/30 px-3 py-2 rounded-lg">
    {image.alt}
  </p>
</div>
```

**Preserve**: Horizontal scroll animation, dynamic height calculation, performance optimizations

---

### 7. Collection Section → "All Tours"
**File**: `components/sections/collection-section.tsx`

**Changes**:
```typescript
// CHANGE: Section title
"Essential Accessories" → "Browse All Tours"

// CHANGE: Accessories array → All 8 tours
const allTours = [
  {
    id: "tour-1",
    name: "Albanian Heritage Explorer",
    description: "UNESCO sites, wine tasting & coastal beauty",
    duration: "6 days",
    price: "From €860",
    image: "/uploads/tours/heritage-explorer.jpg",
    slug: "albanian-heritage-explorer"
  },
  // ... all 8 tours
];

// CHANGE: Card structure
// Keep 2:3 aspect ratio images
// Keep mobile carousel, desktop 3-col grid
// Update content to show:
  - Tour name
  - Short description (1 line)
  - Duration
  - Starting price
  - onClick: Navigate to tour detail page
```

**Preserve**: Mobile carousel with snap-scroll, desktop grid, aspect ratios, hover effects

---

### 8. Editorial Section → "By The Numbers"
**File**: `components/sections/editorial-section.tsx`

**Changes**:
```typescript
// CHANGE: Specs grid
const stats = [
  { label: "Tours Offered", value: "8+" },
  { label: "Countries Covered", value: "6" },
  { label: "Happy Travelers", value: "2000+" },  // Or actual number
  { label: "Years Experience", value: "10+" },   // Or actual
];

// CHANGE: Video section
// Option 1: Keep video, replace with Balkans tourism video
// Option 2: Replace with large image carousel (3-4 stunning images)
// Option 3: Replace with embedded YouTube video (if available)

// Recommendation: Large static image or slow Ken Burns zoom
<div className="relative aspect-[16/9] w-full md:aspect-[21/9] overflow-hidden">
  <Image
    src="/uploads/hero/balkans-panorama.jpg"
    alt="Albanian and Balkan landscapes"
    fill
    className="object-cover animate-slow-zoom"
  />
</div>

// Add CSS for subtle zoom:
@keyframes slow-zoom {
  from { transform: scale(1); }
  to { transform: scale(1.05); }
}
.animate-slow-zoom {
  animation: slow-zoom 20s ease-in-out infinite alternate;
}
```

**Preserve**: Grid border layout, responsive columns

---

### 9. Testimonials Section → "What Travelers Say"
**File**: `components/sections/testimonials-section.tsx`

**Changes**:
```typescript
// CHANGE: Statement text
"Alpine & Forest accessories combine aerospace-grade materials..." →
"BestBalkanTours transformed our understanding of the Balkans. From UNESCO cities to
hidden mountain villages, every day brought new wonders. Our guide's local knowledge
and passion made all the difference."
— Sarah & Marco, Italy

// Alternative: Rotate between 2-3 testimonials on load

// CHANGE: Image
Current: Mountain peaks
New: Happy tourists at iconic Albanian location
  Options:
    - Group photo at Berat viewpoint
    - Tourists at Blue Eye
    - Dinner scene at traditional restaurant
```

**Preserve**: Large text layout, gradient overlay, image aspect ratio

---

### 10. Footer Section
**File**: `components/sections/footer-section.tsx`

**Changes**:
```typescript
// CHANGE: Brand name
"EVASION" → "BEST BALKAN TOURS"

// CHANGE: Description
"Premium smart bottles engineered for adventure..." →
"Authentic guided tours through Albania and the Balkans.
Expert local guides, premium experiences, unforgettable memories."

// CHANGE: Footer links
const footerLinks = {
  explore: [
    { label: "All Tours", href: "/tours" },
    { label: "Albania Tours", href: "/tours?country=albania" },
    { label: "Multi-Country", href: "/tours?type=multi-country" },
    { label: "UNESCO Sites", href: "/destinations#unesco" },
  ],
  about: [
    { label: "About Us", href: "/about" },
    { label: "Our Guides", href: "/about#guides" },
    { label: "Contact", href: "/contact" },
    { label: "Blog", href: "/blog" },  // Optional future
  ],
  service: [
    { label: "How to Book", href: "/booking-info" },
    { label: "Payment Options", href: "/payment" },
    { label: "Cancellation Policy", href: "/cancellation" },
    { label: "Travel Insurance", href: "/insurance" },
  ],
};

// ADD: Contact information
<div>
  <h4 className="mb-4 text-sm font-medium text-foreground">Contact</h4>
  <ul className="space-y-2 text-sm text-muted-foreground">
    <li>+355 XX XXX XXXX</li>
    <li>info@bestbalkantours.com</li>
    <li>Tirana, Albania</li>
  </ul>
</div>

// CHANGE: Copyright
"2026 EVASION" → "2026 Best Balkan Tours"

// CHANGE: Social links (keep same structure, update hrefs)
Instagram → @bestbalkantours
Facebook → /bestbalkantours
YouTube → (if available)
```

**Preserve**: Grid layout, border styling, responsive structure

---

## NEW PAGES TO CREATE

### 1. Tour Detail Page
**Path**: `/app/tours/[slug]/page.tsx`

**Layout Structure**:
```
┌─────────────────────────────────────┐
│  Hero Image (full width)           │
│  Tour Name Overlay                  │
├─────────────────────────────────────┤
│  Breadcrumb: Home > Tours > [Name]  │
├─────────────────────────────────────┤
│  ┌─────────────┐  ┌──────────────┐  │
│  │             │  │   SIDEBAR    │  │
│  │  Main       │  │              │  │
│  │  Content    │  │  • Duration  │  │
│  │             │  │  • Price     │  │
│  │  - Overview │  │  • Countries │  │
│  │  - Itinerary│  │  • Included  │  │
│  │  - Map      │  │              │  │
│  │  - Gallery  │  │  [Book Now]  │  │
│  │             │  │              │  │
│  └─────────────┘  └──────────────┘  │
├─────────────────────────────────────┤
│  Related Tours                       │
└─────────────────────────────────────┘
```

**Components**:
1. **Hero Section**: Full-width image, tour name overlay
2. **Quick Facts Bar**: Duration, Group size, Difficulty, Best season
3. **Overview Tab**: Rich text description, highlights bullets
4. **Day-by-Day Itinerary**: Accordion/expandable days
5. **Pricing Section**: Group size selector, dynamic price display
6. **Inclusions/Exclusions**: Two-column checklist
7. **Map Component**: Route visualization (can use static image initially)
8. **Gallery Grid**: 6-8 tour-specific images
9. **Booking Form**: Sticky sidebar or modal trigger
10. **Related Tours**: Horizontal carousel (3-4 similar tours)

**Example Component**:
```typescript
// components/tour-detail/itinerary-day.tsx
interface ItineraryDayProps {
  dayNumber: number;
  title: string;
  description: string;
  meals: string[];
  overnight: string;
}

export function ItineraryDay({ dayNumber, title, description, meals, overnight }: ItineraryDayProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Accordion>
      <AccordionItem value={`day-${dayNumber}`}>
        <AccordionTrigger>
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-muted-foreground">Day {dayNumber}</span>
            <span className="text-lg font-semibold">{title}</span>
          </div>
        </AccordionTrigger>
        <AccordionContent>
          <div className="space-y-4 pt-4">
            <p className="text-muted-foreground">{description}</p>
            {meals.length > 0 && (
              <div className="flex items-center gap-2 text-sm">
                <UtensilsIcon className="h-4 w-4" />
                <span>{meals.join(", ")}</span>
              </div>
            )}
            <div className="flex items-center gap-2 text-sm">
              <BedIcon className="h-4 w-4" />
              <span>Overnight in {overnight}</span>
            </div>
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
```

---

### 2. Tours Listing Page
**Path**: `/app/tours/page.tsx`

**Features**:
- Grid of all tour cards (3 columns desktop, 1 mobile)
- Filters sidebar:
  - Duration (4-day, 6-8 day, 9+ day)
  - Countries (Albania, Multi-country)
  - Price range (slider)
  - Accommodation (3-star, 4-star)
- Sort options: Price, Duration, Popularity
- Search bar
- Active filters display with clear buttons

**Reuse**: Collection section card design

---

### 3. Booking Modal/Page
**Path**: `/app/booking/page.tsx` or Modal component

**Form Fields**:
```typescript
interface BookingForm {
  // Tour Selection
  tourId: string;
  tourDate: Date;

  // Group Details
  numberOfPeople: number;  // 2-10

  // Lead Traveler
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;

  // Additional Info
  specialRequests?: string;
  dietaryRestrictions?: string;

  // Terms
  agreedToTerms: boolean;
  agreedToCancellation: boolean;
}
```

**Validation**: Use react-hook-form + zod (already in dependencies)

**Flow**:
1. User selects tour from detail page
2. Opens booking form (modal or separate page)
3. Fills details
4. Submits → API call → Email to admin + confirmation to user
5. Success page with booking reference number

---

### 4. Admin Dashboard
**Path**: `/app/admin/*`

**Authentication**: Next-Auth or similar

**Structure**:
```
/admin
  /login            # Admin login page
  /dashboard        # Overview stats
  /tours            # List all tours
    /[id]/edit      # Edit tour details
    /new            # Create new tour
  /bookings         # List all bookings
    /[id]           # View booking details
  /images           # Image upload/management
  /settings         # Site settings
```

**Dashboard Features**:

**A. Tours Management**:
- CRUD operations for tours
- Rich text editor for descriptions
- Day-by-day itinerary builder
- Image upload (multiple per tour)
- Pricing tiers management
- Active/inactive toggle

**B. Bookings Management**:
- View all bookings (table with filters)
- Booking statuses: Pending, Confirmed, Completed, Cancelled
- Export to CSV
- Email templates for confirmation/cancellation
- Calendar view (optional)

**C. Image Management**:
- Upload images with drag-drop
- Organize into folders (tours, gallery, general)
- Image optimization on upload
- Delete/replace images

**Example Dashboard Component**:
```typescript
// app/admin/tours/page.tsx
export default function AdminToursPage() {
  const [tours, setTours] = useState<Tour[]>([]);

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Tours Management</h1>
        <Button onClick={() => router.push('/admin/tours/new')}>
          <PlusIcon className="mr-2" /> Add New Tour
        </Button>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Duration</TableHead>
            <TableHead>Countries</TableHead>
            <TableHead>Active</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tours.map((tour) => (
            <TableRow key={tour.id}>
              <TableCell>{tour.name}</TableCell>
              <TableCell>{tour.duration.days} days</TableCell>
              <TableCell>{tour.countries.join(', ')}</TableCell>
              <TableCell>
                <Switch checked={tour.active} onCheckedChange={(checked) => toggleTourActive(tour.id, checked)} />
              </TableCell>
              <TableCell>
                <Button variant="ghost" size="sm" onClick={() => router.push(`/admin/tours/${tour.id}/edit`)}>
                  Edit
                </Button>
                <Button variant="ghost" size="sm" onClick={() => deleteTour(tour.id)}>
                  Delete
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </AdminLayout>
  );
}
```

---

## BACKEND REQUIREMENTS

### Database Schema

**Technology Options**:
- **Option A**: Prisma + PostgreSQL (Recommended for production)
- **Option B**: Prisma + SQLite (Quick start, can migrate later)
- **Option C**: MongoDB + Mongoose (NoSQL option)

**Recommendation**: Prisma + PostgreSQL (Vercel Postgres or Supabase)

**Tables** (see Data Models document for full schema):
1. `tours` - Tour metadata
2. `itinerary_days` - Day-by-day details
3. `tour_inclusions` - What's included/excluded
4. `tour_images` - Tour gallery images
5. `bookings` - Customer bookings
6. `pricing_tiers` - Group size pricing
7. `users` - Admin users
8. `settings` - Site configuration

---

### API Routes (Next.js 16 Route Handlers)

**Public API**:
```typescript
// app/api/tours/route.ts
GET  /api/tours              # List all active tours
POST /api/tours              # Create tour (admin only)

// app/api/tours/[slug]/route.ts
GET  /api/tours/[slug]       # Get single tour details

// app/api/bookings/route.ts
POST /api/bookings           # Submit booking
GET  /api/bookings           # List bookings (admin only)

// app/api/bookings/[id]/route.ts
GET  /api/bookings/[id]      # Get booking details (admin only)
PATCH /api/bookings/[id]     # Update booking status

// app/api/upload/route.ts
POST /api/upload             # Upload image (admin only)
```

**Example**:
```typescript
// app/api/bookings/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { sendBookingEmail } from '@/lib/email';

export async function POST(req: NextRequest) {
  try {
    const bookingData = await req.json();

    // Validate with zod
    const validatedData = bookingSchema.parse(bookingData);

    // Create booking
    const booking = await prisma.booking.create({
      data: {
        ...validatedData,
        status: 'pending',
        bookingReference: generateReference(),
      },
      include: {
        tour: true,
      },
    });

    // Send emails
    await sendBookingEmail({
      to: process.env.ADMIN_EMAIL,
      subject: `New Booking: ${booking.tour.name}`,
      booking,
    });

    await sendConfirmationEmail({
      to: booking.email,
      booking,
    });

    return NextResponse.json({ success: true, booking });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
```

---

### Email System

**Technology**:
- **Option A**: Resend (Modern, great DX)
- **Option B**: SendGrid
- **Option C**: Nodemailer + SMTP

**Recommendation**: Resend (easy setup, great for transactional emails)

**Email Templates**:
1. **Booking Confirmation** (to customer)
2. **New Booking Alert** (to admin)
3. **Booking Status Update** (confirmed, cancelled)
4. **Welcome Email** (optional)

**Example**:
```typescript
// lib/email.ts
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendBookingConfirmation(booking: Booking) {
  await resend.emails.send({
    from: 'BestBalkanTours <bookings@bestbalkantours.com>',
    to: booking.email,
    subject: `Booking Confirmation - ${booking.tour.name}`,
    html: bookingConfirmationTemplate(booking),
  });
}
```

---

## DESIGN SYSTEM EXTENSIONS

### New Colors Needed
```css
/* Add to Tailwind config if needed */
colors: {
  balkan: {
    blue: '#0066CC',      /* Adriatic Sea */
    green: '#2D5016',     /* Mountain forests */
    stone: '#8B7355',     /* Historic architecture */
  }
}
```

**Note**: Current muted/foreground/background palette works well. Only add if specific branding needed.

---

### New Components to Build

1. **TourCard** - Reusable tour display card
2. **PricingSelector** - Group size dropdown with dynamic price
3. **ItineraryAccordion** - Expandable day-by-day
4. **BookingForm** - Multi-step form with validation
5. **ImageUploader** - Drag-drop admin upload
6. **TourFilters** - Sidebar filter controls
7. **AdminTable** - Data tables with sorting/filtering
8. **BookingStatusBadge** - Colored status indicators

---

## DEPLOYMENT REQUIREMENTS

### Environment Variables
```env
# Database
DATABASE_URL="postgresql://..."

# Authentication
NEXTAUTH_URL="https://bestbalkantours.com"
NEXTAUTH_SECRET="..."

# Email
RESEND_API_KEY="re_..."
ADMIN_EMAIL="admin@bestbalkantours.com"

# File Upload
UPLOAD_DIR="/uploads"
MAX_FILE_SIZE="5242880"  # 5MB

# Admin
ADMIN_PASSWORD_HASH="..."  # bcrypt hash
```

### Hosting Recommendation
- **Frontend + Backend**: Vercel (Next.js optimized)
- **Database**: Vercel Postgres or Supabase
- **File Storage**: Vercel Blob or Cloudinary (for images)

---

## SEO & METADATA

### Homepage
```typescript
export const metadata: Metadata = {
  title: 'BestBalkanTours | Authentic Tours of Albania & the Balkans',
  description: 'Discover Albania and the Balkans with premium guided tours. UNESCO sites, coastal adventures, mountain villages. Local expertise, unforgettable experiences.',
  keywords: 'Albania tours, Balkan tours, Albanian Riviera, Berat, UNESCO tours, guided tours Albania',
  openGraph: {
    title: 'BestBalkanTours - Discover the Real Balkans',
    description: 'Premium guided tours through Albania and the Balkans',
    images: ['/og-image.jpg'],
    type: 'website',
  },
};
```

### Tour Pages
```typescript
export async function generateMetadata({ params }): Promise<Metadata> {
  const tour = await getTour(params.slug);

  return {
    title: `${tour.name} - ${tour.duration.days} Days | BestBalkanTours`,
    description: tour.description.substring(0, 160),
    openGraph: {
      title: tour.name,
      description: tour.description,
      images: [tour.heroImage],
    },
  };
}
```

---

## ANALYTICS & TRACKING

**Vercel Analytics**: Already installed ✅

**Additional Tracking** (Optional):
- Google Analytics 4
- Facebook Pixel (for ad retargeting)
- Hotjar (heatmaps)

**Key Metrics to Track**:
- Tour page views
- Booking form starts vs completions (conversion funnel)
- Most popular tours
- Geographic distribution of visitors
- Booking conversion rate

---

## ACCESSIBILITY

**Maintain Current Level**:
- Semantic HTML structure
- Proper heading hierarchy
- Alt text on all images
- Keyboard navigation
- Focus states
- ARIA labels where needed

**Additions**:
- Skip to content link
- Form field labels and error messages
- Loading states with aria-live regions
- High contrast mode support

---

## PERFORMANCE TARGETS

**Current site is performant**. Maintain:
- Lighthouse score 90+ (all categories)
- First Contentful Paint < 1.5s
- Largest Contentful Paint < 2.5s
- Time to Interactive < 3.5s

**Optimizations**:
- Image optimization (already using next/image ✅)
- Lazy loading (already using FadeImage ✅)
- Code splitting (already using App Router ✅)
- Add: Database query optimization (indexes, select specific fields)
- Add: API response caching for tour data

---

## CONTENT MIGRATION CHECKLIST

### Images Required
- [ ] Hero center image (1920x1080 min)
- [ ] 4 hero side images (800x600 min)
- [ ] 2 value prop images (800x600)
- [ ] 8 gallery images (1200x800 min)
- [ ] 6 popular tour images (800x600)
- [ ] 8 all tours images (600x900, 2:3 aspect)
- [ ] Testimonial background image (1920x1080)
- [ ] Each tour: 1 hero + 6-8 gallery images

**Total**: ~60-70 images needed

### Text Content Required
- [ ] Brand tagline
- [ ] Why Choose Us section (3 paragraphs)
- [ ] About Us page
- [ ] Contact information
- [ ] Legal pages (Terms, Privacy, Cancellation)
- [ ] Email templates (3-4 types)
- [ ] Tour descriptions (8 tours, ~200 words each)
- [ ] Meta descriptions (homepage + 8 tour pages)

---

## TESTING REQUIREMENTS

### Automated Tests
```typescript
// __tests__/booking-flow.test.ts
describe('Booking Flow', () => {
  it('should allow user to select tour and submit booking', async () => {
    // Test booking submission
  });

  it('should validate required fields', () => {
    // Test form validation
  });

  it('should calculate correct price based on group size', () => {
    // Test pricing logic
  });
});
```

### Manual Testing Checklist
- [ ] All scroll animations work on mobile/desktop
- [ ] Booking form submits successfully
- [ ] Admin can create/edit/delete tours
- [ ] Emails send correctly
- [ ] Images upload and display properly
- [ ] Tour filters work correctly
- [ ] Responsive design on all breakpoints
- [ ] Browser compatibility (Chrome, Firefox, Safari, Edge)

---

## FUTURE ENHANCEMENTS (Phase 2)

**Not in initial scope**, but plan architecture for:
1. **Multi-language** support (Albanian, English, Italian, German, Polish)
2. **Online payment** integration (Stripe)
3. **Customer accounts** (view bookings, save favorites)
4. **Reviews system** (verified travelers only)
5. **Blog/Travel guides**
6. **Interactive maps** (instead of static images)
7. **Availability calendar** (real-time booking slots)
8. **Custom tour builder** (let customers create custom itineraries)

---

## SUCCESS CRITERIA

**Phase 1 Complete When**:
✅ All existing animations preserved and functional
✅ All 8 tours have complete detail pages
✅ Booking system functional with email notifications
✅ Admin can manage tours and bookings
✅ Responsive on mobile, tablet, desktop
✅ All images replaced with tour content
✅ SEO metadata implemented
✅ Performance scores maintained (90+)
✅ Zero console errors
✅ All forms have proper validation
✅ Email system working reliably

---

## NEXT STEPS
See: `04-DATA-MODELS-SCHEMA.md` for complete database design
See: `05-USER-FLOWS-SCENARIOS.md` for detailed user journeys
See: `06-TECHNICAL-ARCHITECTURE.md` for system architecture
See: `07-IMPLEMENTATION-ROADMAP.md` for step-by-step build plan
