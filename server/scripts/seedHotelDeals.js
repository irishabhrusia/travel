require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const mongoose = require('mongoose');
const HotelDeal = require('../models/HotelDeal');

const HOTEL_DEALS_DATA = [
  // Hotels
  {
    name: 'Taj Lake Palace & City Luxury Stay',
    slug: 'taj-lake-palace-city-luxury-stay',
    dealType: 'hotel',
    city: 'Udaipur',
    starRating: 5,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
    ],
    startingPrice: 12500,
    pricePerNight: 12500,
    amenities: ['Free Wi-Fi', 'Breakfast Included', 'Lake View', 'Heritage Walk', 'Airport Boat Transfer'],
    description: 'Iconic royal palace stay on Lake Pichola with complimentary breakfast, boat transfers, and heritage walk.',
    isActive: true,
    order: 1,
  },
  {
    name: 'Beachfront Villa & Pool Resort',
    slug: 'beachfront-villa-pool-resort',
    dealType: 'hotel',
    city: 'Goa (Candolim)',
    starRating: 4,
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
    ],
    startingPrice: 5999,
    pricePerNight: 5999,
    amenities: ['Direct Beach Access', 'Private Pool', 'Sunset Dining', 'Free Airport Shuttle'],
    description: 'Direct beach access with private pool, sunset terrace dining, and complimentary airport transfers.',
    isActive: true,
    order: 2,
  },
  {
    name: 'Munnar Misty Tea Garden Resort',
    slug: 'munnar-misty-tea-garden-resort',
    dealType: 'hotel',
    city: 'Kerala',
    starRating: 4,
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
    startingPrice: 4200,
    pricePerNight: 4200,
    amenities: ['Tea Garden View', 'Ayurvedic Spa', 'Campfire & Treks'],
    description: 'Wake up amidst rolling tea plantations with organic spice garden tours and Ayurvedic spa therapies.',
    isActive: true,
    order: 3,
  },
  {
    name: 'Snow Valley Himalayan Retreat',
    slug: 'snow-valley-himalayan-retreat',
    dealType: 'hotel',
    city: 'Manali',
    starRating: 4,
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
    startingPrice: 3800,
    pricePerNight: 3800,
    amenities: ['Heated Wooden Chalets', 'Valley View', 'Apple Orchard Walk'],
    description: 'Panoramic mountain valley views, wooden heated chalets, campfire bonfires, and apple orchard treks.',
    isActive: true,
    order: 4,
  },

  // Flights
  {
    name: 'Delhi to Goa Non-Stop Special (IndiGo)',
    slug: 'delhi-to-goa-indigo-special',
    dealType: 'flight',
    fromCity: 'New Delhi (DEL)',
    toCity: 'Goa (GOI)',
    airline: 'IndiGo',
    tripType: 'one-way',
    startingPrice: 3499,
    description: 'Daily non-stop morning flight with complimentary snack box and fast-track baggage retrieval.',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80',
    isActive: true,
    order: 5,
  },
  {
    name: 'Mumbai to Srinagar Valley Express (Air India)',
    slug: 'mumbai-to-srinagar-air-india',
    dealType: 'flight',
    fromCity: 'Mumbai (BOM)',
    toCity: 'Srinagar (SXR)',
    airline: 'Air India',
    tripType: 'round-trip',
    startingPrice: 8999,
    description: 'Includes 25kg checked luggage, complimentary hot meal, and free rescheduling up to 72 hours before flight.',
    image: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=800&q=80',
    isActive: true,
    order: 6,
  },
  {
    name: 'Bangalore to Kochi Coastal Flight (SpiceJet)',
    slug: 'bangalore-to-kochi-spicejet',
    dealType: 'flight',
    fromCity: 'Bangalore (BLR)',
    toCity: 'Kochi (COK)',
    airline: 'SpiceJet',
    tripType: 'one-way',
    startingPrice: 2299,
    description: 'Convenient flight timings with express gate check-in and priority seat assignment.',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80',
    isActive: true,
    order: 7,
  },
];

async function seedHotelDeals() {
  const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ytc_travel';

  try {
    console.log(`Connecting to MongoDB at ${mongoUri}...`);
    await mongoose.connect(mongoUri);
    console.log('✅ Connected to MongoDB successfully.');

    console.log(`\nUpserting ${HOTEL_DEALS_DATA.length} hotel & flight deals...`);

    for (const deal of HOTEL_DEALS_DATA) {
      await HotelDeal.findOneAndUpdate(
        { slug: deal.slug },
        { $set: deal },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );
      console.log(`  ✓ Seeded deal [${deal.dealType.toUpperCase()}]: ${deal.name}`);
    }

    console.log('\n🎉 Hotel and Flight deals seeding complete!');
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('❌ Error seeding hotel deals:', err);
    process.exit(1);
  }
}

seedHotelDeals();
