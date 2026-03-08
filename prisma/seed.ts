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

  console.log('✅ Tour 1 created:', tour1.name);

  // Tour 2: Albanian Heritage Explorer (6 days)
  const tour2 = await prisma.tour.upsert({
    where: { slug: 'albanian-heritage-explorer' },
    update: {},
    create: {
      slug: 'albanian-heritage-explorer',
      name: 'Albanian Heritage Explorer',
      tagline: 'Uncover centuries of history in the land of eagles',
      description: `Journey through Albania's rich heritage on this 6-day cultural odyssey. From the bustling capital of Tirana to three UNESCO World Heritage sites - the museum city of Berat, the stone city of Gjirokastra, and the ancient ruins of Butrint. Experience traditional Albanian hospitality, sample authentic cuisine, and discover why Albania is Europe's best-kept secret.`,
      days: 6,
      nights: 5,
      countries: ['Albania'],
      mainRegion: 'Albania',
      categories: ['cultural', 'historical', 'UNESCO'],
      tags: ['UNESCO', 'heritage', 'cultural-immersion'],
      accommodationType: '3-star',
      accommodationDesc: '3-star hotels in city centers',
      difficultyLevel: 'easy',
      featured: true,
      active: true,
      sortOrder: 2,
      heroImage: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?q=80&w=2000',
      heroImageAlt: 'Berat UNESCO city white houses',
      metaTitle: 'Albanian Heritage Explorer - 6 Days | BestBalkanTours',
      metaDescription: 'Explore 3 UNESCO sites in Albania: Berat, Gjirokastra, Butrint. 6-day cultural tour with expert guides. From €860 per person.',

      itineraryDays: {
        create: [
          { dayNumber: 1, title: 'TIRANA - Capital Welcome', description: 'Arrival at Mother Tereza International Airport. Transfer to hotel in central Tirana. Evening walking tour of Skanderbeg Square, National Museum, and vibrant Blloku district. Welcome dinner featuring traditional Albanian dishes.', locations: ['Tirana'], breakfast: false, lunch: null, dinner: 'Welcome dinner in Tirana', overnight: 'Tirana', sortOrder: 1 },
          { dayNumber: 2, title: 'BERAT - Museum City', description: 'Drive to Berat, the "City of a Thousand Windows" and UNESCO World Heritage site. Explore the hilltop castle with its Byzantine churches, walk through the Mangalem and Gorica quarters.', locations: ['Berat'], breakfast: true, lunch: 'Traditional lunch in Berat', dinner: null, overnight: 'Berat', sortOrder: 2 },
          { dayNumber: 3, title: 'GJIROKASTRA - Stone City', description: 'Travel to Gjirokastra, another UNESCO site known as the "Stone City". Tour the imposing castle and Cold War tunnel, visit the Ethnographic Museum, explore the Old Bazaar.', locations: ['Gjirokastra'], breakfast: true, lunch: 'Lunch in Gjirokastra', dinner: null, overnight: 'Gjirokastra', sortOrder: 3 },
          { dayNumber: 4, title: 'BUTRINT - Ancient Ruins', description: 'Journey to Butrint National Park, our third UNESCO site. Explore this remarkable archaeological site spanning 2,500 years - Greek theater, Roman baths, Byzantine basilica.', locations: ['Butrint', 'Blue Eye'], breakfast: true, lunch: 'Picnic lunch', dinner: 'Seafood dinner', overnight: 'Saranda', sortOrder: 4 },
          { dayNumber: 5, title: 'ALBANIAN RIVIERA - Coastal Beauty', description: 'Drive along the stunning Albanian Riviera. Stop at Ksamil beaches, visit Porto Palermo Castle, explore the mountain village of Qeparo. Evening return to Tirana via scenic route.', locations: ['Ksamil', 'Porto Palermo', 'Himare'], breakfast: true, lunch: 'Beachside lunch', dinner: null, overnight: 'Tirana', sortOrder: 5 },
          { dayNumber: 6, title: 'DEPARTURE', description: 'Morning at leisure for last-minute shopping at Tirana\'s Grand Bazaar. Transfer to airport for departure flight.', locations: ['Tirana'], breakfast: true, lunch: null, dinner: null, overnight: '', sortOrder: 6 },
        ],
      },

      highlights: {
        create: [
          { highlight: '3 UNESCO World Heritage Sites in one tour', icon: 'unesco', sortOrder: 1 },
          { highlight: 'Expert historians as guides', icon: 'guide', sortOrder: 2 },
          { highlight: 'Traditional guesthouses in historic towns', icon: 'accommodation', sortOrder: 3 },
          { highlight: 'Albanian Riviera coastal drive', icon: 'scenic', sortOrder: 4 },
          { highlight: 'Small groups for authentic experiences', icon: 'group', sortOrder: 5 },
        ],
      },

      inclusions: {
        create: [
          { type: 'inclusion', category: 'accommodation', item: '5 nights 3-star hotels/guesthouses', sortOrder: 1 },
          { type: 'inclusion', category: 'meals', item: 'Daily breakfast', sortOrder: 2 },
          { type: 'inclusion', category: 'meals', item: '4 lunches as specified', sortOrder: 3 },
          { type: 'inclusion', category: 'meals', item: '2 dinners (welcome + seafood)', sortOrder: 4 },
          { type: 'inclusion', category: 'transport', item: 'Private AC vehicle throughout', sortOrder: 5 },
          { type: 'inclusion', category: 'transport', item: 'Airport transfers', sortOrder: 6 },
          { type: 'inclusion', category: 'sightseeing', item: 'English-speaking guide', sortOrder: 7 },
          { type: 'inclusion', category: 'sightseeing', item: 'All entrance fees to sites/museums', sortOrder: 8 },
          { type: 'exclusion', category: 'other', item: 'International flights', sortOrder: 1 },
          { type: 'exclusion', category: 'other', item: 'Travel insurance', sortOrder: 2 },
          { type: 'exclusion', category: 'other', item: 'Tips for guide and driver', sortOrder: 3 },
          { type: 'exclusion', category: 'meals', item: 'Some meals for flexibility', sortOrder: 4 },
        ],
      },

      pricingTiers: {
        create: [
          { groupSize: 2, pricePerPerson: 1150, currency: 'EUR', active: true },
          { groupSize: 4, pricePerPerson: 1050, currency: 'EUR', active: true },
          { groupSize: 6, pricePerPerson: 860, currency: 'EUR', active: true },
        ],
      },
    },
  });

  console.log('✅ Tour 2 created:', tour2.name);

  // Tour 3: Grand Albania Tour (8 days)
  const tour3 = await prisma.tour.upsert({
    where: { slug: 'grand-albania-tour' },
    update: {},
    create: {
      slug: 'grand-albania-tour',
      name: 'Grand Albania Tour',
      tagline: 'The complete Albanian experience from mountains to coast',
      description: `This comprehensive 8-day journey showcases the full diversity of Albania - from the northern mountains to the southern beaches, from ancient archaeological sites to vibrant modern cities. Experience UNESCO heritage sites, pristine national parks, traditional villages, and the stunning Albanian Riviera. This is Albania in full.`,
      days: 8,
      nights: 7,
      countries: ['Albania'],
      mainRegion: 'Albania',
      categories: ['cultural', 'adventure', 'scenic'],
      tags: ['comprehensive', 'UNESCO', 'mountains', 'beaches'],
      accommodationType: '3-4 star',
      accommodationDesc: 'Mix of 3-star and 4-star hotels',
      difficultyLevel: 'moderate',
      featured: true,
      active: true,
      sortOrder: 3,
      heroImage: 'https://images.unsplash.com/photo-1533873984035-25970ab07461?q=80&w=2000',
      heroImageAlt: 'Albanian Alps mountains',
      metaTitle: 'Grand Albania Tour - 8 Days | BestBalkanTours',
      metaDescription: 'Complete 8-day Albania tour: mountains, UNESCO sites, Albanian Riviera. From €850 per person.',

      itineraryDays: {
        create: [
          { dayNumber: 1, title: 'TIRANA - Arrival', description: 'Airport pickup, hotel check-in, evening walking tour of Tirana highlights.', locations: ['Tirana'], breakfast: false, lunch: null, dinner: 'Welcome dinner', overnight: 'Tirana', sortOrder: 1 },
          { dayNumber: 2, title: 'SHKODER & ROZAFA CASTLE', description: 'Visit Lake Shkoder and Rozafa Castle. Explore the Marubi Photo Museum and old town. Traditional lunch by the lake.', locations: ['Shkoder'], breakfast: true, lunch: 'Traditional lunch', dinner: null, overnight: 'Shkoder', sortOrder: 2 },
          { dayNumber: 3, title: 'THETH NATIONAL PARK', description: 'Day trip to the Albanian Alps. Hike to the Blue Eye of Theth, visit the Lock-in Tower and traditional village.', locations: ['Theth'], breakfast: true, lunch: 'Mountain lunch', dinner: null, overnight: 'Shkoder', sortOrder: 3 },
          { dayNumber: 4, title: 'BERAT - UNESCO City', description: 'Drive to Berat. Explore the castle, Onufri Museum, and historic quarters. Overnight in traditional guesthouse.', locations: ['Berat'], breakfast: true, lunch: 'Lunch in Berat', dinner: null, overnight: 'Berat', sortOrder: 4 },
          { dayNumber: 5, title: 'GJIROKASTRA - Stone City', description: 'Travel to Gjirokastra UNESCO site. Castle tour, ethnographic museum, old bazaar exploration.', locations: ['Gjirokastra'], breakfast: true, lunch: 'Traditional lunch', dinner: null, overnight: 'Gjirokastra', sortOrder: 5 },
          { dayNumber: 6, title: 'BUTRINT & SARANDA', description: 'Morning at Butrint archaeological site. Afternoon at Blue Eye spring. Evening in Saranda coastal town.', locations: ['Butrint', 'Saranda'], breakfast: true, lunch: 'Picnic', dinner: 'Seafood dinner', overnight: 'Saranda', sortOrder: 6 },
          { dayNumber: 7, title: 'ALBANIAN RIVIERA', description: 'Full day driving the stunning coastal route. Stop at beaches, Porto Palermo, Himare, Dhermi. Return to Tirana.', locations: ['Albanian Riviera'], breakfast: true, lunch: 'Beachside lunch', dinner: null, overnight: 'Tirana', sortOrder: 7 },
          { dayNumber: 8, title: 'DEPARTURE', description: 'Free morning, airport transfer for departure.', locations: ['Tirana'], breakfast: true, lunch: null, dinner: null, overnight: '', sortOrder: 8 },
        ],
      },

      highlights: {
        create: [
          { highlight: 'Albanian Alps hiking in Theth', sortOrder: 1 },
          { highlight: 'All major UNESCO sites', sortOrder: 2 },
          { highlight: 'Complete Albanian Riviera coastal drive', sortOrder: 3 },
          { highlight: 'Mix of adventure and culture', sortOrder: 4 },
        ],
      },

      inclusions: {
        create: [
          { type: 'inclusion', category: 'accommodation', item: '7 nights accommodation (mix 3-4 star)', sortOrder: 1 },
          { type: 'inclusion', category: 'meals', item: 'All breakfasts', sortOrder: 2 },
          { type: 'inclusion', category: 'meals', item: '6 lunches', sortOrder: 3 },
          { type: 'inclusion', category: 'meals', item: '2 dinners', sortOrder: 4 },
          { type: 'inclusion', category: 'transport', item: 'Private vehicle throughout', sortOrder: 5 },
          { type: 'inclusion', category: 'sightseeing', item: 'All entrance fees', sortOrder: 6 },
          { type: 'exclusion', category: 'other', item: 'International flights', sortOrder: 1 },
          { type: 'exclusion', category: 'other', item: 'Travel insurance', sortOrder: 2 },
        ],
      },

      pricingTiers: {
        create: [
          { groupSize: 2, pricePerPerson: 1150, currency: 'EUR', active: true },
          { groupSize: 4, pricePerPerson: 950, currency: 'EUR', active: true },
          { groupSize: 6, pricePerPerson: 850, currency: 'EUR', active: true },
        ],
      },
    },
  });

  console.log('✅ Tour 3 created:', tour3.name);

  // Site settings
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
