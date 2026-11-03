const jwt = require('jsonwebtoken');
const { z } = require('zod');
const Admin = require('../models/Admin');

const loginSchema = z.object({
  email: z.string().min(2, 'Please provide a valid username or email address').toLowerCase().trim(),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

const generateToken = (adminId) => {
  return jwt.sign({ id: adminId }, process.env.JWT_SECRET, {
    expiresIn: '7d',
  });
};

const sendTokenResponse = (admin, statusCode, res, message = 'Success') => {
  const token = generateToken(admin._id);

  const cookieOptions = {
    expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    path: '/',
  };

  res.status(statusCode).cookie('ytc_admin_token', token, cookieOptions).json({
    success: true,
    message,
    data: {
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
      token, // Also return token for clients that prefer Bearer header
    },
  });
};

/**
 * @route   POST /api/admin/login
 * @desc    Authenticate admin & get token (cookie + json)
 * @access  Public
 */
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Check for admin user
    const admin = await Admin.findOne({ email }).select('+passwordHash');
    if (!admin) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
        data: null,
      });
    }

    // Check if password matches
    const isMatch = await admin.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
        data: null,
      });
    }

    if (admin.isActive === false) {
      return res.status(403).json({
        success: false,
        message: 'This account has been deactivated. Please contact the administrator.',
        data: null,
      });
    }

    sendTokenResponse(admin, 200, res, 'Logged in successfully');
  } catch (error) {
    next(error);
  }
};

/**
 * @route   POST /api/admin/logout
 * @desc    Clear auth cookie
 * @access  Public
 */
const logout = async (req, res) => {
  res.cookie('ytc_admin_token', '', {
    httpOnly: true,
    expires: new Date(0),
    path: '/',
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
  });

  res.status(200).json({
    success: true,
    message: 'Logged out successfully',
    data: null,
  });
};

/**
 * @route   GET /api/admin/me
 * @desc    Get currently logged in admin details
 * @access  Private (Admin)
 */
const getMe = async (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Profile retrieved',
    data: {
      admin: req.admin,
    },
  });
};

module.exports = {
  loginSchema,
  login,
  logout,
  getMe,
};

