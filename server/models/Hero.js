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

