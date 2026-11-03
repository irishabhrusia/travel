require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const mongoose = require('mongoose');
const Cab = require('../models/Cab');
const CabType = require('../models/CabType');

const CAB_TYPES_DATA = [
  { name: 'Sedan', slug: 'sedan', order: 1, isActive: true },
  { name: 'SUV', slug: 'suv', order: 2, isActive: true },
  { name: 'Luxury', slug: 'luxury', order: 3, isActive: true },
  { name: 'Tempo Traveller', slug: 'tempo-traveller', order: 4, isActive: true },
  { name: 'Hatchback', slug: 'hatchback', order: 5, isActive: true },
];

const CABS_DATA = [
  {
    name: 'Sedan (Dzire / Etios / Aura)',
    slug: 'sedan-dzire-etios-aura',
    type: 'Sedan',
    seats: '4 Passengers',
    ratePerKm: 12,
    driverCharge: 400,
    airportPickupRate: 999,
    nightHaltCharge: 300,
    minimumKmPerDay: 250,
    extraKmRate: 14,
    tollParkingNote: 'State permits, toll taxes and parking charges extra on actuals.',
    luggageCapacity: '2 Large Bags + 2 Handbags',
    features: ['Chilled AC', 'Music System', 'Clean Interiors', 'Luggage Boot Space'],
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=800&q=80',
    ],
    isAvailable: true,
    isActive: true,
    order: 1,
  },
  {
    name: 'SUV (Innova Crysta / Ertiga)',
    slug: 'suv-innova-crysta-ertiga',
    type: 'SUV',
    seats: '6 - 7 Passengers',
    ratePerKm: 18,
    driverCharge: 500,
    airportPickupRate: 1599,
    nightHaltCharge: 400,
    minimumKmPerDay: 250,
    extraKmRate: 18,
    tollParkingNote: 'State permits, toll taxes and parking charges extra on actuals.',
    luggageCapacity: '4-5 Large Bags',
    features: ['Dual AC Blower', 'Reclining Captain Seats', 'Spacious Legroom', 'Roof Carrier Available'],
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=800&q=80',
    ],
    isAvailable: true,
    isActive: true,
    order: 2,
  },
  {
    name: 'Luxury Chauffeur (Mercedes / BMW)',
    slug: 'luxury-chauffeur-mercedes-bmw',
    type: 'Luxury',
    seats: '4 Passengers',
    ratePerKm: 45,
    driverCharge: 800,
    airportPickupRate: 3999,
    nightHaltCharge: 800,
    minimumKmPerDay: 200,
    extraKmRate: 45,
    tollParkingNote: 'State permits, toll taxes and parking charges extra on actuals.',
    luggageCapacity: '3 Medium Bags',
    features: ['Uniformed Chauffeur', 'Climate Control', 'Premium Leather Seats', 'Bottled Water & Wi-Fi'],
    image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80',
    ],
    isAvailable: true,
    isActive: true,
    order: 3,
  },
  {
    name: 'Tempo Traveller (12 - 26 Seater)',
    slug: 'tempo-traveller-12-26-seater',
    type: 'Tempo Traveller',
    seats: '12 to 26 Seats',
    ratePerKm: 25,
    driverCharge: 600,
    airportPickupRate: 2799,
    nightHaltCharge: 600,
    minimumKmPerDay: 250,
    extraKmRate: 25,
    tollParkingNote: 'State permits, toll taxes and parking charges extra on actuals.',
    luggageCapacity: '10-15 Large Bags',
    features: ['Pushback Luxury Seats', 'LED TV & Sound', 'Ample Luggage Boot', 'Charging Points on Every Seat'],
    image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=800&q=80',
    ],
    isAvailable: true,
    isActive: true,
    order: 4,
  },
];

async function seedCabs() {
  const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ytc_travel';

  try {
    console.log(`Connecting to MongoDB at ${mongoUri}...`);
    await mongoose.connect(mongoUri);
    console.log('✅ Connected to MongoDB successfully.');

    // 1. Seed Cab Types
    console.log(`\nUpserting ${CAB_TYPES_DATA.length} cab types...`);
    const typeIdMap = {};
    for (const ct of CAB_TYPES_DATA) {
      const doc = await CabType.findOneAndUpdate(
        { slug: ct.slug },
        { $set: ct },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );
      typeIdMap[ct.name.toLowerCase()] = doc._id;
      console.log(`  ✓ Seeded cab type: ${ct.name}`);
    }

    // 2. Seed Cabs
    console.log(`\nUpserting ${CABS_DATA.length} cabs into fleet...`);
    for (const cab of CABS_DATA) {
      const typeKey = cab.type.toLowerCase();
      const payload = {
        ...cab,
        cabTypeId: typeIdMap[typeKey] || null,
      };

      await Cab.findOneAndUpdate(
        { slug: cab.slug },
        { $set: payload },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );
      console.log(`  ✓ Seeded cab: ${cab.name}`);
    }

    console.log('\n🎉 Cab types & fleet seeding complete!');
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('❌ Error seeding cabs:', err);
    process.exit(1);
  }
}

seedCabs();
