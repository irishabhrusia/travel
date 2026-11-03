const mongoose = require('mongoose');

const destinationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Destination name is required'],
      trim: true,
    },
    slug: {
      type: String,
      required: [true, 'Slug is required'],
      unique: true,
      trim: true,
      lowercase: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: {
        values: ['india', 'foreign'],
        message: '{VALUE} is not a valid category. Must be "india" or "foreign".',
      },
      index: true,
    },
    stateOrCountry: {
      type: String,
      trim: true,
      default: '',
    },
    tagline: {
      type: String,
      trim: true,
      default: '',
    },
    rating: {
      type: Number,
      default: 4.8,
      min: [0, 'Rating cannot be below 0'],
      max: [5, 'Rating cannot exceed 5'],
    },
    startingPrice: {
      type: Number,
      required: [true, 'Starting price in INR is required'],
      min: [0, 'Starting price must be positive'],
    },
    bestSeason: {
      type: String,
      trim: true,
      default: '',
    },
    overview: {
      type: String,
      trim: true,
      default: '',
    },
    highlights: {
      type: [String],
      default: [],
    },
    image: {
      type: String,
      trim: true,
      default: '',
    },
    gallery: {
      type: [String],
      default: [],
      validate: [
        function (val) {
          return val.length <= 5;
        },
        'Gallery can hold at most 5 images for the bento gallery',
      ],
    },
    isFamous: {
      type: Boolean,
      default: false,
      index: true,
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
    order: {
      type: Number,
      default: 0,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

// Compound indexes for fast query performance
destinationSchema.index({ isActive: 1, category: 1, order: 1 });
destinationSchema.index({ isActive: 1, isFamous: 1, order: 1 });

const Destination = mongoose.model('Destination', destinationSchema);

module.exports = Destination;

