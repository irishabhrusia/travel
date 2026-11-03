const mongoose = require('mongoose');

const itineraryDaySchema = new mongoose.Schema(
  {
    day: {
      type: Number,
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { _id: false }
);

const packageSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Tour package title is required'],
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
        values: ['domestic', 'international'],
        message: '{VALUE} is not a valid category. Must be "domestic" or "international".',
      },
      index: true,
    },
    destination: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Destination',
      required: false,
      index: true,
    },
    destinationName: {
      type: String,
      trim: true,
      default: '',
    },
    duration: {
      type: String,
      required: [true, 'Duration is required (e.g. 5 Days / 4 Nights)'],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, 'Price in INR is required'],
      min: [0, 'Price must be a positive number'],
    },
    discountedPrice: {
      type: Number,
      default: null,
      validate: {
        validator: function (val) {
          if (val === null || val === undefined) return true;
          return val < this.price;
        },
        message: 'Discounted price ({VALUE}) must be strictly less than normal price ({PRICE})',
      },
    },
    rating: {
      type: Number,
      default: 4.8,
      min: [0, 'Rating cannot be below 0'],
      max: [5, 'Rating cannot exceed 5'],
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
    itinerary: {
      type: [itineraryDaySchema],
      default: [],
    },
    inclusions: {
      type: [String],
      default: [],
    },
    exclusions: {
      type: [String],
      default: [],
    },
    bestTimeToVisit: {
      type: String,
      trim: true,
      default: '',
    },
    notes: {
      type: String,
      trim: true,
      default: '',
    },
    coverImage: {
      type: String,
      required: [true, 'Cover image is required'],
      trim: true,
    },
    gallery: {
      type: [String],
      default: [],
    },
    isFeatured: {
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

// Compound indexes for high-speed queries
packageSchema.index({ isActive: 1, category: 1, order: 1 });
packageSchema.index({ isActive: 1, isFeatured: 1, order: 1 });
packageSchema.index({ isActive: 1, destination: 1, order: 1 });

const Package = mongoose.model('Package', packageSchema);

module.exports = Package;

