import { prisma } from '@/lib/prisma';
import { Link } from '@/i18n/navigation';
import { FadeImage } from '@/components/fade-image';
import { Header } from '@/components/header';
import { Clock, MapPin } from 'lucide-react';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { HERO_IMAGE_URLS } from '@/lib/hero-images';

interface ToursPageProps {
  params: Promise<{ locale: string }>;
}

export const metadata: Metadata = {
  title: 'All Tours | BestBalkanTours',
  description: 'Browse all our tours through Albania and the Balkans. Cultural tours, adventure tours, UNESCO sites, and more.',
};

export const dynamic = 'force-dynamic';

async function getAllTours() {
  const tours = await prisma.tour.findMany({
    where: { active: true },
    include: {
      pricingTiers: {
        where: { active: true },
        orderBy: { groupSize: 'asc' },
        take: 1,
      },
      highlights: {
        orderBy: { sortOrder: 'asc' },
        take: 3,
      },
    },
    orderBy: { sortOrder: 'asc' },
  });

  return tours;
}

export default async function ToursPage({ params }: ToursPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const tours = await getAllTours();

  return (
    <div className="min-h-screen bg-background">
      <Header />
    <div className="pt-32 pb-20">
      <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-20">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold md:text-5xl">All Tours</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Discover authentic experiences across Albania and the Balkans
          </p>
        </div>

        {/* Tours Grid */}
        {tours.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-muted-foreground">No tours available at the moment.</p>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {tours.map((tour) => {
              const lowestPrice = tour.pricingTiers[0]?.pricePerPerson || 0;
              const heroSrc = tour.heroImage || HERO_IMAGE_URLS[0];

              return (
                <Link
                  key={tour.id}
                  href={`/tours/${tour.slug}`}
                  className="group block"
                >
                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-secondary">
                    <FadeImage
                      src={heroSrc}
                      alt={tour.heroImageAlt || tour.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  {/* Content */}
                  <div className="mt-4">
                    {/* Meta */}
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>{tour.days} days</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        <span>{tour.countries.join(', ')}</span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="mt-2 text-xl font-semibold transition-colors group-hover:text-foreground/80">
                      {tour.name}
                    </h3>

                    {/* Tagline */}
                    {tour.tagline && (
                      <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                        {tour.tagline}
                      </p>
                    )}

                    {/* Highlights */}
                    {tour.highlights.length > 0 && (
                      <ul className="mt-3 space-y-1">
                        {tour.highlights.map((highlight) => (
                          <li key={highlight.id} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-foreground" />
                            <span className="line-clamp-1">{highlight.highlight}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Price */}
                    <div className="mt-4 flex items-baseline gap-2">
                      <span className="text-sm text-muted-foreground">From</span>
                      <span className="text-2xl font-bold">€{lowestPrice}</span>
                      <span className="text-sm text-muted-foreground">per person</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
    </div>
  );
}
