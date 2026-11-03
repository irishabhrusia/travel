const express = require('express');
const router = express.Router();
const cabController = require('../controllers/cabController');

// Public route to list all active cabs
router.get('/', cabController.getPublicCabs);

module.exports = router;

