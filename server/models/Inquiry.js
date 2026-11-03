const mongoose = require('mongoose');

const inquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: '',
    },
    source: {
      type: String,
      enum: ['home-plan-trip', 'tour-popup', 'contact', 'cab', 'hotels-flights'],
      default: 'contact',
    },
    destination: {
      type: String,
      trim: true,
      default: '',
    },
    packageTitle: {
      type: String,
      trim: true,
      default: '',
    },
    travelDate: {
      type: String,
      trim: true,
      default: '',
    },
    adults: {
      type: String,
      default: '2',
    },
    kids: {
      type: String,
      default: '0',
    },
    budget: {
      type: String,
      trim: true,
      default: '',
    },
    message: {
      type: String,
      trim: true,
      default: '',
    },
    status: {
      type: String,
      enum: ['new', 'contacted', 'booked', 'cancelled'],
      default: 'new',
    },
    notes: {
      type: String,
      trim: true,
      default: '',
    },
    followUpDate: {
      type: String,
      default: '',
    },
    isRead: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true, // provides createdAt & updatedAt
  }
);

// Indexes for fast searching and sorting
inquirySchema.index({ createdAt: -1 });
inquirySchema.index({ status: 1, createdAt: -1 });
inquirySchema.index({ phone: 1 });
inquirySchema.index({ name: 'text', phone: 'text', email: 'text', destination: 'text' });

const Inquiry = mongoose.model('Inquiry', inquirySchema);

module.exports = Inquiry;

