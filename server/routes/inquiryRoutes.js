const express = require('express');
const router = express.Router();
const { createInquiry, createInquirySchema } = require('../controllers/inquiryController');
const validate = require('../middleware/validate');
const { inquiryLimiter } = require('../middleware/rateLimiter');

// Public route to submit inquiry (rate limited, validated with honeypot check)
router.post('/', inquiryLimiter, validate(createInquirySchema), createInquiry);

module.exports = router;

