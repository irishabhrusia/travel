const express = require('express');
const router = express.Router();
const cabController = require('../controllers/cabController');
const { protectAdmin } = require('../middleware/authMiddleware');
const { requireAdmin } = require('../middleware/roleMiddleware');

router.use(protectAdmin);

router.get('/', cabController.getAdminCabs);
router.post('/', cabController.createAdminCab);
router.post('/reorder', cabController.reorderAdminCabs);
router.post('/:id/duplicate', cabController.duplicateAdminCab);
router.get('/:id', cabController.getAdminCabById);
router.put('/:id', cabController.updateAdminCab);
router.patch('/:id/toggle', cabController.toggleAdminCab);
router.delete('/:id', requireAdmin, cabController.deleteAdminCab);

module.exports = router;

