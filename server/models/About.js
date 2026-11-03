const mongoose = require('mongoose');

const defaultStats = [
  { label: 'Happy Travelers', value: '25,000+' },
  { label: 'Destinations Covered', value: '150+' },
  { label: 'Years of Experience', value: '12+' },
  { label: 'Customer Rating', value: '4.9 / 5' },
];

const defaultStoryImages = [
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80',
];

const defaultValues = [
  {
    icon: 'Globe',
    title: 'Handcrafted Itineraries',
    desc: 'Every journey is customized by our travel specialists to match your budget and preferences.',
  },
  {
    icon: 'ShieldCheck',
    title: '100% Safe & Verified',
    desc: 'Verified hotels, certified drivers, and round-the-clock ground support wherever you go.',
  },
  {
    icon: 'Award',
    title: 'Best Price Guarantee',
    desc: 'Direct partnerships with airlines and luxury hotels ensure you always get unmatched value.',
  },
  {
    icon: 'Heart',
    title: '24/7 Concierge Support',
    desc: 'From initial booking to your flight back home, our dedicated support team is just a call away.',
  },
];

const aboutSchema = new mongoose.Schema(
  {
    // 1. Header Banner Section
    headerTagline: {
      type: String,
      default: 'WHO WE ARE',
      trim: true,
    },
    headerTitle: {
      type: String,
      default: 'ABOUT YTC TRAVEL',
      trim: true,
    },
    headerDescription: {
      type: String,
      default:
        'We are passionate explorers, destination experts, and storytellers dedicated to creating life-enriching travel experiences across India and around the globe.',
      trim: true,
    },
    bannerImage: {
      type: String,
      default:
        'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=2400&q=80',
      trim: true,
    },

    // 2. Stats Bar
    stats: {
      type: [
        {
          label: { type: String, trim: true },
          value: { type: String, trim: true },
        },
      ],
      default: defaultStats,
    },

    // 3. Our Story / Mission Section
    storyBadge: {
      type: String,
      default: 'OUR MISSION & VISION',
      trim: true,
    },
    storyHeading: {
      type: String,
      default: 'MAKING EXTRAORDINARY TRAVEL SIMPLE, RELIABLE & ACCESSIBLE',
      trim: true,
    },
    storyParagraph1: {
      type: String,
      default:
        'Founded with a love for discovery, YTC (YouGo Travel Company) has grown into a full-service travel partner offering domestic & international tours, hotel & flight bookings, and reliable cab services with the promise: We Create Memories & Build Careers.',
      trim: true,
    },
    storyParagraph2: {
      type: String,
      default:
        "Whether you're planning a relaxing family vacation in Kerala, a romantic getaway to the Maldives, an adventurous trek in the Himalayas, or a corporate tour in Dubai, we handle every detail with precision and care.",
      trim: true,
    },
    storyImages: {
      type: [String],
      default: defaultStoryImages,
    },

    // 4. Core Values
    valuesBadge: {
      type: String,
      default: 'WHY TRAVEL WITH US',
      trim: true,
    },
    valuesHeading: {
      type: String,
      default: 'COMMITTED TO EXCELLENCE',
      trim: true,
    },
    valuesDescription: {
      type: String,
      default: 'We go the extra mile so you can enjoy worry-free vacations anywhere in the world.',
      trim: true,
    },
    values: {
      type: [
        {
          icon: { type: String, default: 'Globe', trim: true },
          title: { type: String, trim: true },
          desc: { type: String, trim: true },
        },
      ],
      default: defaultValues,
    },

    // 5. Call To Action (Bottom CTA Banner)
    ctaBadge: {
      type: String,
      default: 'START YOUR JOURNEY',
      trim: true,
    },
    ctaTitle: {
      type: String,
      default: 'READY TO PLAN YOUR DREAM VACATION?',
      trim: true,
    },
    ctaDescription: {
      type: String,
      default:
        'Connect with our destination specialists today and let us craft an unforgettable itinerary tailored to your dreams and budget.',
      trim: true,
    },
    ctaPrimaryText: {
      type: String,
      default: 'Plan Your Trip',
      trim: true,
    },
    ctaPrimaryLink: {
      type: String,
      default: '/contact',
      trim: true,
    },
    ctaWhatsAppText: {
      type: String,
      default: 'Chat on WhatsApp',
      trim: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

aboutSchema.statics.getSingleton = async function () {
  let doc = await this.findOne();
  if (!doc) {
    doc = await this.create({});
  }
  return doc;
};

module.exports = mongoose.model('About', aboutSchema);

