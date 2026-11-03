const express = require('express');
const router = express.Router();
const hotelDealController = require('../controllers/hotelDealController');

// Public route to list active hotel deals
router.get('/', hotelDealController.getPublicHotelDeals);

module.exports = router;

