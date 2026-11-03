const express = require('express');
const router = express.Router();
const aboutController = require('../controllers/aboutController');

// Public route to get about us content
router.get('/', aboutController.getPublicAbout);

module.exports = router;

