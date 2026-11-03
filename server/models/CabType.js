const mongoose = require('mongoose');

const cabTypeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Cab type name is required'],
      unique: true,
      trim: true,
      maxlength: [60, 'Cab type name cannot exceed 60 characters'],
    },
    slug: {
      type: String,
      unique: true,
      trim: true,
      lowercase: true,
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

cabTypeSchema.index({ isActive: 1, order: 1 });

cabTypeSchema.pre('save', function (next) {
  if (this.isModified('name') || !this.slug) {
    this.slug = (this.name || 'cab-type')
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
  if (typeof next === 'function') next();
});

module.exports = mongoose.model('CabType', cabTypeSchema);
