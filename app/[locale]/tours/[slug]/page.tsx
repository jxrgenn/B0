import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import Image from 'next/image';
import { CalendarDays, MapPin, Users, Clock } from 'lucide-react';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { HERO_IMAGE_URLS } from '@/lib/hero-images';
import { Header } from '@/components/header';
import { RequestBookingButton } from '@/components/request-booking-button';

interface TourPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export const dynamic = 'force-dynamic';

async function getTour(slug: string) {
  const tour = await prisma.tour.findUnique({
    where: {
      slug,
      active: true,
    },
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

  if (!tour) {
    return null;
  }

  return tour;
}

export async function generateMetadata({ params }: TourPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tour = await getTour(slug);

  if (!tour) {
    return {
      title: 'Tour Not Found',
    };
  }

  return {
    title: tour.metaTitle || `${tour.name} - ${tour.days} Days | BestBalkanTours`,
    description: tour.metaDescription || tour.description,
    openGraph: {
      title: tour.name,
      description: tour.description,
      images: [tour.heroImage || HERO_IMAGE_URLS[0]],
    },
  };
}

export default async function TourPage({ params }: TourPageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const tour = await getTour(slug);

  if (!tour) {
    notFound();
  }

  const lowestPrice = tour.pricingTiers[0]?.pricePerPerson || 0;
  const inclusions = tour.inclusions.filter((i) => i.type === 'inclusion');
  const exclusions = tour.inclusions.filter((i) => i.type === 'exclusion');
  const heroSrc = tour.heroImage || HERO_IMAGE_URLS[0];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Hero Image */}
      <div className="relative h-[60vh] w-full">
        <Image
          src={heroSrc}
          alt={tour.heroImageAlt || tour.name}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />

        {/* Tour Name Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 lg:p-20">
          <div className="max-w-4xl">
            <h1 className="text-4xl font-bold text-white md:text-5xl lg:text-6xl">
              {tour.name}
            </h1>
            {tour.tagline && (
              <p className="mt-4 text-xl text-white/90 md:text-2xl">
                {tour.tagline}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-7xl px-6 py-12 md:px-12 lg:px-20">
        {/* Quick Facts Bar */}
        <div className="grid grid-cols-2 gap-4 border-b border-border pb-8 md:grid-cols-4">
          <div className="flex items-center gap-3">
            <Clock className="h-5 w-5 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">Duration</p>
              <p className="font-medium">{tour.days} Days / {tour.nights} Nights</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <MapPin className="h-5 w-5 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">Countries</p>
              <p className="font-medium">{tour.countries.join(', ')}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Users className="h-5 w-5 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">Group Size</p>
              <p className="font-medium">2-10 people</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <CalendarDays className="h-5 w-5 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">From</p>
              <p className="font-medium text-2xl">€{lowestPrice}</p>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="mt-12 grid gap-12 lg:grid-cols-3">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2">
            {/* Overview */}
            <section className="mb-12">
              <h2 className="mb-4 text-2xl font-bold">Overview</h2>
              <p className="text-lg leading-relaxed text-muted-foreground">
                {tour.description}
              </p>
            </section>

            {/* Highlights */}
            {tour.highlights.length > 0 && (
              <section className="mb-12">
                <h2 className="mb-4 text-2xl font-bold">Tour Highlights</h2>
                <ul className="space-y-3">
                  {tour.highlights.map((highlight) => (
                    <li key={highlight.id} className="flex items-start gap-3">
                      <span className="mt-1 h-2 w-2 rounded-full bg-foreground flex-shrink-0" />
                      <span className="text-muted-foreground">{highlight.highlight}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Day-by-Day Itinerary */}
            <section className="mb-12">
              <h2 className="mb-6 text-2xl font-bold">Day-by-Day Itinerary</h2>
              <div className="space-y-6">
                {tour.itineraryDays.map((day) => (
                  <div key={day.id} className="rounded-lg border border-border p-6">
                    <div className="mb-3 flex items-center gap-4">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-foreground text-background font-bold">
                        {day.dayNumber}
                      </span>
                      <h3 className="text-xl font-semibold">{day.title}</h3>
                    </div>
                    <p className="leading-relaxed text-muted-foreground">
                      {day.description}
                    </p>

                    {/* Meals */}
                    <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
                      {day.breakfast && <span>✓ Breakfast</span>}
                      {day.lunch && <span>✓ Lunch</span>}
                      {day.dinner && <span>✓ Dinner</span>}
                    </div>

                    {/* Overnight */}
                    {day.overnight && (
                      <p className="mt-2 text-sm text-muted-foreground">
                        Overnight in {day.overnight}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Inclusions/Exclusions */}
            <section className="mb-12">
              <div className="grid gap-8 md:grid-cols-2">
                {/* Inclusions */}
                <div>
                  <h3 className="mb-4 text-xl font-bold text-green-600">What&apos;s Included</h3>
                  <ul className="space-y-2">
                    {inclusions.map((item) => (
                      <li key={item.id} className="flex items-start gap-2 text-sm">
                        <span className="text-green-600">✓</span>
                        <span className="text-muted-foreground">{item.item}</span>
                      </li>
                    ))}
                    {inclusions.length === 0 && (
                      <li className="text-sm text-muted-foreground">—</li>
                    )}
                  </ul>
                </div>

                {/* Exclusions */}
                <div>
                  <h3 className="mb-4 text-xl font-bold text-red-600">What&apos;s Not Included</h3>
                  <ul className="space-y-2">
                    {exclusions.map((item) => (
                      <li key={item.id} className="flex items-start gap-2 text-sm">
                        <span className="text-red-600">✗</span>
                        <span className="text-muted-foreground">{item.item}</span>
                      </li>
                    ))}
                    {exclusions.length === 0 && (
                      <li className="text-sm text-muted-foreground">—</li>
                    )}
                  </ul>
                </div>
              </div>
            </section>
          </div>

          {/* Right Column - Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              {/* Pricing Card */}
              <div className="rounded-lg border border-border p-6">
                <h3 className="mb-4 text-xl font-bold">Pricing</h3>

                <div className="space-y-3">
                  {tour.pricingTiers.map((tier) => (
                    <div key={tier.id} className="flex items-center justify-between border-b border-border pb-3 last:border-0">
                      <span className="text-muted-foreground">
                        {tier.groupSize} {tier.groupSize === 1 ? 'person' : 'people'}
                      </span>
                      <span className="font-bold">
                        €{tier.pricePerPerson}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="mt-4 text-sm text-muted-foreground">
                  Price per person based on group size
                </p>

                {/* Book Now CTA */}
                <RequestBookingButton
                  tourId={tour.id}
                  tourName={tour.name}
                  pricePerPerson={lowestPrice}
                />

                <p className="mt-4 text-center text-xs text-muted-foreground">
                  We&apos;ll contact you within 24 hours
                </p>
              </div>

              {/* Contact Info */}
              <div className="mt-6 rounded-lg bg-muted p-6">
                <h4 className="mb-2 font-semibold">Questions?</h4>
                <p className="mb-4 text-sm text-muted-foreground">
                  Contact us for custom arrangements
                </p>
                <a href="mailto:edrindudushi@gmail.com" className="text-sm font-medium hover:underline">
                  edrindudushi@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
