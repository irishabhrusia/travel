const express = require('express');
const router = express.Router();
const {
  getPublicPackages,
  getPublicPackageBySlug,
} = require('../controllers/packageController');

// Public read-only routes
router.get('/', getPublicPackages);
router.get('/:slug', getPublicPackageBySlug);

module.exports = router;

