const express = require('express');
const router = express.Router();
const {
  getPublicDestinations,
  getPublicDestinationBySlug,
} = require('../controllers/destinationController');

// Public read-only routes
router.get('/', getPublicDestinations);
router.get('/:slug', getPublicDestinationBySlug);

module.exports = router;

