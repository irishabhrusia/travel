const express = require('express');
const router = express.Router();
const aboutController = require('../controllers/aboutController');
const { protectAdmin } = require('../middleware/authMiddleware');

router.use(protectAdmin);

// Admin routes for About Us management
router.get('/', aboutController.getAdminAbout);
router.put('/', aboutController.updateAdminAbout);

module.exports = router;

