const express = require('express');
const router = express.Router();
const cabTypeController = require('../controllers/cabTypeController');
const { protectAdmin } = require('../middleware/authMiddleware');
const { requireAdmin } = require('../middleware/roleMiddleware');

router.use(protectAdmin);

router.get('/', cabTypeController.getAdminCabTypes);
router.post('/', requireAdmin, cabTypeController.createAdminCabType);
router.put('/:id', requireAdmin, cabTypeController.updateAdminCabType);
router.post('/reorder', requireAdmin, cabTypeController.reorderAdminCabTypes);
router.delete('/:id', requireAdmin, cabTypeController.deleteAdminCabType);

module.exports = router;

