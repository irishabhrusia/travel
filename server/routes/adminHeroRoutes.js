const express = require('express');
const router = express.Router();
const heroController = require('../controllers/heroController');
const { protectAdmin } = require('../middleware/authMiddleware');

router.use(protectAdmin);

router.get('/', heroController.getAdminHero);
router.put('/', heroController.updateAdminHero);

module.exports = router;

