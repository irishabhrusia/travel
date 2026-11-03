const express = require('express');
const validate = require('../middleware/validate');
const { settingUpdateSchema } = require('../utils/validators');
const { getAdminSettings, updateAdminSettings } = require('../controllers/settingController');
const { protectAdmin } = require('../middleware/authMiddleware');
const { requireAdmin } = require('../middleware/roleMiddleware');

const router = express.Router();

router.use(protectAdmin);

// GET /api/admin/settings - Full settings (Admin only)
router.get('/', requireAdmin, getAdminSettings);

// PUT /api/admin/settings - Update settings (Admin only)
router.put('/', requireAdmin, validate(settingUpdateSchema), updateAdminSettings);

module.exports = router;
