require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const mongoose = require('mongoose');
const VideoReview = require('../models/VideoReview');

/**
 * ============================================================================
 * PLACEHOLDER VIDEO REVIEWS FOR DEMO
 * These items represent initial travel video testimonials for YTC travelers.
 * In accordance with requirements:
 * - isVerified is set to false for all seeded placeholders so no fake verified badge appears.
 * - Upserted by youtubeUrl to prevent duplicate entries on repeated runs.
 * ============================================================================
 */
const PLACEHOLDER_REVIEWS = [
  {
    customerName: 'Rahul Sharma',
    city: 'Gwalior',
    tripName: 'Goa Beach Holiday',
    youtubeUrl: 'https://www.youtube.com/shorts/RBJuFF0MF2M',
    rating: 5,
    quote: 'Breathtaking private cab transfers & North Goa beachfront stay planned by YTC!',
    coverImage: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80',
    isVerified: false, // PLACEHOLDER: Must be false by default
    order: 1,
    isActive: true,
  },
  {
    customerName: 'Priya Verma',
    city: 'Bhopal',
    tripName: 'Kerala Backwaters Trip',
    youtubeUrl: 'https://www.youtube.com/shorts/JWQeO5T8DPs',
    rating: 5,
    quote: 'The Alleppey houseboat experience & Munnar tea hills were completely hassle-free.',
    coverImage: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80',
    isVerified: false, // PLACEHOLDER: Must be false by default
    order: 2,
    isActive: true,
  },
  {
    customerName: 'Amit Patel',
    city: 'Ahmedabad',
    tripName: 'Kashmir Paradise Tour',
    youtubeUrl: 'https://www.youtube.com/shorts/LIVCWqAk_ls',
    rating: 5,
    quote: 'Dal Lake shikara ride and snowy Gulmarg gondola. 10/10 coordination by YTC team!',
    coverImage: 'https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=800&q=80',
    isVerified: false, // PLACEHOLDER: Must be false by default
    order: 3,
    isActive: true,
  },
  {
    customerName: 'Sneha Kulkarni',
    city: 'Pune',
    tripName: 'Manali Snow Vacation',
    youtubeUrl: 'https://www.youtube.com/shorts/SJd1DN9Jjuw',
    rating: 5,
    quote: 'Rohtang Pass snow activities and Solang valley adventures. Highly recommended!',
    coverImage: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80',
    isVerified: false, // PLACEHOLDER: Must be false by default
    order: 4,
    isActive: true,
  },
];

async function seedVideoReviews() {
  const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ytc_travel';

  try {
    console.log(`Connecting to MongoDB at ${mongoUri}...`);
    await mongoose.connect(mongoUri);
    console.log('✅ Connected to MongoDB successfully.');

    console.log(`\nUpserting ${PLACEHOLDER_REVIEWS.length} placeholder video reviews...`);

    let inserted = 0;
    let updated = 0;

    for (const review of PLACEHOLDER_REVIEWS) {
      const existing = await VideoReview.findOne({ youtubeUrl: review.youtubeUrl });
      if (existing) {
        // Update without overwriting admin's custom isVerified if already modified
        await VideoReview.updateOne(
          { _id: existing._id },
          {
            $set: {
              customerName: review.customerName,
              city: review.city,
              tripName: review.tripName,
              rating: review.rating,
              quote: review.quote,
              coverImage: review.coverImage,
              order: review.order,
              isActive: review.isActive,
            },
          }
        );
        updated++;
        console.log(`  ↻ Updated review for ${review.customerName} (${review.tripName})`);
      } else {
        await VideoReview.create(review);
        inserted++;
        console.log(`  + Inserted review for ${review.customerName} (${review.tripName})`);
      }
    }

    console.log(`\n🎉 Seed Complete: ${inserted} inserted, ${updated} updated.`);
    const total = await VideoReview.countDocuments();
    console.log(`Total video reviews in database: ${total}`);

    await mongoose.disconnect();
    console.log('MongoDB connection closed.');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding video reviews:', error);
    process.exit(1);
  }
}

seedVideoReviews();

