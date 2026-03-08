import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient({});

async function main() {
  console.log('🌱 Starting seed...');

  // 1. Create admin user
  const passwordHash = await bcrypt.hash('Admin@123!', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'edrindudushi@gmail.com' },
    update: {},
    create: {
      email: 'edrindudushi@gmail.com',
      name: 'Admin User',
      passwordHash,
      role: 'ADMIN',
    },
  });

  console.log('✅ Admin user created:', admin.email);

  // 2. Create Tour 1: Albania Highlights (4 days)
  const tour1 = await prisma.tour.upsert({
    where: { slug: 'albania-highlights' },
    update: {},
    create: {
      slug: 'albania-highlights',
      name: 'Albania Highlights',
      tagline: 'Discover Albania essence in just 4 days',
      description: `Experience the best of Albania in this compact 4-day tour. Perfect for first-time visitors, this journey takes you through Tirana vibrant capital, the historic mountain town of Kruja, and the ancient coastal city of Durres. Immerse yourself in Albanian culture, taste authentic cuisine, and explore centuries of history.`,
      days: 4,
      nights: 3,
      countries: ['Albania'],
      mainRegion: 'Albania',
      categories: ['cultural', 'historical'],
      tags: ['UNESCO', 'beginner-friendly', 'short-tour'],
      accommodationType: '4-star',
      accommodationDesc: '4-star hotel in Center of Tirana - Double Deluxe rooms',
      difficultyLevel: 'easy',
      featured: true,
      active: true,
      sortOrder: 1,
      heroImage: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=2000',
      heroImageAlt: 'Kruja castle overlooking mountains',
      metaTitle: 'Albania Highlights Tour - 4 Days | BestBalkanTours',
      metaDescription: 'Discover Albania in 4 days: Tirana, Kruja, Durres. UNESCO sites, traditional cuisine, expert guides. Starting from €750 per person.',

      itineraryDays: {
        create: [
          {
            dayNumber: 1,
            title: 'TIRANA - Arrival',
            description: 'Arrival at Mother Tereza International Airport. Meet and greet by our guide. Transfer to your 4-star hotel in the heart of Tirana. Enjoy a welcome dinner at a traditional Albanian restaurant featuring local specialties.',
            locations: ['Tirana'],
            breakfast: false,
            lunch: null,
            dinner: 'Welcome dinner at traditional Tirana restaurant',
            overnight: 'Tirana',
            sortOrder: 1,
          },
          {
            dayNumber: 2,
            title: 'KRUJA - Mountain History',
            description: 'Morning departure to Kruja, the historic mountain town 600m above sea level. Visit the Skanderbeg Museum inside the impressive medieval fortress, explore the authentic Old Bazaar with its silver filigree artisans, and discover the Ethnographic Museum. Enjoy a traditional lunch inside the castle walls.',
            locations: ['Kruja'],
            breakfast: true,
            lunch: 'Traditional Albanian lunch in castle restaurant',
            dinner: null,
            overnight: 'Tirana',
            sortOrder: 2,
            activities: [
              { type: 'visit', location: 'Skanderbeg Museum', duration: '1.5 hours', description: 'Explore the life of Albania national hero' },
              { type: 'visit', location: 'Old Bazaar', duration: '1 hour', description: 'Shop for authentic handicrafts and silver filigree' },
              { type: 'visit', location: 'Ethnographic Museum', duration: '1 hour', description: 'See traditional Albanian house circa 1800' }
            ],
          },
          {
            dayNumber: 3,
            title: 'DURRES - Coastal Antiquity',
            description: 'Full day exploring Durres, Albania ancient port city. Visit the impressive Roman amphitheater (one of the largest in the Balkans), Byzantine city walls, and Archaeological Museum. Enjoy fresh seafood lunch by the Adriatic. Return to Tirana for evening at leisure, optional nightlife exploration.',
            locations: ['Durres', 'Tirana'],
            breakfast: true,
            lunch: 'Fresh Adriatic seafood lunch by the sea',
            dinner: null,
            overnight: 'Tirana',
            sortOrder: 3,
            activities: [
              { type: 'visit', location: 'Roman Amphitheater', duration: '1 hour', description: '2nd century amphitheater, seats 20,000' },
              { type: 'visit', location: 'Archaeological Museum', duration: '1 hour', description: 'Artifacts from ancient Illyria to Byzantine era' },
              { type: 'leisure', location: 'Durres Beach', duration: '1 hour', description: 'Relax by the Adriatic coast' }
            ],
          },
          {
            dayNumber: 4,
            title: 'TIRANA - Departure',
            description: 'Late morning checkout. Time for last-minute shopping in Tirana bazaar for authentic Albanian souvenirs. Transfer to Mother Tereza International Airport for your departure flight.',
            locations: ['Tirana'],
            breakfast: true,
            lunch: null,
            dinner: null,
            overnight: '',
            sortOrder: 4,
          },
        ],
      },

      highlights: {
        create: [
          { highlight: 'UNESCO candidate site - Kruja Castle', icon: 'castle', sortOrder: 1 },
          { highlight: 'Roman amphitheater & Byzantine walls', icon: 'history', sortOrder: 2 },
          { highlight: 'Traditional Albanian cuisine experiences', icon: 'food', sortOrder: 3 },
          { highlight: 'Expert English-speaking guides', icon: 'guide', sortOrder: 4 },
          { highlight: 'Perfect for first-time visitors', icon: 'star', sortOrder: 5 },
        ],
      },

      inclusions: {
        create: [
          { type: 'inclusion', category: 'accommodation', item: '4-star hotel in Tirana center - Double Deluxe rooms (3 nights)', sortOrder: 1 },
          { type: 'inclusion', category: 'meals', item: 'Daily breakfast at hotel', sortOrder: 2 },
          { type: 'inclusion', category: 'meals', item: 'Welcome dinner in Tirana', sortOrder: 3 },
          { type: 'inclusion', category: 'meals', item: 'Traditional lunch in Kruja castle', sortOrder: 4 },
          { type: 'inclusion', category: 'meals', item: 'Seafood lunch in Durres', sortOrder: 5 },
          { type: 'inclusion', category: 'transport', item: 'Private luxury vehicle with AC', sortOrder: 6 },
          { type: 'inclusion', category: 'transport', item: 'Airport pick-up and drop-off', sortOrder: 7 },
          { type: 'inclusion', category: 'sightseeing', item: 'English-speaking professional guide (all days)', sortOrder: 8 },
          { type: 'inclusion', category: 'sightseeing', item: 'All museum and entrance fees', sortOrder: 9 },
          { type: 'inclusion', category: 'other', item: '24/7 emergency contact support', sortOrder: 10 },

          { type: 'exclusion', category: 'other', item: 'International airfare', sortOrder: 1 },
          { type: 'exclusion', category: 'other', item: 'Travel insurance (highly recommended)', sortOrder: 2 },
          { type: 'exclusion', category: 'other', item: 'Tips and gratuities for guide and driver', sortOrder: 3 },
          { type: 'exclusion', category: 'meals', item: 'Dinners on days 2 and 3 (allows flexibility to explore)', sortOrder: 4 },
          { type: 'exclusion', category: 'other', item: 'Personal expenses and souvenirs', sortOrder: 5 },
        ],
      },

      pricingTiers: {
        create: [
          { groupSize: 2, pricePerPerson: 970, currency: 'EUR', active: true },
          { groupSize: 4, pricePerPerson: 860, currency: 'EUR', active: true },
          { groupSize: 6, pricePerPerson: 750, currency: 'EUR', active: true },
        ],
      },

      images: {
        create: [
          { url: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=2000', alt: 'Kruja castle', type: 'gallery', sortOrder: 1, featured: true },
          { url: 'https://images.unsplash.com/photo-1601815777271-51d0c52009d9?q=80&w=2000', alt: 'Durres amphitheater', type: 'gallery', sortOrder: 2 },
          { url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2000', alt: 'Traditional Albanian meal', type: 'gallery', sortOrder: 3 },
          { url: 'https://images.unsplash.com/photo-1555881603-385e4bb2d0c7?q=80&w=2000', alt: 'Tirana cityscape', type: 'gallery', sortOrder: 4 },
        ],
      },
    },
  });

  console.log('✅ Tour created:', tour1.name);

  // 3. Site settings
  await prisma.siteSettings.upsert({
    where: { key: 'site_name' },
    update: {},
    create: { key: 'site_name', value: 'Best Balkan Tours', type: 'string' },
  });

  await prisma.siteSettings.upsert({
    where: { key: 'contact_email' },
    update: {},
    create: { key: 'contact_email', value: 'edrindudushi@gmail.com', type: 'string' },
  });

  console.log('✅ Site settings created');

  console.log('🎉 Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
