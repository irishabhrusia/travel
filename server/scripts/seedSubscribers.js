require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const mongoose = require('mongoose');
const Subscriber = require('../models/Subscriber');

const SUBSCRIBERS_DATA = [
  {
    email: 'traveler.rohit@gmail.com',
    status: 'active',
    source: 'footer',
    subscribedAt: new Date(Date.now() - 86400000 * 2),
  },
  {
    email: 'ananya.sharma92@outlook.com',
    status: 'active',
    source: 'footer',
    subscribedAt: new Date(Date.now() - 86400000 * 4),
  },
  {
    email: 'vikram.mehta@yahoo.com',
    status: 'active',
    source: 'footer',
    subscribedAt: new Date(Date.now() - 86400000 * 7),
  },
];

async function seedSubscribers() {
  const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ytc_travel';

  try {
    console.log(`Connecting to MongoDB at ${mongoUri}...`);
    await mongoose.connect(mongoUri);
    console.log('✅ Connected to MongoDB successfully.');

    console.log(`\nUpserting ${SUBSCRIBERS_DATA.length} initial newsletter subscribers...`);

    for (const sub of SUBSCRIBERS_DATA) {
      await Subscriber.findOneAndUpdate(
        { email: sub.email },
        { $set: sub },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );
      console.log(`  ✓ Seeded subscriber: ${sub.email}`);
    }

    console.log('\n🎉 Newsletter subscribers seeding complete!');
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('❌ Error seeding subscribers:', err);
    process.exit(1);
  }
}

seedSubscribers();

