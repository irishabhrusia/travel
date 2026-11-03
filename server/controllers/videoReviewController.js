const VideoReview = require('../models/VideoReview');

/**
 * @route   GET /api/video-reviews
 * @desc    Public: Get all active video reviews, sorted by order ascending
 * @access  Public
 */
const getPublicVideoReviews = async (req, res, next) => {
  try {
    const reviews = await VideoReview.find({ isActive: true })
      .sort({ order: 1, createdAt: 1 })
      .lean();

    // Map _id to id
    const mapped = reviews.map((r) => ({
      ...r,
      id: r._id.toString(),
    }));

    res.status(200).json({
      success: true,
      message: 'Video reviews retrieved successfully',
      data: {
        reviews: mapped,
        total: mapped.length,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/admin/video-reviews
 * @desc    Admin: Get all video reviews (including inactive), with optional search
 * @access  Private (Admin)
 */
const getAdminVideoReviews = async (req, res, next) => {
  try {
    const { search } = req.query;
    const query = {};

    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      query.$or = [
        { customerName: regex },
        { city: regex },
        { tripName: regex },
        { quote: regex },
      ];
    }

    const reviews = await VideoReview.find(query)
      .sort({ order: 1, createdAt: 1 })
      .lean();

    const mapped = reviews.map((r) => ({
      ...r,
      id: r._id.toString(),
    }));

    res.status(200).json({
      success: true,
      message: 'Admin video reviews retrieved successfully',
      data: {
        reviews: mapped,
        total: mapped.length,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/admin/video-reviews/:id
 * @desc    Admin: Get single video review by ID
 * @access  Private (Admin)
 */
const getAdminVideoReviewById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const review = await VideoReview.findById(id);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Video review not found',
        data: null,
      });
    }

    res.status(200).json({
      success: true,
      message: 'Video review retrieved successfully',
      data: {
        review: review.toJSON(),
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   POST /api/admin/video-reviews
 * @desc    Admin: Create a new video review
 * @access  Private (Admin)
 */
const createAdminVideoReview = async (req, res, next) => {
  try {
    const body = { ...req.body };

    // Auto-compute next order if not supplied
    if (body.order === undefined || body.order === null || body.order === 0) {
      const highest = await VideoReview.findOne({}).sort({ order: -1 }).select('order');
      body.order = highest && typeof highest.order === 'number' ? highest.order + 1 : 1;
    }

    const newReview = await VideoReview.create(body);

    res.status(201).json({
      success: true,
      message: 'Video review created successfully',
      data: {
        review: newReview.toJSON(),
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PUT /api/admin/video-reviews/:id
 * @desc    Admin: Update an existing video review
 * @access  Private (Admin)
 */
const updateAdminVideoReview = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updated = await VideoReview.findByIdAndUpdate(
      id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: 'Video review not found',
        data: null,
      });
    }

    res.status(200).json({
      success: true,
      message: 'Video review updated successfully',
      data: {
        review: updated.toJSON(),
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   DELETE /api/admin/video-reviews/:id
 * @desc    Admin: Soft delete by default (isActive = false); permanent delete only if inactive or ?permanent=true
 * @access  Private (Admin)
 */
const deleteAdminVideoReview = async (req, res, next) => {
  try {
    const { id } = req.params;
    const permanent = req.query.permanent === 'true';

    const review = await VideoReview.findById(id);
    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Video review not found',
        data: null,
      });
    }

    // If review is already inactive or permanent flag is set: permanently delete
    if (!review.isActive || permanent) {
      await VideoReview.findByIdAndDelete(id);
      return res.status(200).json({
        success: true,
        message: 'Video review permanently deleted',
        data: null,
      });
    }

    // Otherwise: soft delete (hide from public site)
    review.isActive = false;
    await review.save();

    res.status(200).json({
      success: true,
      message: 'Video review moved to draft / deactivated',
      data: {
        review: review.toJSON(),
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PATCH /api/admin/video-reviews/:id/toggle
 * @desc    Admin: Toggle isActive or isVerified boolean
 * @access  Private (Admin)
 */
const toggleAdminVideoReview = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { field, value } = req.body;

    const review = await VideoReview.findById(id);
    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Video review not found',
        data: null,
      });
    }

    if (value !== undefined) {
      review[field] = Boolean(value);
    } else {
      review[field] = !review[field];
    }

    await review.save();

    res.status(200).json({
      success: true,
      message: `Updated ${field} for review`,
      data: {
        review: review.toJSON(),
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PATCH /api/admin/video-reviews/reorder
 * @desc    Admin: Bulk update display orders
 * @access  Private (Admin)
 */
const reorderAdminVideoReviews = async (req, res, next) => {
  try {
    const list = req.body.reorderList || req.body.items || [];

    if (!Array.isArray(list) || list.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Reorder list must be a non-empty array',
      });
    }

    const bulkOps = list.map((item) => ({
      updateOne: {
        filter: { _id: item.id },
        update: { $set: { order: Number(item.order) || 0 } },
      },
    }));

    await VideoReview.bulkWrite(bulkOps);

    res.status(200).json({
      success: true,
      message: 'Video reviews reordered successfully',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getPublicVideoReviews,
  getAdminVideoReviews,
  getAdminVideoReviewById,
  createAdminVideoReview,
  updateAdminVideoReview,
  deleteAdminVideoReview,
  toggleAdminVideoReview,
  reorderAdminVideoReviews,
};

