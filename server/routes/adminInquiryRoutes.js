const express = require('express');
const router = express.Router();
const {
  getInquiries,
  getUnreadCount,
  getInquiryById,
  updateInquiry,
  deleteInquiry,
  exportInquiriesCSV,
  updateInquirySchema,
} = require('../controllers/inquiryController');
const { protectAdmin } = require('../middleware/authMiddleware');
const { requireAdmin } = require('../middleware/roleMiddleware');
const validate = require('../middleware/validate');

// All routes here are protected
router.use(protectAdmin);

// Quick routes (must precede /:id)
router.get('/unread-count', getUnreadCount);
router.get('/export', exportInquiriesCSV);

// Main collection routes
router.get('/', getInquiries);
router.get('/:id', getInquiryById);
router.patch('/:id', validate(updateInquirySchema), updateInquiry);
router.delete('/:id', requireAdmin, deleteInquiry);

module.exports = router;

