const rateLimit = require('express-rate-limit');

// Strict rate limiter for Admin Login attempts
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // Max 10 attempts
  message: {
    success: false,
    message: 'Too many login attempts from this IP. Please try again after 15 minutes.',
    data: null,
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Stricter rate limiter for public inquiry form submissions
const inquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20, // Max 20 submissions per IP
  message: {
    success: false,
    message: 'Too many inquiries submitted from this IP. Please wait a few minutes before trying again.',
    data: null,
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// General public API limiter
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
});

module.exports = {
  loginLimiter,
  inquiryLimiter,
  generalLimiter,
};

