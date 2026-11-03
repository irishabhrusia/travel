const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const mongoose = require('mongoose');
const connectDB = require('./db/db');
const errorHandler = require('./middleware/errorHandler');

// Environment Variable Validation
const requiredEnvs = ['MONGODB_URI', 'JWT_SECRET'];
const missingEnvs = requiredEnvs.filter((key) => !process.env[key]);

if (missingEnvs.length > 0) {
  console.error(`❌ FATAL ERROR: Missing required environment variables: ${missingEnvs.join(', ')}`);
  console.error(`Please check your server/.env file against server/.env.example.`);
  process.exit(1);
}

if (process.env.NODE_ENV === 'production' && process.env.JWT_SECRET.length < 32) {
  console.error('❌ FATAL ERROR: In production, JWT_SECRET must be at least 32 characters long.');
  process.exit(1);
}

// Optional Service Notices
if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
  console.warn('⚠️ Cloudinary is not configured. Direct uploads will use fallback URL/mock mode.');
}
if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
  console.warn('ℹ️ SMTP email is not configured. Notification emails will be skipped safely.');
}

// Route Imports
const inquiryRoutes = require('./routes/inquiryRoutes');
const destinationRoutes = require('./routes/destinationRoutes');
const packageRoutes = require('./routes/packageRoutes');
const adminAuthRoutes = require('./routes/adminAuthRoutes');
const adminInquiryRoutes = require('./routes/adminInquiryRoutes');
const adminDestinationRoutes = require('./routes/adminDestinationRoutes');
const adminPackageRoutes = require('./routes/adminPackageRoutes');
const adminUploadRoutes = require('./routes/adminUploadRoutes');
const videoReviewRoutes = require('./routes/videoReviewRoutes');
const adminVideoReviewRoutes = require('./routes/adminVideoReviewRoutes');
const settingRoutes = require('./routes/settingRoutes');
const adminSettingRoutes = require('./routes/adminSettingRoutes');
const cabRoutes = require('./routes/cabRoutes');
const adminCabRoutes = require('./routes/adminCabRoutes');
const cabTypeRoutes = require('./routes/cabTypeRoutes');
const adminCabTypeRoutes = require('./routes/adminCabTypeRoutes');
const heroRoutes = require('./routes/heroRoutes');
const adminHeroRoutes = require('./routes/adminHeroRoutes');
const hotelDealRoutes = require('./routes/hotelDealRoutes');
const adminHotelDealRoutes = require('./routes/adminHotelDealRoutes');
const newsletterRoutes = require('./routes/newsletterRoutes');
const adminNewsletterRoutes = require('./routes/adminNewsletterRoutes');
const adminUserRoutes = require('./routes/adminUserRoutes');
const aboutRoutes = require('./routes/aboutRoutes');
const adminAboutRoutes = require('./routes/adminAboutRoutes');
const adminNotificationRoutes = require('./routes/adminNotificationRoutes');
const { protectAdmin } = require('./middleware/authMiddleware');

const app = express();
const PORT = process.env.PORT || 5000;
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:3000';

// 1. Connect Database
connectDB();

// 2. Security & Request Middlewares
app.use(helmet());
app.use(
  cors({
    origin: [FRONTEND_URL, 'http://localhost:3000', 'http://127.0.0.1:3000'],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);
app.use(cookieParser());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// 3. Health & Root Check Routes
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'YTC Travel API Server is running smoothly 🚀',
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/health', (req, res) => {
  const dbState = mongoose.connection.readyState;
  const dbStatusMap = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };

  res.status(200).json({
    success: true,
    status: dbState === 1 ? 'healthy' : 'degraded',
    environment: process.env.NODE_ENV || 'development',
    uptime: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
    database: {
      status: dbStatusMap[dbState] || 'unknown',
      host: mongoose.connection.host || null,
      name: mongoose.connection.name || null,
    },
  });
});

// 4. API Endpoints
// Public Routes
app.use('/api/inquiries', inquiryRoutes);
app.use('/api/destinations', destinationRoutes);
app.use('/api/packages', packageRoutes);
app.use('/api/video-reviews', videoReviewRoutes);
app.use('/api/settings', settingRoutes);
app.use('/api/cabs', cabRoutes);
app.use('/api/cab-types', cabTypeRoutes);
app.use('/api/hero', heroRoutes);
app.use('/api/hotel-deals', hotelDealRoutes);
app.use('/api/newsletter', newsletterRoutes);
app.use('/api/about', aboutRoutes);

// Admin Routes
app.use('/api/admin', adminAuthRoutes);
app.use('/api/admin/about', protectAdmin, adminAboutRoutes);
app.use('/api/admin/inquiries', protectAdmin, adminInquiryRoutes);
app.use('/api/admin/destinations', protectAdmin, adminDestinationRoutes);
app.use('/api/admin/packages', protectAdmin, adminPackageRoutes);
app.use('/api/admin/video-reviews', protectAdmin, adminVideoReviewRoutes);
app.use('/api/admin/settings', protectAdmin, adminSettingRoutes);
app.use('/api/admin/cabs', protectAdmin, adminCabRoutes);
app.use('/api/admin/cab-types', protectAdmin, adminCabTypeRoutes);
app.use('/api/admin/hero', protectAdmin, adminHeroRoutes);
app.use('/api/admin/hotel-deals', protectAdmin, adminHotelDealRoutes);
app.use('/api/admin/newsletter', protectAdmin, adminNewsletterRoutes);
app.use('/api/admin/users', protectAdmin, adminUserRoutes);
app.use('/api/admin/upload', protectAdmin, adminUploadRoutes);
app.use('/api/admin/notifications', protectAdmin, adminNotificationRoutes);

// 5. 404 Route Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `API Route not found: ${req.method} ${req.originalUrl}`,
    data: null,
  });
});

// 6. Central Error Handler
app.use(errorHandler);

// 7. Start Server
let server;
if (require.main === module) {
  server = app.listen(PORT, () => {
    console.log(`🚀 YTC Travel Server listening on port ${PORT} -> http://localhost:${PORT}`);
    console.log(`🌐 Allowed Frontend Origin: ${FRONTEND_URL}`);
  });
}

module.exports = app;
