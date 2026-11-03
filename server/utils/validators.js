const { z } = require('zod');

// Destination validation schemas
const destinationCreateSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters'),
  slug: z.string().trim().optional(),
  category: z.enum(['india', 'foreign'], {
    errorMap: () => ({ message: 'Category must be "india" or "foreign"' }),
  }),
  stateOrCountry: z.string().trim().optional().default(''),
  tagline: z.string().trim().optional().default(''),
  rating: z.coerce.number().min(0).max(5).optional().default(4.8),
  startingPrice: z.coerce.number().positive('Starting price must be a positive number in INR'),
  bestSeason: z.string().trim().optional().default(''),
  overview: z.string().trim().optional().default(''),
  highlights: z.array(z.string().trim()).optional().default([]),
  image: z.string().trim().optional().default(''),
  gallery: z.array(z.string().trim()).max(5, 'Gallery cannot exceed 5 images').optional().default([]),
  isFamous: z.boolean().optional().default(false),
  isActive: z.boolean().optional().default(true),
  order: z.coerce.number().optional().default(0),
});

const destinationUpdateSchema = destinationCreateSchema.partial();

// Package validation schemas
const itineraryItemSchema = z.object({
  day: z.coerce.number().int().positive(),
  title: z.string().trim().min(1, 'Itinerary day title is required'),
  description: z.string().trim().min(1, 'Itinerary day description is required'),
});

const packageCreateSchema = z
  .object({
    title: z.string().trim().min(2, 'Title must be at least 2 characters'),
    slug: z.string().trim().optional(),
    category: z.enum(['domestic', 'international'], {
      errorMap: () => ({ message: 'Category must be "domestic" or "international"' }),
    }),
    destination: z.string().trim().optional().nullable(),
    destinationName: z.string().trim().optional().default(''),
    duration: z.string().trim().min(2, 'Duration is required (e.g. 5 Days / 4 Nights)'),
    price: z.coerce.number().positive('Price must be a positive number in INR'),
    discountedPrice: z.coerce
      .number()
      .positive('Discounted price must be positive')
      .optional()
      .nullable(),
    rating: z.coerce.number().min(0).max(5).optional().default(4.8),
    overview: z.string().trim().optional().default(''),
    highlights: z.array(z.string().trim()).optional().default([]),
    itinerary: z.array(itineraryItemSchema).optional().default([]),
    inclusions: z.array(z.string().trim()).optional().default([]),
    exclusions: z.array(z.string().trim()).optional().default([]),
    bestTimeToVisit: z.string().trim().optional().default(''),
    notes: z.string().trim().optional().default(''),
    coverImage: z.string().trim().min(1, 'At least 1 cover image is required for packages'),
    gallery: z.array(z.string().trim()).optional().default([]),
    isFeatured: z.boolean().optional().default(false),
    isActive: z.boolean().optional().default(true),
    order: z.coerce.number().optional().default(0),
  })
  .refine(
    (data) => {
      if (data.discountedPrice != null && data.price != null) {
        return data.discountedPrice < data.price;
      }
      return true;
    },
    {
      message: 'Discounted price must be strictly less than normal price',
      path: ['discountedPrice'],
    }
  );

const packageUpdateSchema = z
  .object({
    title: z.string().trim().min(2).optional(),
    slug: z.string().trim().optional(),
    category: z.enum(['domestic', 'international']).optional(),
    destination: z.string().trim().optional().nullable(),
    destinationName: z.string().trim().optional(),
    duration: z.string().trim().min(2).optional(),
    price: z.coerce.number().positive().optional(),
    discountedPrice: z.coerce.number().positive().optional().nullable(),
    rating: z.coerce.number().min(0).max(5).optional(),
    overview: z.string().trim().optional(),
    highlights: z.array(z.string().trim()).optional(),
    itinerary: z.array(itineraryItemSchema).optional(),
    inclusions: z.array(z.string().trim()).optional(),
    exclusions: z.array(z.string().trim()).optional(),
    bestTimeToVisit: z.string().trim().optional(),
    notes: z.string().trim().optional(),
    coverImage: z.string().trim().optional(),
    gallery: z.array(z.string().trim()).optional(),
    isFeatured: z.boolean().optional(),
    isActive: z.boolean().optional(),
    order: z.coerce.number().optional(),
  })
  .refine(
    (data) => {
      if (data.discountedPrice != null && data.price != null) {
        return data.discountedPrice < data.price;
      }
      return true;
    },
    {
      message: 'Discounted price must be strictly less than normal price',
      path: ['discountedPrice'],
    }
  );

// Reorder schema: array of { id, order }
const reorderSchema = z.object({
  items: z.array(
    z.object({
      id: z.string().min(1, 'Item ID is required'),
      order: z.coerce.number(),
    })
  ).min(1, 'At least 1 item is required for reordering'),
});

// Video URL validator helper (supports YouTube, Instagram Reels/Posts/TV, Direct Video, and Vimeo)
const isValidVideoUrl = (val) => {
  if (!val || typeof val !== 'string') return false;
  const trimmed = val.trim();
  // YouTube
  const isYouTube =
    /(?:youtube\.com\/(?:watch\?.*v=|shorts\/|embed\/)|youtu\.be\/|youtube-nocookie\.com\/embed\/)[a-zA-Z0-9_-]{11}/i.test(trimmed) ||
    /^[a-zA-Z0-9_-]{11}$/.test(trimmed);
  // Instagram Reels, Posts, TV
  const isInstagram = /(?:instagram\.com|instagr\.am)\/(?:reel|reels|p|tv)\/([a-zA-Z0-9_-]+)/i.test(trimmed);
  // Direct video file or Cloudinary
  const isDirect = /\.(mp4|webm|mov)(\?.*)?$/i.test(trimmed) || trimmed.includes('res.cloudinary.com');
  // Vimeo
  const isVimeo = /(?:vimeo\.com\/)(\d+)/i.test(trimmed);

  return isYouTube || isInstagram || isDirect || isVimeo;
};

// Video Review validation schemas
const videoReviewCreateSchema = z.object({
  customerName: z.string().trim().min(1, 'Customer name is required'),
  city: z.string().trim().optional().default(''),
  tripName: z.string().trim().optional().default(''),
  youtubeUrl: z
    .string()
    .trim()
    .min(1, 'Video URL is required')
    .refine(isValidVideoUrl, {
      message: 'Must be a valid YouTube video/shorts or Instagram reel/post URL',
    }),
  rating: z.coerce.number().min(1).max(5).optional().default(5),
  quote: z.string().trim().optional().default(''),
  coverImage: z.string().trim().optional().default(''),
  isVerified: z.boolean().optional().default(false),
  isActive: z.boolean().optional().default(true),
  order: z.coerce.number().optional().default(0),
});

const videoReviewUpdateSchema = z.object({
  customerName: z.string().trim().min(1).optional(),
  city: z.string().trim().optional(),
  tripName: z.string().trim().optional(),
  youtubeUrl: z
    .string()
    .trim()
    .refine(isValidVideoUrl, {
      message: 'Must be a valid YouTube video/shorts or Instagram reel/post URL',
    })
    .optional(),
  rating: z.coerce.number().min(1).max(5).optional(),
  quote: z.string().trim().optional(),
  coverImage: z.string().trim().optional(),
  isVerified: z.boolean().optional(),
  isActive: z.boolean().optional(),
  order: z.coerce.number().optional(),
});

const videoReviewToggleSchema = z.object({
  field: z.enum(['isActive', 'isVerified'], {
    errorMap: () => ({ message: 'Field must be "isActive" or "isVerified"' }),
  }),
  value: z.boolean().optional(),
});

const videoReviewReorderSchema = z.object({
  reorderList: z
    .array(
      z.object({
        id: z.string().min(1, 'Review ID is required'),
        order: z.coerce.number(),
      })
    )
    .min(1, 'At least 1 item is required for reordering'),
});

// Settings validation schema
const urlOrEmpty = z
  .string()
  .trim()
  .refine((val) => !val || /^https?:\/\//i.test(val), {
    message: 'Must be a valid URL starting with http:// or https://',
  })
  .optional()
  .default('');

const indianPhoneRegex = /^(\+91[\s\-]?)?[6-9]\d{9}$/;
const phoneOrEmpty = z
  .string()
  .trim()
  .refine((val) => !val || indianPhoneRegex.test(val.replace(/\s+/g, '')), {
    message: 'Must be a valid 10-digit Indian mobile or WhatsApp number',
  })
  .optional()
  .default('');

const settingUpdateSchema = z.object({
  whatsappNumber: phoneOrEmpty,
  phone: phoneOrEmpty,
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address')
    .or(z.literal(''))
    .optional(),
  address: z.string().trim().optional().default(''),
  mapLink: urlOrEmpty,
  socialLinks: z
    .object({
      instagram: urlOrEmpty,
      facebook: urlOrEmpty,
      youtube: urlOrEmpty,
      linkedin: urlOrEmpty,
    })
    .optional(),
  announcement: z
    .object({
      text: z.string().trim().optional().default(''),
      link: z.string().trim().optional().default(''),
      isActive: z.boolean().optional().default(true),
    })
    .optional(),
  footerTagline: z.string().trim().optional().default(''),
});

// Change Password & Admin Account Credentials schema
const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required to verify identity'),
  email: z.string().min(2, 'Username or Email must be at least 2 characters').optional(),
  name: z.string().min(2, 'Name must be at least 2 characters').optional(),
  newPassword: z.string().min(8, 'New password must be at least 8 characters long').optional().or(z.literal('')),
});

// CabType validation schemas
const cabTypeCreateSchema = z.object({
  name: z.string().trim().min(2, 'Cab type name must be at least 2 characters').max(60, 'Name cannot exceed 60 characters'),
  slug: z.string().trim().optional(),
  order: z.coerce.number().optional().default(0),
  isActive: z.boolean().optional().default(true),
});

const cabTypeUpdateSchema = cabTypeCreateSchema.partial();

// Cab validation schemas
const cabCreateSchema = z.object({
  name: z.string().trim().min(2, 'Vehicle name must be at least 2 characters').max(120, 'Vehicle name cannot exceed 120 characters'),
  slug: z.string().trim().optional(),
  type: z.string().trim().optional().default('Sedan'),
  cabTypeId: z.string().trim().optional(),
  seats: z.string().trim().optional().default('4 Passengers'),
  ratePerKm: z.coerce.number().min(0, 'Rate per km must be a non-negative number in INR'),
  driverCharge: z.coerce.number().min(0, 'Driver charge must be non-negative').optional().default(400),
  airportPickupRate: z.coerce.number().min(0, 'Airport pickup rate must be non-negative').optional().default(999),
  nightHaltCharge: z.coerce.number().min(0, 'Night halt charge must be non-negative').optional().default(0),
  minimumKmPerDay: z.coerce.number().min(0, 'Minimum km per day must be non-negative').optional().default(250),
  extraKmRate: z.coerce.number().min(0, 'Extra km rate must be non-negative').optional().default(0),
  luggageCapacity: z.string().trim().optional().default('2 Large Bags'),
  tollParkingNote: z.string().trim().optional().default('State permits, toll taxes and parking charges are extra on actuals.'),
  features: z.array(z.string().trim()).optional().default(['Chilled AC', 'Clean Interiors']),
  image: z.string().trim().min(1, 'Vehicle image URL is required'),
  gallery: z.array(z.string().trim()).max(6, 'Maximum 6 gallery images allowed').optional().default([]),
  isAvailable: z.boolean().optional().default(true),
  isActive: z.boolean().optional().default(true),
  order: z.coerce.number().optional().default(0),
});

const cabUpdateSchema = cabCreateSchema.partial();

const cabToggleSchema = z.object({
  isAvailable: z.boolean().optional(),
  isActive: z.boolean().optional(),
});

// Hero validation schema
const heroUpdateSchema = z.object({
  heading: z.string().trim().min(2, 'Headline must be at least 2 characters').optional(),
  subheading: z.string().trim().optional(),
  backgroundImage: z.string().trim().min(1, 'Background image is required').optional(),
  ctaPrimaryText: z.string().trim().optional(),
  ctaPrimaryLink: z.string().trim().optional(),
  ctaSecondaryText: z.string().trim().optional(),
  ctaSecondaryLink: z.string().trim().optional(),
  videoUrl: z.string().trim().optional(),
  videoButtonText: z.string().trim().optional(),
  card1Image: z.string().trim().optional(),
  card1Title: z.string().trim().optional(),
  card2Image: z.string().trim().optional(),
  card2Title: z.string().trim().optional(),
  card3Image: z.string().trim().optional(),
  card3Title: z.string().trim().optional(),
  isActive: z.boolean().optional(),
});

// Hotel & Flight Deal validation schemas
const hotelDealCreateSchema = z.discriminatedUnion('dealType', [
  // Hotel Deal
  z.object({
    dealType: z.literal('hotel').default('hotel'),
    name: z.string().trim().min(2, 'Hotel / deal title must be at least 2 characters'),
    slug: z.string().trim().optional(),
    city: z.string().trim().min(2, 'City / location is required for hotel deals'),
    starRating: z.coerce.number().min(1).max(5).optional().default(4),
    pricePerNight: z.coerce.number().min(0).optional(),
    startingPrice: z.coerce.number().min(0, 'Starting price must be a non-negative number in INR'),
    amenities: z.array(z.string().trim()).optional().default(['Free Wi-Fi', 'Breakfast Included']),
    locationLink: z.string().trim().optional().default(''),
    image: z.string().trim().min(1, 'Cover image URL is required'),
    gallery: z.array(z.string().trim()).max(6, 'Maximum 6 gallery images allowed').optional().default([]),
    description: z.string().trim().optional().default(''),
    validTill: z.string().nullable().optional(),
    isActive: z.boolean().optional().default(true),
    order: z.coerce.number().optional().default(0),
  }),
  // Flight Deal
  z.object({
    dealType: z.literal('flight'),
    name: z.string().trim().optional(),
    slug: z.string().trim().optional(),
    fromCity: z.string().trim().min(2, 'Origin departure city is required'),
    toCity: z.string().trim().min(2, 'Destination arrival city is required'),
    airline: z.string().trim().optional().default('IndiGo'),
    tripType: z.enum(['one-way', 'round-trip']).optional().default('one-way'),
    startingPrice: z.coerce.number().min(0, 'Starting price must be a non-negative number in INR'),
    image: z.string().trim().optional().default(''),
    description: z.string().trim().optional().default(''),
    validTill: z.string().nullable().optional(),
    isActive: z.boolean().optional().default(true),
    order: z.coerce.number().optional().default(0),
  }).refine((data) => data.fromCity.toLowerCase() !== data.toCity.toLowerCase(), {
    message: 'Departure and arrival cities must be different',
    path: ['toCity'],
  }),
]);

const hotelDealUpdateSchema = z.object({
  dealType: z.enum(['hotel', 'flight']).optional(),
  name: z.string().trim().min(2).optional(),
  slug: z.string().trim().optional(),
  city: z.string().trim().optional(),
  starRating: z.coerce.number().min(1).max(5).optional(),
  pricePerNight: z.coerce.number().min(0).optional(),
  startingPrice: z.coerce.number().min(0).optional(),
  amenities: z.array(z.string().trim()).optional(),
  locationLink: z.string().trim().optional(),
  fromCity: z.string().trim().optional(),
  toCity: z.string().trim().optional(),
  airline: z.string().trim().optional(),
  tripType: z.enum(['one-way', 'round-trip']).optional(),
  image: z.string().trim().optional(),
  gallery: z.array(z.string().trim()).max(6).optional(),
  description: z.string().trim().optional(),
  validTill: z.string().nullable().optional(),
  isActive: z.boolean().optional(),
  order: z.coerce.number().optional(),
});

const hotelDealToggleSchema = z.object({
  isActive: z.boolean().optional(),
});

// Newsletter validation schema
const subscriberCreateSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address'),
  source: z.string().trim().optional().default('footer'),
  website_url: z.string().optional(), // Honeypot
});

// Admin Users validation schemas
const adminUserCreateSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters'),
  email: z.string().trim().email('Please provide a valid email address').toLowerCase(),
  password: z.string().min(6, 'Password must be at least 6 characters long'),
  role: z.enum(['admin', 'staff']).optional().default('staff'),
  isActive: z.boolean().optional().default(true),
});

const adminUserUpdateSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').optional(),
  email: z.string().trim().email('Please provide a valid email address').toLowerCase().optional(),
  password: z.string().min(6, 'Password must be at least 6 characters long').optional(),
  role: z.enum(['admin', 'staff']).optional(),
  isActive: z.boolean().optional(),
});

module.exports = {
  destinationCreateSchema,
  destinationUpdateSchema,
  packageCreateSchema,
  packageUpdateSchema,
  reorderSchema,
  videoReviewCreateSchema,
  videoReviewUpdateSchema,
  videoReviewToggleSchema,
  videoReviewReorderSchema,
  settingUpdateSchema,
  changePasswordSchema,
  cabTypeCreateSchema,
  cabTypeUpdateSchema,
  cabCreateSchema,
  cabUpdateSchema,
  cabToggleSchema,
  heroUpdateSchema,
  hotelDealCreateSchema,
  hotelDealUpdateSchema,
  hotelDealToggleSchema,
  subscriberCreateSchema,
  adminUserCreateSchema,
  adminUserUpdateSchema,
};

