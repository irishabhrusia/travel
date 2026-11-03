require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const mongoose = require('mongoose');
const Destination = require('../models/Destination');
const Package = require('../models/Package');
const { toKebabCase } = require('../utils/slugify');

// Import destinations data from client
const { DESTINATIONS_DATA } = require('../../client/src/lib/destinationsData.js');

// Standard inclusions and exclusions templates for seeded packages
const DEFAULT_INCLUSIONS = [
  'Handpicked 3-Star / 4-Star Hotel or Resort Accommodation',
  'Daily Breakfast and Gourmet Dinner',
  'Private AC Vehicle for all Transfers & Sightseeing',
  'Dedicated English/Hindi-speaking Driver & Local Guide Assistance',
  'Toll taxes, parking charges, and driver allowances included',
];

const DEFAULT_EXCLUSIONS = [
  'Airfare or Train tickets (Available on request via YTC)',
  'Personal expenses, laundry, telephone calls, and room service',
  'Monument entrance fees, camera charges, and optional adventure activity costs',
  'Travel Insurance and emergency medical evacuation',
  'Anything not explicitly mentioned in the package inclusions',
];

/**
 * Helper to generate a realistic day-wise itinerary based on package title and destination
 */
function generateItinerary(title, destName, durationStr) {
  const daysMatch = durationStr.match(/(\d+)\s*Days?/i);
  const numDays = daysMatch ? parseInt(daysMatch[1], 10) : 5;

  const itinerary = [];
  for (let i = 1; i <= numDays; i++) {
    if (i === 1) {
      itinerary.push({
        day: 1,
        title: `Arrival & Welcome in ${destName}`,
        description: `Arrive at the nearest airport or railway station. Meet and greet with your dedicated YTC travel representative. Smooth private transfer to your hotel. Evening at leisure to stroll local markets and relax.`,
      });
    } else if (i === numDays) {
      itinerary.push({
        day: numDays,
        title: `Farewell ${destName} & Return Journey`,
        description: `Enjoy a hearty breakfast at your hotel. Complete check-out formalities. Depending on your flight/train schedule, indulge in last-minute souvenir shopping before being transferred safely to the airport/station with cherished memories.`,
      });
    } else if (i === 2) {
      itinerary.push({
        day: 2,
        title: `Signature Landmarks & Sightseeing in ${destName}`,
        description: `Full-day curated tour covering the prominent historical landmarks, breathtaking viewpoints, and cultural heritage spots of ${destName}. Guided insights and photography stops included.`,
      });
    } else if (i === 3) {
      itinerary.push({
        day: 3,
        title: `Scenic Excursion & Nature Immersion`,
        description: `Embark on a scenic day trip exploring nearby valleys, coastal stretches, or historic palace complexes. Enjoy authentic local cuisine at a recommended partner restaurant.`,
      });
    } else {
      itinerary.push({
        day: i,
        title: `Adventure & Leisure in ${destName} (Day ${i})`,
        description: `Engage in outdoor activities, photography, local shopping, and immersive cultural experiences tailored for ${title}. Evening sunset view and relaxation.`,
      });
    }
  }
  return itinerary;
}

// Curated landmark galleries for destinations
const DEST_GALLERIES = {
  kashmir: [
    "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
  ],
  goa: [
    "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1200&q=80",
  ],
  "manali-shimla": [
    "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
  ],
  "jaipur-udaipur": [
    "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1609137144820-721389e8557a?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80",
  ],
  kerala: [
    "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
  ],
  maldives: [
    "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1200&q=80",
  ],
  dubai: [
    "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1580674684081-7617fbf3d745?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
  ],
};

async function seed() {
  console.log('🌱 Starting YTC Travel Data Migration & Seed...');

  const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ytc_travel';
  await mongoose.connect(mongoUri);
  console.log('✅ Connected to MongoDB:', mongoUri);

  let seededDestinationsCount = 0;
  let seededPackagesCount = 0;

  const destinationMap = new Map(); // slug -> Destination Document

  // 1. Seed All 27 Destinations
  for (let idx = 0; idx < DESTINATIONS_DATA.length; idx++) {
    const d = DESTINATIONS_DATA[idx];
    const slug = d.id || toKebabCase(d.name);

    const gallery = DEST_GALLERIES[slug] || (d.image ? [d.image] : []);

    const destDoc = {
      name: d.name,
      slug,
      category: d.category === 'foreign' ? 'foreign' : 'india',
      stateOrCountry: d.stateCountry || d.location || '',
      tagline: d.tagline || `Experience the best of ${d.name} with YTC`,
      rating: d.rating || 4.8,
      startingPrice: d.startingPrice || 15000,
      bestSeason: d.bestSeason || 'Year-round destination',
      overview: d.tagline || `Discover handpicked stays, cultural tours, and curated experiences in ${d.name}.`,
      highlights: d.packages?.[0]?.highlights || ['City Sightseeing', 'Luxury Hotel Stay', 'Private Cab Transfers'],
      image: d.image || gallery[0] || 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
      gallery: gallery.slice(0, 5),
      isFamous: Boolean(d.isFamous),
      isActive: true,
      order: idx + 1,
    };

    const savedDest = await Destination.findOneAndUpdate(
      { slug },
      { $set: destDoc },
      { upsert: true, returnDocument: 'after', setDefaultsOnInsert: true }
    );

    destinationMap.set(slug, savedDest);
    destinationMap.set(d.name.toLowerCase(), savedDest);
    seededDestinationsCount++;

    // Seed Packages inside this Destination if present
    if (d.packages && Array.isArray(d.packages)) {
      for (let pIdx = 0; pIdx < d.packages.length; pIdx++) {
        const pkg = d.packages[pIdx];
        const pkgSlug = toKebabCase(`${d.name}-${pkg.title}`);
        const category = d.category === 'foreign' ? 'international' : 'domestic';
        const duration = pkg.duration || '5 Days / 4 Nights';
        const price = pkg.price || d.startingPrice || 19999;
        const discountedPrice = Math.round(price * 0.88); // Sensible promotional rate placeholder

        const pkgDoc = {
          title: pkg.title,
          slug: pkgSlug,
          category,
          destination: savedDest._id,
          destinationName: savedDest.name,
          duration,
          price,
          discountedPrice,
          rating: d.rating || 4.8,
          overview: `Comprehensive ${duration} holiday in ${savedDest.name} organized by YouGo Travel Company. Complete transfers, 4-star stays, and guided sightseeing included.`,
          highlights: pkg.highlights || ['Hotel Stay', 'Daily Breakfast', 'Private Cab', 'Sightseeing'],
          itinerary: generateItinerary(pkg.title, savedDest.name, duration),
          inclusions: DEFAULT_INCLUSIONS,
          exclusions: DEFAULT_EXCLUSIONS,
          bestTimeToVisit: savedDest.bestSeason || 'October to March',
          notes: 'Special discounts available for group bookings of 4 or more travelers.',
          coverImage: savedDest.gallery[pIdx % savedDest.gallery.length] || savedDest.image,
          gallery: savedDest.gallery,
          isFeatured: pIdx === 0 && Boolean(d.isFamous),
          isActive: true,
          order: pIdx + 1,
        };

        await Package.findOneAndUpdate(
          { slug: pkgSlug },
          { $set: pkgDoc },
          { upsert: true, returnDocument: 'after', setDefaultsOnInsert: true }
        );
        seededPackagesCount++;
      }
    }
  }

  // 2. Seed Signature Featured Packages from TravelPackages.jsx
  const SIGNATURE_PACKAGES = [
    {
      title: "Maldives Beach Escape & Water Villa",
      slug: "beach-escape-maldives",
      category: "international",
      destSlug: "maldives",
      duration: "5 Days / 4 Nights",
      price: 65000,
      discountedPrice: 58000,
      coverImage: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80",
      overview: "Soak in the sun in private overwater bungalows with all-inclusive meals, spa sessions, and guided sunset snorkeling in the Maldives.",
      highlights: [
        "Luxury Overwater Villa Stay",
        "All Gourmet Meals & Selected Drinks",
        "Snorkeling Equipment & Guided Reef Tour",
        "Airport Speedboat Transfers Included",
      ],
      isFeatured: true,
      order: 1,
    },
    {
      title: "Nepal Annapurna Mountain Adventure",
      slug: "mountain-adventure-nepal",
      category: "international",
      destSlug: "nepal",
      duration: "7 Days / 6 Nights",
      price: 38000,
      discountedPrice: 32000,
      coverImage: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
      overview: "Trek through the majestic Annapurna and Everest regions with certified Sherpa guides, cozy teahouse stays, and breathtaking views.",
      highlights: [
        "Certified Sherpa Trekking Guide",
        "Teahouse Lodging & All Meals",
        "National Park Entry Permits Included",
        "Kathmandu Boutique Hotel Stay",
      ],
      isFeatured: true,
      order: 2,
    },
    {
      title: "Dubai & Abu Dhabi City Break Extravaganza",
      slug: "city-break-dubai",
      category: "international",
      destSlug: "dubai",
      duration: "6 Days / 5 Nights",
      price: 45000,
      discountedPrice: 39500,
      coverImage: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80",
      overview: "Experience the glittering metropolis: ascend Burj Khalifa 124th floor, ride 4x4 dune buggies in the desert with BBQ, and cruise the marina at night.",
      highlights: [
        "Burj Khalifa 124th Floor Observation Deck",
        "Desert Safari with 4x4 Dune Bashing & BBQ",
        "Dubai Marina Luxury Dhow Cruise with Dinner",
        "Abu Dhabi City Tour & Grand Mosque Visit",
      ],
      isFeatured: true,
      order: 3,
    },
  ];

  for (const sp of SIGNATURE_PACKAGES) {
    const matchedDest = destinationMap.get(sp.destSlug);
    const pkgDoc = {
      title: sp.title,
      slug: sp.slug,
      category: sp.category,
      destination: matchedDest ? matchedDest._id : null,
      destinationName: matchedDest ? matchedDest.name : 'International',
      duration: sp.duration,
      price: sp.price,
      discountedPrice: sp.discountedPrice,
      rating: 4.9,
      overview: sp.overview,
      highlights: sp.highlights,
      itinerary: generateItinerary(sp.title, matchedDest ? matchedDest.name : 'Destination', sp.duration),
      inclusions: DEFAULT_INCLUSIONS,
      exclusions: DEFAULT_EXCLUSIONS,
      bestTimeToVisit: matchedDest ? matchedDest.bestSeason : 'October to April',
      notes: 'Custom flight add-ons and private luxury vehicle upgrades available on request.',
      coverImage: sp.coverImage,
      gallery: matchedDest ? matchedDest.gallery : [sp.coverImage],
      isFeatured: true,
      isActive: true,
      order: sp.order,
    };

    await Package.findOneAndUpdate(
      { slug: sp.slug },
      { $set: pkgDoc },
      { upsert: true, returnDocument: 'after', setDefaultsOnInsert: true }
    );
    seededPackagesCount++;
  }

  console.log(`🎉 Seeding Complete!`);
  console.log(`📍 Total Destinations Seeded/Updated: ${seededDestinationsCount}`);
  console.log(`📦 Total Tour Packages Seeded/Updated: ${seededPackagesCount}`);

  await mongoose.disconnect();
  console.log('🔌 Disconnected from MongoDB cleanly.');
}

seed().catch((err) => {
  console.error('❌ Seeding failed with error:', err);
  process.exit(1);
});
