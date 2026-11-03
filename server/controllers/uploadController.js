const { uploadBufferToCloudinary, isCloudinaryConfigured } = require('../utils/cloudinary');

/**
 * @route   POST /api/admin/upload
 * @desc    Upload one or multiple images to Cloudinary (max 2MB each, JPG/PNG/WebP)
 * @access  Private (Admin)
 */
const uploadImages = async (req, res, next) => {
  try {
    if (!isCloudinaryConfigured()) {
      return res.status(400).json({
        success: false,
        message:
          'Cloudinary is not configured. Please set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in server/.env. You can still paste direct image URLs into the form.',
        data: null,
      });
    }

    const files = req.files || (req.file ? [req.file] : []);

    if (!files || files.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No image file provided for upload',
        data: null,
      });
    }

    const folder = req.body.folder || 'ytc/general';

    // Upload each buffer in parallel to Cloudinary
    const uploadPromises = files.map((file) =>
      uploadBufferToCloudinary(file.buffer, folder)
    );

    const urls = await Promise.all(uploadPromises);

    res.status(200).json({
      success: true,
      message: `${urls.length} image(s) uploaded successfully`,
      data: {
        urls,
        url: urls[0], // Convenience for single image
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  uploadImages,
};

