const express = require('express');
const { protectAdmin } = require('../middleware/authMiddleware');
const validate = require('../middleware/validate');
const {
  videoReviewCreateSchema,
  videoReviewUpdateSchema,
  videoReviewToggleSchema,
  videoReviewReorderSchema,
} = require('../utils/validators');
const {
  getAdminVideoReviews,
  getAdminVideoReviewById,
  createAdminVideoReview,
  updateAdminVideoReview,
  deleteAdminVideoReview,
  toggleAdminVideoReview,
  reorderAdminVideoReviews,
} = require('../controllers/videoReviewController');

const router = express.Router();

router.use(protectAdmin);

// GET /api/admin/video-reviews - List all reviews
router.get('/', getAdminVideoReviews);

// PATCH /api/admin/video-reviews/reorder - Bulk reorder
router.patch('/reorder', validate(videoReviewReorderSchema), reorderAdminVideoReviews);

// GET /api/admin/video-reviews/:id - Single review
router.get('/:id', getAdminVideoReviewById);

// POST /api/admin/video-reviews - Create review
router.post('/', validate(videoReviewCreateSchema), createAdminVideoReview);

// PUT /api/admin/video-reviews/:id - Update review
router.put('/:id', validate(videoReviewUpdateSchema), updateAdminVideoReview);

// DELETE /api/admin/video-reviews/:id - Soft delete / permanent delete
router.delete('/:id', deleteAdminVideoReview);

// PATCH /api/admin/video-reviews/:id/toggle - Toggle isActive / isVerified
router.patch('/:id/toggle', validate(videoReviewToggleSchema), toggleAdminVideoReview);

module.exports = router;

