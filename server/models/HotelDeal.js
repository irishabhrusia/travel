const mongoose = require('mongoose');

const hotelDealSchema = new mongoose.Schema(
  {
    dealType: {
      type: String,
      enum: {
        values: ['hotel', 'flight'],
        message: '{VALUE} is not a valid deal type (hotel | flight)',
      },
      default: 'hotel',
      index: true,
    },
    name: {
      type: String,
      required: [true, 'Deal title is required'],
      trim: true,
      maxlength: [150, 'Name cannot exceed 150 characters'],
    },
    slug: {
      type: String,
      trim: true,
      lowercase: true,
    },
    // Hotel-specific fields
    city: {
      type: String,
      trim: true,
      default: '',
    },
    starRating: {
      type: Number,
      default: 4,
      min: [1, 'Rating must be at least 1 star'],
      max: [5, 'Rating cannot exceed 5 stars'],
    },
    pricePerNight: {
      type: Number,
      default: 0,
      min: [0, 'Price per night cannot be negative'],
    },
    amenities: {
      type: [String],
      default: ['Free Wi-Fi', 'Breakfast Included'],
    },
    locationLink: {
      type: String,
      trim: true,
      default: '',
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
    // Flight-specific fields
    fromCity: {
      type: String,
      trim: true,
      default: '',
    },
    toCity: {
      type: String,
      trim: true,
      default: '',
    },
    airline: {
      type: String,
      trim: true,
      default: 'IndiGo',
    },
    tripType: {
      type: String,
      enum: ['one-way', 'round-trip'],
      default: 'one-way',
    },
    // Pricing & Common
    startingPrice: {
      type: Number,
      required: [true, 'Starting price in INR is required'],
      min: [0, 'Starting price cannot be negative'],
    },
    image: {
      type: String,
      trim: true,
      default: '',
    },
    description: {
      type: String,
      trim: true,
      default: '',
    },
    validTill: {
      type: Date,
      default: null,
    },
    order: {
      type: Number,
      default: 0,
      index: true,
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

hotelDealSchema.index({ isActive: 1, order: 1 });
hotelDealSchema.index({ isActive: 1, dealType: 1, order: 1 });
hotelDealSchema.index({ slug: 1 });

hotelDealSchema.pre('validate', function () {
  // Auto-generate name for flight deals before validation if empty
  if (this.dealType === 'flight' && (!this.name || this.name.trim() === '')) {
    this.name = `${this.fromCity || 'Flight'} to ${this.toCity || 'Destination'} (${this.airline || 'Special Fare'})`;
  }
});

hotelDealSchema.pre('save', function (next) {
  // Sync pricePerNight with startingPrice for hotel deals
  if (this.dealType === 'hotel' && !this.pricePerNight && this.startingPrice) {
    this.pricePerNight = this.startingPrice;
  } else if (this.dealType === 'hotel' && this.pricePerNight && !this.startingPrice) {
    this.startingPrice = this.pricePerNight;
  }

  // Auto-generate name for flight if not set
  if (this.dealType === 'flight' && (!this.name || this.name.trim() === '')) {
    this.name = `${this.fromCity} to ${this.toCity} (${this.airline || 'Special Fare'})`;
  }

  if (this.isModified('name') || !this.slug) {
    this.slug = (this.name || 'deal')
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
  if (typeof next === 'function') next();
});

module.exports = mongoose.model('HotelDeal', hotelDealSchema);
