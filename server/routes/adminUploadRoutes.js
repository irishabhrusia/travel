const express = require('express');
const router = express.Router();
const { protectAdmin } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');
const { uploadImages } = require('../controllers/uploadController');

router.use(protectAdmin);

// Accepts field 'images' (multiple) or 'image' (single)
router.post('/', upload.array('images', 10), uploadImages);

module.exports = router;

