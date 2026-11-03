const mongoose = require('mongoose');

const settingSchema = new mongoose.Schema(
  {
    whatsappNumber: {
      type: String,
      trim: true,
      default: '+91 9876543210',
    },
    phone: {
      type: String,
      trim: true,
      default: '+91 9876543210',
    },
    email: {
      type: String,
      trim: true,
      default: 'contact@yougotravel.com',
    },
    address: {
      type: String,
      trim: true,
      default: '123 Travel Lane, Gwalior, Madhya Pradesh 474001, India',
    },
    mapLink: {
      type: String,
      trim: true,
      default: 'https://maps.google.com/?q=Gwalior+Madhya+Pradesh',
    },
    socialLinks: {
      instagram: {
        type: String,
        trim: true,
        default: 'https://instagram.com/yougotravel',
      },
      facebook: {
        type: String,
        trim: true,
        default: 'https://facebook.com/yougotravel',
      },
      youtube: {
        type: String,
        trim: true,
        default: 'https://youtube.com/@yougotravel',
      },
      linkedin: {
        type: String,
        trim: true,
        default: 'https://linkedin.com/company/yougotravel',
      },
    },
    announcement: {
      text: {
        type: String,
        trim: true,
        default: 'Flat ₹2,000 OFF on all Kashmir & Kerala family tour packages this month! Use code: YTCFAMILY',
      },
      link: {
        type: String,
        trim: true,
        default: '/tours/domestic',
      },
      isActive: {
        type: Boolean,
        default: true,
      },
    },
    footerTagline: {
      type: String,
      trim: true,
      default: 'We Create Memories & Build Careers',
    },
  },
  {
    timestamps: true,
  }
);

// Virtual for id
settingSchema.virtual('id').get(function () {
  return this._id.toHexString();
});

settingSchema.set('toJSON', {
  virtuals: true,
  transform: (doc, ret) => {
    ret.id = ret._id.toString();
    return ret;
  },
});

settingSchema.statics.getSingleton = async function () {
  let doc = await this.findOne({});
  if (!doc) {
    doc = await this.create({});
  }
  return doc;
};

const Setting = mongoose.model('Setting', settingSchema);

module.exports = Setting;

