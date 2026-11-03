const express = require('express');
const router = express.Router();
const { login, logout, getMe, loginSchema } = require('../controllers/adminAuthController');
const { changeAdminPassword } = require('../controllers/settingController');
const { changePasswordSchema } = require('../utils/validators');
const { protectAdmin } = require('../middleware/authMiddleware');
const validate = require('../middleware/validate');
const { loginLimiter } = require('../middleware/rateLimiter');

// Public login with rate limiter and validation
router.post('/login', loginLimiter, validate(loginSchema), login);

// Logout
router.post('/logout', logout);

// Protected me route
router.get('/me', protectAdmin, getMe);

// Protected change password route
router.put('/change-password', protectAdmin, validate(changePasswordSchema), changeAdminPassword);

module.exports = router;

