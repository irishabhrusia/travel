const express = require('express');
const { getPublicVideoReviews } = require('../controllers/videoReviewController');

const router = express.Router();

// GET /api/video-reviews - Public active video reviews
router.get('/', getPublicVideoReviews);

module.exports = router;

