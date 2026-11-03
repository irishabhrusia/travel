const cloudinary = require('cloudinary').v2;

function isCloudinaryConfigured() {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME &&
    process.env.CLOUDINARY_API_KEY &&
    process.env.CLOUDINARY_API_SECRET
  );
}

function ensureConfig() {
  if (isCloudinaryConfigured()) {
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
      secure: true,
    });
  }
}

ensureConfig();

/**
 * Uploads an in-memory buffer to Cloudinary
 * @param {Buffer} buffer - File buffer from multer
 * @param {string} [folder='ytc/general'] - Cloudinary destination folder
 * @returns {Promise<string>} - Secure URL
 */
function uploadBufferToCloudinary(buffer, folder = 'ytc/general') {
  return new Promise((resolve, reject) => {
    ensureConfig();
    if (!isCloudinaryConfigured()) {
      return reject(
        new Error(
          'Cloudinary is not configured. Please set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in server/.env, or paste direct image URLs instead.'
        )
      );
    }

    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: 'image',
        fetch_format: 'auto',
        quality: 'auto',
      },
      (error, result) => {
        if (error) {
          return reject(error);
        }
        resolve(result.secure_url);
      }
    );

    stream.end(buffer);
  });
}

module.exports = {
  cloudinary,
  isConfigured: isCloudinaryConfigured,
  isCloudinaryConfigured,
  ensureConfig,
  uploadBufferToCloudinary,
};

