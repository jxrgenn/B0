import { prisma } from "@/lib/prisma";
import { FadeImage } from "@/components/fade-image";
import { HERO_IMAGE_URLS } from "@/lib/hero-images";
import { Link } from "@/i18n/navigation";

async function getPopularTours() {
  try {
    console.log('[FeaturedProductsSection] Fetching popular tours from database...');
    const tours = await prisma.tour.findMany({
      where: {
        active: true,
        featured: true,
      },
      include: {
        pricingTiers: {
          where: { active: true },
          orderBy: { groupSize: 'asc' },
          take: 1, // Get lowest price (smallest group)
        },
      },
      orderBy: { sortOrder: 'asc' },
      take: 6,
    });

    console.log(`[FeaturedProductsSection] ✅ Found ${tours.length} tours`);
    tours.forEach(tour => {
      console.log(`  - ${tour.name} (${tour.days} days, from €${tour.pricingTiers[0]?.pricePerPerson || 'N/A'})`);
    });

    return tours;
  } catch (error) {
    console.error('[FeaturedProductsSection] ❌ Error fetching tours:', error);
    return [];
  }
}

export async function FeaturedProductsSection() {
  const tours = await getPopularTours();

  if (tours.length === 0) {
    console.warn('[FeaturedProductsSection] ⚠️ No tours found to display');
  }

  return (
    <section id="tours" className="bg-background">
      {/* Section Title */}
      <div className="px-6 py-20 text-center md:px-12 md:py-28 lg:px-20 lg:py-32 lg:pb-20">
        <h2 className="text-3xl font-medium tracking-tight text-foreground md:text-4xl lg:text-5xl">
          Discover Our Most Popular Tours
        </h2>
        <p className="mx-auto mt-6 max-w-md text-sm text-muted-foreground">
          Hand-picked Experiences
        </p>
      </div>

      {/* Tours Grid */}
      <div className="grid grid-cols-1 gap-4 px-6 pb-20 md:grid-cols-3 md:px-12 lg:px-20">
        {tours.map((tour) => {
          const lowestPrice = tour.pricingTiers[0]?.pricePerPerson || 0;

          return (
            <Link key={tour.id} href={`/tours/${tour.slug}`} className="group block">
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <FadeImage
                  src={HERO_IMAGE_URLS[0]}
                  alt={tour.heroImageAlt || tour.name}
                  fill
                  className="object-cover group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="py-6">
                <p className="mb-2 text-xs uppercase tracking-widest text-muted-foreground">
                  {tour.days} {tour.days === 1 ? 'Day' : 'Days'}
                </p>
                <h3 className="text-foreground text-xl font-semibold">
                  {tour.name}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  From €{lowestPrice} per person
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
