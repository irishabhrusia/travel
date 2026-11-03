const Admin = require('../models/Admin');
const { adminUserCreateSchema, adminUserUpdateSchema } = require('../utils/validators');

/**
 * Admin: List all admin & staff accounts
 * GET /api/admin/users
 */
exports.getUsers = async (req, res, next) => {
  try {
    const users = await Admin.find().select('-passwordHash').sort({ createdAt: -1 }).lean();

    return res.status(200).json({
      success: true,
      count: users.length,
      data: { users },
    });
  } catch (err) {
    return next(err);
  }
};

/**
 * Admin: Create a new user (admin or staff)
 * POST /api/admin/users
 */
exports.createUser = async (req, res, next) => {
  try {
    const parsed = adminUserCreateSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        message: parsed.error.issues[0]?.message || 'Validation failed',
        errors: parsed.error.issues,
      });
    }

    const existing = await Admin.findOne({ email: parsed.data.email });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: 'An account with this email address already exists.',
      });
    }

    const passwordHash = await Admin.hashPassword(parsed.data.password);
    const user = await Admin.create({
      name: parsed.data.name,
      email: parsed.data.email,
      passwordHash,
      role: parsed.data.role || 'staff',
      isActive: parsed.data.isActive !== false,
    });

    const userObj = user.toObject();
    delete userObj.passwordHash;

    return res.status(201).json({
      success: true,
      message: `${user.role === 'admin' ? 'Admin' : 'Staff'} user account created successfully`,
      data: { user: userObj },
    });
  } catch (err) {
    return next(err);
  }
};

/**
 * Admin: Update user details or role
 * PUT /api/admin/users/:id
 */
exports.updateUser = async (req, res, next) => {
  try {
    const parsed = adminUserUpdateSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        message: parsed.error.issues[0]?.message || 'Validation failed',
        errors: parsed.error.issues,
      });
    }

    const user = await Admin.findById(req.params.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User account not found',
      });
    }

    // Safety: Prevent deactivating or demoting the last active admin
    if (user.role === 'admin' && (parsed.data.role === 'staff' || parsed.data.isActive === false)) {
      const activeAdminCount = await Admin.countDocuments({ role: 'admin', isActive: true });
      if (activeAdminCount <= 1) {
        return res.status(400).json({
          success: false,
          message: 'Cannot demote or deactivate the last remaining active Administrator.',
        });
      }
    }

    if (parsed.data.name) user.name = parsed.data.name;
    if (parsed.data.email) {
      const emailCollision = await Admin.findOne({
        email: parsed.data.email,
        _id: { $ne: user._id },
      });
      if (emailCollision) {
        return res.status(400).json({
          success: false,
          message: 'This email is already in use by another account.',
        });
      }
      user.email = parsed.data.email;
    }
    if (parsed.data.role) user.role = parsed.data.role;
    if (parsed.data.isActive !== undefined) user.isActive = parsed.data.isActive;
    if (parsed.data.password) {
      user.passwordHash = await Admin.hashPassword(parsed.data.password);
    }

    await user.save();

    const userObj = user.toObject();
    delete userObj.passwordHash;

    return res.status(200).json({
      success: true,
      message: 'User account updated successfully',
      data: { user: userObj },
    });
  } catch (err) {
    return next(err);
  }
};

/**
 * Admin: Delete a user
 * DELETE /api/admin/users/:id
 */
exports.deleteUser = async (req, res, next) => {
  try {
    // Safety check 1: Cannot delete self
    if (String(req.admin._id) === String(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Security protection: You cannot delete your own logged-in account.',
      });
    }

    const user = await Admin.findById(req.params.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User account not found',
      });
    }

    // Safety check 2: Cannot delete the last active admin
    if (user.role === 'admin') {
      const activeAdminCount = await Admin.countDocuments({ role: 'admin', isActive: true });
      if (activeAdminCount <= 1) {
        return res.status(400).json({
          success: false,
          message: 'Security protection: Cannot delete the last remaining active Administrator.',
        });
      }
    }

    await Admin.findByIdAndDelete(req.params.id);

    return res.status(200).json({
      success: true,
      message: 'Account deleted successfully',
      data: { id: req.params.id },
    });
  } catch (err) {
    return next(err);
  }
};

