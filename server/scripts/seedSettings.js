require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const mongoose = require('mongoose');
const Setting = require('../models/Setting');

async function seedSettings() {
  const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ytc_travel';

  try {
    console.log(`Connecting to MongoDB at ${mongoUri}...`);
    await mongoose.connect(mongoUri);
    console.log('✅ Connected to MongoDB successfully.');

    const existing = await Setting.findOne({});
    if (existing) {
      console.log('ℹ️ Site Settings document already exists. Skipping seed to prevent overwriting custom admin settings.');
    } else {
      const defaultSettings = {
        whatsappNumber: '+91 9876543210',
        phone: '+91 9876543210',
        email: 'contact@yougotravel.com',
        address: '123 Travel Lane, Gwalior, Madhya Pradesh 474001, India',
        mapLink: 'https://maps.google.com/?q=Gwalior+Madhya+Pradesh',
        socialLinks: {
          instagram: 'https://instagram.com/yougotravel',
          facebook: 'https://facebook.com/yougotravel',
          youtube: 'https://youtube.com/@yougotravel',
          linkedin: 'https://linkedin.com/company/yougotravel',
        },
        announcement: {
          text: 'Flat ₹2,000 OFF on all Kashmir & Kerala family tour packages this month! Use code: YTCFAMILY',
          link: '/tours/domestic',
          isActive: true,
        },
        footerTagline: 'We Create Memories & Build Careers',
      };

      await Setting.create(defaultSettings);
      console.log('🎉 Default Site Settings document created successfully.');
    }

    await mongoose.disconnect();
    console.log('MongoDB connection closed.');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding site settings:', error);
    process.exit(1);
  }
}

seedSettings();

