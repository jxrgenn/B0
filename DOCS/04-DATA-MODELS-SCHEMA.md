# Data Models & Database Schema

## Executive Summary
Complete database schema for BestBalkanTours using Prisma ORM with PostgreSQL. Supports tours, bookings, images, and admin management.

---

## Technology Stack

**ORM**: Prisma 5.x
**Database**: PostgreSQL 14+ (Vercel Postgres or Supabase)
**File Storage**: Vercel Blob or Cloudinary
**Schema Language**: Prisma Schema Language

---

## Complete Prisma Schema

```prisma
// prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ============================================
// TOURS & ITINERARIES
// ============================================

model Tour {
  id          String   @id @default(cuid())
  slug        String   @unique
  name        String
  tagline     String?
  description String   @db.Text

  // Duration
  days        Int
  nights      Int

  // Geographic info
  countries   String[] // ["Albania", "Montenegro", "Macedonia"]
  mainRegion  String   // "Albania", "Balkans"

  // Categories & tags
  categories  String[] // ["cultural", "coastal", "nature", "multi-country"]
  tags        String[] // ["UNESCO", "wine-tasting", "beach", "mountains"]

  // Accommodation
  accommodationType String // "3-star", "4-star", "4-star Deluxe"
  accommodationDesc String? @db.Text

  // Difficulty & physical requirements
  difficultyLevel String @default("moderate") // "easy", "moderate", "challenging"

  // Display settings
  featured    Boolean @default(false)
  active      Boolean @default(true)
  sortOrder   Int     @default(0)

  // Images
  heroImage   String
  heroImageAlt String?

  // SEO
  metaTitle       String?
  metaDescription String? @db.Text

  // Timestamps
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  // Relations
  itineraryDays  ItineraryDay[]
  inclusions     TourInclusion[]
  pricingTiers   PricingTier[]
  images         TourImage[]
  bookings       Booking[]
  highlights     TourHighlight[]

  @@index([slug])
  @@index([featured, active])
  @@index([mainRegion])
}

model ItineraryDay {
  id          String @id @default(cuid())
  tourId      String
  tour        Tour   @relation(fields: [tourId], references: [id], onDelete: Cascade)

  dayNumber   Int
  title       String      // "TIRANA", "KRUJA-DURRES"
  description String      @db.Text

  // Locations visited this day
  locations   String[]    // ["Tirana", "Kruja", "Durres"]

  // Meals
  breakfast   Boolean     @default(true)
  lunch       String?     // "Traditional Albanian lunch in Kruja castle"
  dinner      String?     // "Welcome dinner in Tirana"

  // Accommodation
  overnight   String      // "Tirana", "Berat", "Guest houses in Theth"

  // Activities (JSON for flexibility)
  activities  Json?       // [{type: "visit", location: "Skanderbeg Museum", duration: "2 hours"}]

  // Display
  sortOrder   Int         @default(0)

  @@unique([tourId, dayNumber])
  @@index([tourId])
}

model TourInclusion {
  id      String  @id @default(cuid())
  tourId  String
  tour    Tour    @relation(fields: [tourId], references: [id], onDelete: Cascade)

  type    String  // "inclusion" or "exclusion"
  category String // "accommodation", "meals", "transport", "sightseeing", "other"
  item    String  // "Daily breakfast", "Museum entrance fees"

  sortOrder Int   @default(0)

  @@index([tourId, type])
}

model TourHighlight {
  id        String @id @default(cuid())
  tourId    String
  tour      Tour   @relation(fields: [tourId], references: [id], onDelete: Cascade)

  highlight String // "Visit 3 UNESCO World Heritage Sites"
  icon      String? // "unesco", "wine", "beach", "mountain"

  sortOrder Int    @default(0)

  @@index([tourId])
}

model PricingTier {
  id            String  @id @default(cuid())
  tourId        String
  tour          Tour    @relation(fields: [tourId], references: [id], onDelete: Cascade)

  groupSize     Int     // 2, 4, 6, 8, 10
  pricePerPerson Float  // In EUR
  currency      String  @default("EUR")

  // Optional: Seasonal pricing
  seasonalAdjustment Float? @default(0)
  validFrom         DateTime?
  validUntil        DateTime?

  active        Boolean @default(true)

  @@unique([tourId, groupSize])
  @@index([tourId])
}

model TourImage {
  id       String @id @default(cuid())
  tourId   String
  tour     Tour   @relation(fields: [tourId], references: [id], onDelete: Cascade)

  url      String
  alt      String?
  caption  String?

  // Image type
  type     String @default("gallery") // "gallery", "itinerary", "activity"

  // Display
  sortOrder Int   @default(0)
  featured Boolean @default(false)

  createdAt DateTime @default(now())

  @@index([tourId, type])
}

// ============================================
// BOOKINGS
// ============================================

model Booking {
  id               String   @id @default(cuid())
  bookingReference String   @unique // e.g., "BBT-2026-001234"

  // Tour info
  tourId           String
  tour             Tour     @relation(fields: [tourId], references: [id])

  // Date & group
  requestedDate    DateTime // Preferred start date
  numberOfPeople   Int

  // Pricing (snapshot at time of booking)
  pricePerPerson   Float
  totalPrice       Float
  currency         String   @default("EUR")

  // Lead traveler info
  firstName        String
  lastName         String
  email            String
  phone            String
  country          String

  // Additional info
  specialRequests       String? @db.Text
  dietaryRestrictions   String? @db.Text

  // Booking status
  status           BookingStatus @default(PENDING)
  statusNotes      String?       @db.Text

  // Payment (for future)
  paymentStatus    PaymentStatus @default(UNPAID)
  paymentMethod    String?
  paidAmount       Float?        @default(0)

  // Admin notes (internal only)
  adminNotes       String? @db.Text
  assignedGuide    String?

  // Terms agreement
  agreedToTerms           Boolean
  agreedToCancellation    Boolean

  // Timestamps
  createdAt        DateTime @default(now())
  updatedAt        DateTime @updatedAt
  confirmedAt      DateTime?
  cancelledAt      DateTime?

  @@index([bookingReference])
  @@index([email])
  @@index([status])
  @@index([tourId])
  @@index([requestedDate])
}

enum BookingStatus {
  PENDING       // Just submitted
  CONFIRMED     // Admin confirmed
  COMPLETED     // Tour finished
  CANCELLED     // Cancelled
  WAITING_LIST  // Optional: full tour
}

enum PaymentStatus {
  UNPAID
  DEPOSIT_PAID  // Optional: partial payment
  FULLY_PAID
  REFUNDED
}

// ============================================
// ADMIN & USERS
// ============================================

model User {
  id            String    @id @default(cuid())
  email         String    @unique
  name          String?
  passwordHash  String    // bcrypt hash

  role          UserRole  @default(ADMIN)

  active        Boolean   @default(true)

  // Session management (if using custom auth)
  sessions      Session[]

  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
  lastLoginAt   DateTime?

  @@index([email])
}

enum UserRole {
  ADMIN
  EDITOR   // Can manage tours but not bookings
  VIEWER   // Read-only access
}

model Session {
  id           String   @id @default(cuid())
  userId       String
  user         User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  token        String   @unique
  expiresAt    DateTime

  createdAt    DateTime @default(now())

  @@index([token])
  @@index([userId])
}

// ============================================
// SITE CONTENT & SETTINGS
// ============================================

model SiteSettings {
  id    String @id @default(cuid())
  key   String @unique
  value String @db.Text
  type  String @default("string") // "string", "number", "boolean", "json"

  description String?

  updatedAt DateTime @updatedAt
  updatedBy String?

  @@index([key])
}

// Example settings:
// - "site_name": "Best Balkan Tours"
// - "contact_email": "info@bestbalkantours.com"
// - "contact_phone": "+355..."
// - "booking_confirmation_template": "..."
// - "featured_tour_ids": ["tour1", "tour2", "tour3"]

model GalleryImage {
  id        String   @id @default(cuid())

  url       String
  alt       String?
  caption   String?

  // Organization
  category  String   @default("general") // "general", "albania", "montenegro", "cultural", etc.
  tags      String[]

  // Display
  featured  Boolean  @default(false)
  sortOrder Int      @default(0)

  // Metadata
  uploadedBy String?
  createdAt  DateTime @default(now())

  @@index([category])
  @@index([featured])
}

model Destination {
  id          String @id @default(cuid())

  name        String @unique // "Berat", "Tirana", "Ohrid"
  slug        String @unique
  country     String // "Albania", "Macedonia"

  description String @db.Text

  // Metadata
  type        String // "city", "unesco", "natural", "coastal"
  featured    Boolean @default(false)

  // Images
  heroImage   String?

  // SEO
  metaTitle   String?
  metaDescription String?

  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  @@index([country])
  @@index([featured])
}

// ============================================
// TESTIMONIALS & REVIEWS (Optional Phase 2)
// ============================================

model Testimonial {
  id          String  @id @default(cuid())

  // Author
  authorName  String
  authorCountry String?
  authorImage String?

  // Content
  quote       String  @db.Text
  rating      Int?    // 1-5 stars

  // Associated tour (optional)
  tourId      String?

  // Display
  featured    Boolean @default(false)
  active      Boolean @default(true)

  // Verification
  verified    Boolean @default(false)
  bookingRef  String? // Link to actual booking

  createdAt   DateTime @default(now())

  @@index([featured, active])
}

// ============================================
// ANALYTICS & TRACKING (Optional)
// ============================================

model PageView {
  id        String   @id @default(cuid())

  path      String
  referrer  String?
  userAgent String?

  // Geographic (from IP)
  country   String?
  city      String?

  createdAt DateTime @default(now())

  @@index([path])
  @@index([createdAt])
}

model BookingFunnel {
  id            String   @id @default(cuid())

  sessionId     String   // Track user journey

  tourViewed    String?  // tour slug
  bookingStarted Boolean @default(false)
  bookingCompleted Boolean @default(false)

  // Funnel stages
  viewedTour      DateTime?
  clickedBook     DateTime?
  completedForm   DateTime?

  createdAt DateTime @default(now())

  @@index([sessionId])
}
```

---

## Database Relationships Diagram

```
Tour (1) ----< (M) ItineraryDay
Tour (1) ----< (M) TourInclusion
Tour (1) ----< (M) TourHighlight
Tour (1) ----< (M) PricingTier
Tour (1) ----< (M) TourImage
Tour (1) ----< (M) Booking

User (1) ----< (M) Session

(All other models are independent or loosely coupled)
```

---

## Seed Data Script

```typescript
// prisma/seed.ts
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // 1. Create admin user
  const admin = await prisma.user.create({
    data: {
      email: 'admin@bestbalkantours.com',
      name: 'Admin User',
      passwordHash: '$2a$10$...', // bcrypt hash of "ChangeMe123"
      role: 'ADMIN',
    },
  });

  console.log('Created admin user:', admin.email);

  // 2. Create Itinerary 1: Albanian Heritage Explorer (6 days)
  const tour1 = await prisma.tour.create({
    data: {
      slug: 'albanian-heritage-explorer',
      name: 'Albanian Heritage Explorer',
      tagline: 'UNESCO sites, coastal beauty & wine tasting in 6 days',
      description: `Immerse yourself in Albania's rich cultural tapestry with this 6-day journey...`,
      days: 6,
      nights: 5,
      countries: ['Albania'],
      mainRegion: 'Albania',
      categories: ['cultural', 'coastal'],
      tags: ['UNESCO', 'wine-tasting', 'coastal'],
      accommodationType: '4-star Deluxe',
      difficultyLevel: 'easy',
      featured: true,
      active: true,
      sortOrder: 1,
      heroImage: '/uploads/tours/heritage-explorer-hero.jpg',
      heroImageAlt: 'Berat UNESCO City at sunset',

      // Itinerary Days
      itineraryDays: {
        create: [
          {
            dayNumber: 1,
            title: 'TIRANA',
            description: 'Arrival in "Mother Tereza" airport, meet & assisted by our guide. Transfer by car and accommodation in the hotel. Enjoy the welcome dinner in a characteristic restaurant of Tirana.',
            locations: ['Tirana'],
            breakfast: false,
            dinner: 'Welcome dinner in traditional Tirana restaurant',
            overnight: 'Tirana',
            sortOrder: 1,
          },
          {
            dayNumber: 2,
            title: 'KRUJA',
            description: 'Morning departure to the ancient town of Kruja. Visit the Skanderbeg Museum, Old Bazaar, citadel, and Ethnographic Museum.',
            locations: ['Kruja'],
            breakfast: true,
            lunch: 'Traditional Albanian lunch in castle restaurant',
            overnight: 'Tirana',
            sortOrder: 2,
            activities: [
              { type: 'visit', location: 'Skanderbeg Museum', duration: '1.5 hours' },
              { type: 'visit', location: 'Old Bazaar', duration: '1 hour' },
              { type: 'visit', location: 'Ethnographic Museum', duration: '1 hour' },
            ],
          },
          // ... more days
        ],
      },

      // Highlights
      highlights: {
        create: [
          { highlight: 'UNESCO World Heritage Site - Berat', icon: 'unesco', sortOrder: 1 },
          { highlight: 'Wine tasting at Albanian vineyard', icon: 'wine', sortOrder: 2 },
          { highlight: 'Fresh Adriatic seafood experience', icon: 'food', sortOrder: 3 },
          { highlight: 'Apollonia Archaeological Park', icon: 'history', sortOrder: 4 },
        ],
      },

      // Inclusions
      inclusions: {
        create: [
          // Inclusions
          { type: 'inclusion', category: 'accommodation', item: '4-star hotels - Double Deluxe rooms', sortOrder: 1 },
          { type: 'inclusion', category: 'meals', item: 'Daily breakfast at hotel', sortOrder: 2 },
          { type: 'inclusion', category: 'meals', item: '5 lunches included', sortOrder: 3 },
          { type: 'inclusion', category: 'meals', item: 'Welcome dinner in Tirana', sortOrder: 4 },
          { type: 'inclusion', category: 'transport', item: 'Private luxury car transfers', sortOrder: 5 },
          { type: 'inclusion', category: 'transport', item: 'Airport pick-up and drop-off', sortOrder: 6 },
          { type: 'inclusion', category: 'sightseeing', item: 'English-speaking guide throughout', sortOrder: 7 },
          { type: 'inclusion', category: 'sightseeing', item: 'All museum and entrance fees', sortOrder: 8 },
          { type: 'inclusion', category: 'sightseeing', item: 'Wine tasting experience', sortOrder: 9 },
          { type: 'inclusion', category: 'other', item: '24/7 emergency contact', sortOrder: 10 },

          // Exclusions
          { type: 'exclusion', category: 'other', item: 'International airfare', sortOrder: 1 },
          { type: 'exclusion', category: 'other', item: 'Travel insurance (highly recommended)', sortOrder: 2 },
          { type: 'exclusion', category: 'other', item: 'Tips and gratuities for drivers and guides', sortOrder: 3 },
          { type: 'exclusion', category: 'meals', item: 'Dinners not specified in itinerary', sortOrder: 4 },
        ],
      },

      // Pricing Tiers
      pricingTiers: {
        create: [
          { groupSize: 2, pricePerPerson: 1150, currency: 'EUR' },
          { groupSize: 4, pricePerPerson: 980, currency: 'EUR' },
          { groupSize: 6, pricePerPerson: 860, currency: 'EUR' },
        ],
      },

      // Images
      images: {
        create: [
          { url: '/uploads/tours/heritage-1.jpg', alt: 'Berat old town', type: 'gallery', sortOrder: 1, featured: true },
          { url: '/uploads/tours/heritage-2.jpg', alt: 'Kruja castle', type: 'gallery', sortOrder: 2 },
          { url: '/uploads/tours/heritage-3.jpg', alt: 'Wine tasting', type: 'gallery', sortOrder: 3 },
          { url: '/uploads/tours/heritage-4.jpg', alt: 'Apollonia ruins', type: 'gallery', sortOrder: 4 },
          { url: '/uploads/tours/heritage-5.jpg', alt: 'Adriatic coast', type: 'gallery', sortOrder: 5 },
          { url: '/uploads/tours/heritage-6.jpg', alt: 'Traditional Albanian meal', type: 'gallery', sortOrder: 6 },
        ],
      },
    },
  });

  console.log('Created tour:', tour1.name);

  // 3. Create sample booking
  const booking = await prisma.booking.create({
    data: {
      bookingReference: 'BBT-2026-000001',
      tourId: tour1.id,
      requestedDate: new Date('2026-06-15'),
      numberOfPeople: 4,
      pricePerPerson: 980,
      totalPrice: 3920,
      currency: 'EUR',
      firstName: 'Marco',
      lastName: 'Rossi',
      email: 'marco.rossi@email.com',
      phone: '+39 333 1234567',
      country: 'Italy',
      specialRequests: 'Vegetarian meal options preferred',
      status: 'PENDING',
      paymentStatus: 'UNPAID',
      agreedToTerms: true,
      agreedToCancellation: true,
    },
  });

  console.log('Created sample booking:', booking.bookingReference);

  // 4. Site settings
  await prisma.siteSettings.createMany({
    data: [
      { key: 'site_name', value: 'Best Balkan Tours', type: 'string' },
      { key: 'contact_email', value: 'info@bestbalkantours.com', type: 'string' },
      { key: 'contact_phone', value: '+355 XX XXX XXXX', type: 'string' },
      { key: 'booking_email_enabled', value: 'true', type: 'boolean' },
    ],
  });

  console.log('Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
```

**Run seed**:
```bash
npx prisma db seed
```

---

## Database Migrations

### Initial Migration
```bash
# 1. Create migration
npx prisma migrate dev --name init

# 2. Generate Prisma Client
npx prisma generate

# 3. Open Prisma Studio (optional)
npx prisma studio
```

### Future Migrations
```bash
# When schema changes:
npx prisma migrate dev --name add_testimonials

# For production:
npx prisma migrate deploy
```

---

## Prisma Client Usage Examples

### Query Tours
```typescript
import { prisma } from '@/lib/prisma';

// Get all active tours
const tours = await prisma.tour.findMany({
  where: { active: true },
  include: {
    pricingTiers: true,
    highlights: true,
  },
  orderBy: { sortOrder: 'asc' },
});

// Get single tour with full details
const tour = await prisma.tour.findUnique({
  where: { slug: 'albanian-heritage-explorer' },
  include: {
    itineraryDays: {
      orderBy: { dayNumber: 'asc' },
    },
    inclusions: {
      orderBy: { sortOrder: 'asc' },
    },
    highlights: {
      orderBy: { sortOrder: 'asc' },
    },
    pricingTiers: {
      where: { active: true },
      orderBy: { groupSize: 'asc' },
    },
    images: {
      orderBy: { sortOrder: 'asc' },
    },
  },
});
```

### Create Booking
```typescript
const booking = await prisma.booking.create({
  data: {
    bookingReference: generateBookingReference(),
    tourId,
    requestedDate,
    numberOfPeople,
    pricePerPerson,
    totalPrice: pricePerPerson * numberOfPeople,
    firstName,
    lastName,
    email,
    phone,
    country,
    specialRequests,
    agreedToTerms: true,
    agreedToCancellation: true,
    status: 'PENDING',
    paymentStatus: 'UNPAID',
  },
  include: {
    tour: true,
  },
});
```

### Update Tour
```typescript
const updatedTour = await prisma.tour.update({
  where: { id: tourId },
  data: {
    name: 'Updated Tour Name',
    description: 'New description',
    updatedAt: new Date(),
  },
});
```

### Complex Queries
```typescript
// Get tours with filters
const filteredTours = await prisma.tour.findMany({
  where: {
    active: true,
    AND: [
      { days: { gte: 6, lte: 10 } },
      { countries: { hasSome: ['Albania'] } },
      { categories: { hasSome: ['coastal'] } },
    ],
  },
  include: {
    pricingTiers: {
      where: { groupSize: 4 },
      take: 1,
    },
  },
});

// Get bookings for admin
const recentBookings = await prisma.booking.findMany({
  where: {
    createdAt: {
      gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // Last 30 days
    },
  },
  include: {
    tour: {
      select: {
        name: true,
        slug: true,
      },
    },
  },
  orderBy: {
    createdAt: 'desc',
  },
  take: 50,
});
```

---

## Database Indexes Strategy

**Indexes already included in schema**:
- `Tour`: slug, (featured + active), mainRegion
- `ItineraryDay`: tourId
- `TourInclusion`: (tourId + type)
- `PricingTier`: tourId
- `TourImage`: (tourId + type)
- `Booking`: bookingReference, email, status, tourId, requestedDate
- `User`: email
- `Session`: token, userId
- `SiteSettings`: key

**Performance**: These indexes optimize common queries (list tours, get tour by slug, admin bookings list).

---

## Backup & Recovery

### Automated Backups (Production)
```bash
# Daily backup script
pg_dump $DATABASE_URL > backup-$(date +%Y%m%d).sql

# Restore from backup
psql $DATABASE_URL < backup-20260615.sql
```

### Vercel Postgres
- Automatic daily backups (Pro plan)
- Point-in-time recovery available

---

## Data Validation with Zod

```typescript
// lib/validations/booking.ts
import { z } from 'zod';

export const bookingSchema = z.object({
  tourId: z.string().cuid(),
  requestedDate: z.coerce.date().min(new Date()),
  numberOfPeople: z.number().int().min(2).max(10),
  firstName: z.string().min(2).max(50),
  lastName: z.string().min(2).max(50),
  email: z.string().email(),
  phone: z.string().min(8).max(20),
  country: z.string().min(2).max(50),
  specialRequests: z.string().max(1000).optional(),
  dietaryRestrictions: z.string().max(500).optional(),
  agreedToTerms: z.boolean().refine((val) => val === true, {
    message: 'You must agree to terms and conditions',
  }),
  agreedToCancellation: z.boolean().refine((val) => val === true, {
    message: 'You must agree to cancellation policy',
  }),
});

export type BookingFormData = z.infer<typeof bookingSchema>;
```

---

## Next Steps
See: `05-USER-FLOWS-SCENARIOS.md` for detailed user journeys
See: `06-TECHNICAL-ARCHITECTURE.md` for system architecture
See: `07-IMPLEMENTATION-ROADMAP.md` for step-by-step build plan
