const express = require('express');
const router = express.Router();
const heroController = require('../controllers/heroController');

// Public route to get hero configuration
router.get('/', heroController.getPublicHero);

module.exports = router;

