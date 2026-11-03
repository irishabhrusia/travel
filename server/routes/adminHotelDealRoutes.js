const express = require('express');
const router = express.Router();
const hotelDealController = require('../controllers/hotelDealController');
const { protectAdmin } = require('../middleware/authMiddleware');
const { requireAdmin } = require('../middleware/roleMiddleware');

router.use(protectAdmin);

router.get('/', hotelDealController.getAdminHotelDeals);
router.post('/', hotelDealController.createAdminHotelDeal);
router.post('/reorder', hotelDealController.reorderAdminHotelDeals);
router.post('/:id/duplicate', hotelDealController.duplicateAdminHotelDeal);
router.get('/:id', hotelDealController.getAdminHotelDealById);
router.put('/:id', hotelDealController.updateAdminHotelDeal);
router.patch('/:id/toggle', hotelDealController.toggleAdminHotelDeal);
router.delete('/:id', requireAdmin, hotelDealController.deleteAdminHotelDeal);

module.exports = router;

