const express = require('express');
const router = express.Router();
const rateLimit = require('express-rate-limit');
const newsletterController = require('../controllers/newsletterController');

const subscribeLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10,
  message: {
    success: false,
    message: 'Too many subscription attempts. Please try again after 15 minutes.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});

router.post('/subscribe', subscribeLimiter, newsletterController.subscribe);

module.exports = router;

