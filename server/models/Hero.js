const mongoose = require('mongoose');

const heroSchema = new mongoose.Schema(
  {
    heading: {
      type: String,
      default: 'EXPLORE THE WORLD, YOUR WAY',
      trim: true,
    },
    subheading: {
      type: String,
      default:
        'Custom domestic & international tours, verified hotels, luxury cabs, and 24/7 dedicated travel support crafted for unforgettable memories.',
      trim: true,
    },
    backgroundImage: {
      type: String,
      default: '/hero-beach.jpg?v=3',
      trim: true,
    },
    ctaPrimaryText: {
      type: String,
      default: 'Plan Your Trip',
      trim: true,
    },
    ctaPrimaryLink: {
      type: String,
      default: '#destinations',
      trim: true,
    },
    ctaSecondaryText: {
      type: String,
      default: 'Chat on WhatsApp',
      trim: true,
    },
    ctaSecondaryLink: {
      type: String,
      default: 'whatsapp',
      trim: true,
    },
    videoUrl: {
      type: String,
      default: 'https://www.youtube.com/watch?v=ScMzIvxBSi4',
      trim: true,
    },
    videoButtonText: {
      type: String,
      default: 'Watch Video',
      trim: true,
    },
    card1Image: {
      type: String,
      default: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80',
      trim: true,
    },
    card1Title: {
      type: String,
      default: 'Bali, Indonesia',
      trim: true,
    },
    card2Image: {
      type: String,
      default: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=600&q=80',
      trim: true,
    },
    card2Title: {
      type: String,
      default: 'Switzerland',
      trim: true,
    },
    card3Image: {
      type: String,
      default: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=600&q=80',
      trim: true,
    },
    card3Title: {
      type: String,
      default: 'Santorini, Greece',
      trim: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

heroSchema.statics.getSingleton = async function () {
  let hero = await this.findOne();
  if (!hero) {
    hero = await this.create({});
  }
  return hero;
};

module.exports = mongoose.model('Hero', heroSchema);

