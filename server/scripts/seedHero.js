require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const mongoose = require('mongoose');
const Hero = require('../models/Hero');

const DEFAULT_HERO = {
  heading: 'EXPLORE THE WORLD, YOUR WAY',
  subheading:
    'Custom domestic & international tours, verified hotels, luxury cabs, and 24/7 dedicated travel support crafted for unforgettable memories.',
  backgroundImage: '/hero-beach.jpg?v=3',
  ctaPrimaryText: 'Plan Your Trip',
  ctaPrimaryLink: '#destinations',
  ctaSecondaryText: 'Chat on WhatsApp',
  ctaSecondaryLink: 'whatsapp',
  isActive: true,
};

async function seedHero() {
  const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ytc_travel';

  try {
    console.log(`Connecting to MongoDB at ${mongoUri}...`);
    await mongoose.connect(mongoUri);
    console.log('✅ Connected to MongoDB successfully.');

    let hero = await Hero.findOne();
    if (hero) {
      Object.assign(hero, DEFAULT_HERO);
      await hero.save();
      console.log('  ↻ Existing hero configuration updated with defaults.');
    } else {
      hero = await Hero.create(DEFAULT_HERO);
      console.log('  ✓ Created new default hero configuration document.');
    }

    console.log('\n🎉 Hero section seeding complete!');
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('❌ Error seeding hero:', err);
    process.exit(1);
  }
}

seedHero();

