require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const mongoose = require('mongoose');
const Cab = require('../models/Cab');
const CabType = require('../models/CabType');
const HotelDeal = require('../models/HotelDeal');

const SAMPLE_FLIGHT_DEALS = [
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
    order: 1,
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
    order: 2,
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
    order: 3,
  },
];

async function runMigration() {
  const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ytc_travel';

  console.log('========================================================');
  console.log('🔄 Running Cabs & Hotels/Flights Migration...');
  console.log(`Connecting to ${mongoUri}...`);

  try {
    await mongoose.connect(mongoUri);
    console.log('✅ Connected to MongoDB.\n');

    // 1. MIGRATING CABS & CAB TYPES
    console.log('--- Step 1: Cab Types & Cab Schema Migration ---');
    const cabs = await Cab.find({});
    console.log(`Found ${cabs.length} existing cab records.`);

    // Default cab types to ensure
    const defaultTypes = ['Sedan', 'SUV', 'Luxury', 'Tempo Traveller', 'Hatchback'];
    const existingTypesFromCabs = cabs.map((c) => c.type).filter(Boolean);
    const uniqueTypes = Array.from(new Set([...defaultTypes, ...existingTypesFromCabs]));

    const typeMap = {};
    let typeOrder = 1;
    for (const typeName of uniqueTypes) {
      const slug = typeName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      const cabTypeDoc = await CabType.findOneAndUpdate(
        { slug },
        {
          $setOnInsert: {
            name: typeName,
            slug,
            order: typeOrder++,
            isActive: true,
          },
        },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );
      typeMap[typeName.toLowerCase()] = cabTypeDoc._id;
      console.log(`  ✓ CabType verified/upserted: "${typeName}" (ID: ${cabTypeDoc._id})`);
    }

    let updatedCabs = 0;
    for (const cab of cabs) {
      let modified = false;
      const cabTypeName = (cab.type || 'Sedan').trim();
      const matchedTypeId = typeMap[cabTypeName.toLowerCase()];

      if (matchedTypeId && (!cab.cabTypeId || cab.cabTypeId.toString() !== matchedTypeId.toString())) {
        cab.cabTypeId = matchedTypeId;
        modified = true;
      }
      if (cab.nightHaltCharge === undefined || cab.nightHaltCharge === null) {
        cab.nightHaltCharge = 300;
        modified = true;
      }
      if (cab.minimumKmPerDay === undefined || cab.minimumKmPerDay === null) {
        cab.minimumKmPerDay = 250;
        modified = true;
      }
      if (cab.extraKmRate === undefined || cab.extraKmRate === null) {
        cab.extraKmRate = 14;
        modified = true;
      }
      if (!cab.tollParkingNote) {
        cab.tollParkingNote = 'State permits, toll taxes and parking charges are extra on actuals.';
        modified = true;
      }
      if (!Array.isArray(cab.gallery) || cab.gallery.length === 0) {
        if (cab.image) cab.gallery = [cab.image];
        modified = true;
      }

      if (modified) {
        await cab.save();
        updatedCabs++;
        console.log(`  ✓ Updated cab: "${cab.name}" with type reference & new rate fields.`);
      }
    }
    console.log(`Finished cabs migration: ${updatedCabs} cabs updated.\n`);

    // 2. MIGRATING HOTEL & FLIGHT DEALS
    console.log('--- Step 2: Hotel & Flight Deals Migration ---');
    const existingDeals = await HotelDeal.find({});
    console.log(`Found ${existingDeals.length} existing deals.`);

    let updatedHotels = 0;
    for (const deal of existingDeals) {
      let modified = false;
      if (!deal.dealType) {
        deal.dealType = 'hotel';
        modified = true;
      }
      if (deal.dealType === 'hotel' && (!deal.pricePerNight || deal.pricePerNight === 0)) {
        deal.pricePerNight = deal.startingPrice || 4999;
        modified = true;
      }
      if (deal.dealType === 'hotel' && (!deal.amenities || deal.amenities.length === 0)) {
        deal.amenities = ['Free Wi-Fi', 'Breakfast Included', 'Swimming Pool', 'Room Service'];
        modified = true;
      }
      if (deal.dealType === 'hotel' && (!Array.isArray(deal.gallery) || deal.gallery.length === 0)) {
        if (deal.image) deal.gallery = [deal.image];
        modified = true;
      }

      if (modified) {
        await deal.save();
        updatedHotels++;
        console.log(`  ✓ Updated hotel deal: "${deal.name}" (set dealType=hotel, amenities, pricePerNight).`);
      }
    }

    const flightCount = await HotelDeal.countDocuments({ dealType: 'flight' });
    if (flightCount === 0) {
      console.log('No flight deals found. Seeding initial flight deals...');
      for (const flight of SAMPLE_FLIGHT_DEALS) {
        await HotelDeal.findOneAndUpdate(
          { slug: flight.slug },
          { $set: flight },
          { upsert: true, new: true, setDefaultsOnInsert: true }
        );
        console.log(`  ✓ Added initial flight deal: "${flight.name}"`);
      }
    } else {
      console.log(`Verified: ${flightCount} flight deals already present in database.`);
    }

    console.log('\n========================================================');
    console.log('✨ MIGRATION COMPLETED SUCCESSFULLY! ✨');
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('❌ Migration failed:', err);
    process.exit(1);
  }
}

runMigration();

