const express = require('express');
const { getPublicSettings } = require('../controllers/settingController');

const router = express.Router();

// GET /api/settings - Public site configuration
router.get('/', getPublicSettings);

module.exports = router;

