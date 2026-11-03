const mongoose = require('mongoose');

const videoReviewSchema = new mongoose.Schema(
  {
    customerName: {
      type: String,
      required: [true, 'Customer name is required'],
      trim: true,
    },
    city: {
      type: String,
      trim: true,
      default: '',
    },
    tripName: {
      type: String,
      trim: true,
      default: '',
    },
    youtubeUrl: {
      type: String,
      required: [true, 'Video URL is required'],
      trim: true,
    },
    rating: {
      type: Number,
      min: [1, 'Rating must be at least 1'],
      max: [5, 'Rating cannot exceed 5'],
      default: 5,
    },
    quote: {
      type: String,
      trim: true,
      default: '',
    },
    coverImage: {
      type: String,
      trim: true,
      default: '',
    },
    isVerified: {
      type: Boolean,
      default: false,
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
  }
);

// Compound index for public active reviews
videoReviewSchema.index({ isActive: 1, order: 1 });

// Virtual for id
videoReviewSchema.virtual('id').get(function () {
  return this._id.toHexString();
});

videoReviewSchema.set('toJSON', {
  virtuals: true,
  transform: (doc, ret) => {
    ret.id = ret._id.toString();
    return ret;
  },
});

const VideoReview = mongoose.model('VideoReview', videoReviewSchema);

module.exports = VideoReview;

