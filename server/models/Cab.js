const mongoose = require('mongoose');

const cabSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Vehicle name is required'],
      trim: true,
      maxlength: [120, 'Vehicle name cannot exceed 120 characters'],
    },
    slug: {
      type: String,
      trim: true,
      lowercase: true,
    },
    type: {
      type: String,
      default: 'Sedan',
      trim: true,
      index: true,
    },
    cabTypeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'CabType',
      required: false,
    },
    seats: {
      type: String,
      default: '4 Passengers',
      trim: true,
    },
    ratePerKm: {
      type: Number,
      required: [true, 'Rate per km is required'],
      min: [0, 'Rate per km cannot be negative'],
    },
    driverCharge: {
      type: Number,
      default: 400,
      min: [0, 'Driver charge cannot be negative'],
    },
    airportPickupRate: {
      type: Number,
      default: 999,
      min: [0, 'Airport pickup rate cannot be negative'],
    },
    nightHaltCharge: {
      type: Number,
      default: 0,
      min: [0, 'Night halt charge cannot be negative'],
    },
    minimumKmPerDay: {
      type: Number,
      default: 250,
      min: [0, 'Minimum km per day cannot be negative'],
    },
    extraKmRate: {
      type: Number,
      default: 0,
      min: [0, 'Extra km rate cannot be negative'],
    },
    luggageCapacity: {
      type: String,
      default: '2 Large Bags',
      trim: true,
    },
    tollParkingNote: {
      type: String,
      default: 'State permits, toll taxes and parking charges are extra on actuals.',
      trim: true,
    },
    features: {
      type: [String],
      default: ['Chilled AC', 'Clean Interiors'],
    },
    image: {
      type: String,
      required: [true, 'Vehicle image URL is required'],
      trim: true,
    },
    gallery: {
      type: [String],
      default: [],
      validate: [
        function (val) {
          return val.length <= 6;
        },
        'Maximum 6 gallery images allowed',
      ],
    },
    isAvailable: {
      type: Boolean,
      default: true,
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
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Indexes for fast lookup & sorting
cabSchema.index({ isActive: 1, order: 1 });
cabSchema.index({ isActive: 1, type: 1, order: 1 });
cabSchema.index({ slug: 1 });

// Slug generator before saving
cabSchema.pre('save', function (next) {
  if (this.isModified('name') || !this.slug) {
    this.slug = (this.name || 'cab')
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
  if (typeof next === 'function') next();
});

module.exports = mongoose.model('Cab', cabSchema);
