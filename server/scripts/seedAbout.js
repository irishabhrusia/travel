require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const mongoose = require('mongoose');
const About = require('../models/About');

async function seedAbout() {
  const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ytc_travel';

  try {
    console.log(`Connecting to MongoDB at ${mongoUri}...`);
    await mongoose.connect(mongoUri);
    console.log('🌱 Connected to MongoDB for About Us seeding...');

    let existing = await About.findOne();
    if (!existing) {
      existing = await About.create({});
      console.log('✅ About Us content initialized successfully with default records.');
    } else {
      console.log('ℹ️ About Us configuration already exists. Kept intact.');
    }

    process.exit(0);
  } catch (err) {
    console.error('❌ Error seeding About Us:', err);
    process.exit(1);
  }
}

seedAbout();
