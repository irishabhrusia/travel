const express = require('express');
const router = express.Router();
const newsletterController = require('../controllers/newsletterController');
const { protectAdmin } = require('../middleware/authMiddleware');

router.use(protectAdmin);

router.get('/', newsletterController.getAdminSubscribers);
router.get('/export', newsletterController.exportAdminSubscribersCSV);
router.patch('/:id', newsletterController.toggleAdminSubscriber);
router.delete('/:id', newsletterController.deleteAdminSubscriber);

module.exports = router;

