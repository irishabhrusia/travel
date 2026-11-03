const Setting = require('../models/Setting');
const Admin = require('../models/Admin');

/**
 * @route   GET /api/settings
 * @desc    Public: Get site settings for public website components
 * @access  Public
 */
const getPublicSettings = async (req, res, next) => {
  try {
    const settings = await Setting.getSingleton();

    res.status(200).json({
      success: true,
      message: 'Site settings retrieved successfully',
      data: {
        settings: {
          whatsappNumber: settings.whatsappNumber,
          phone: settings.phone,
          email: settings.email,
          address: settings.address,
          mapLink: settings.mapLink,
          socialLinks: settings.socialLinks,
          announcement: settings.announcement,
          footerTagline: settings.footerTagline,
          updatedAt: settings.updatedAt,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/admin/settings
 * @desc    Admin: Get full site settings
 * @access  Private (Admin)
 */
const getAdminSettings = async (req, res, next) => {
  try {
    const settings = await Setting.getSingleton();

    res.status(200).json({
      success: true,
      message: 'Admin settings retrieved successfully',
      data: {
        settings: settings.toJSON(),
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PUT /api/admin/settings
 * @desc    Admin: Update site settings
 * @access  Private (Admin)
 */
const updateAdminSettings = async (req, res, next) => {
  try {
    const settings = await Setting.getSingleton();

    if (req.body.whatsappNumber !== undefined) settings.whatsappNumber = req.body.whatsappNumber;
    if (req.body.phone !== undefined) settings.phone = req.body.phone;
    if (req.body.email !== undefined) settings.email = req.body.email;
    if (req.body.address !== undefined) settings.address = req.body.address;
    if (req.body.mapLink !== undefined) settings.mapLink = req.body.mapLink;
    if (req.body.footerTagline !== undefined) settings.footerTagline = req.body.footerTagline;

    if (req.body.socialLinks) {
      settings.socialLinks = {
        ...settings.socialLinks,
        ...req.body.socialLinks,
      };
    }

    if (req.body.announcement) {
      settings.announcement = {
        ...settings.announcement,
        ...req.body.announcement,
      };
    }

    await settings.save();

    res.status(200).json({
      success: true,
      message: 'Site settings updated successfully',
      data: {
        settings: settings.toJSON(),
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PUT /api/admin/change-password
 * @desc    Admin: Change current admin's username/email and/or password
 * @access  Private (Admin)
 */
const changeAdminPassword = async (req, res, next) => {
  try {
    const adminId = req.admin?.id || req.admin?._id;
    const { currentPassword, newPassword, email, name } = req.body;

    const admin = await Admin.findById(adminId).select('+passwordHash');
    if (!admin) {
      return res.status(404).json({
        success: false,
        message: 'Admin account not found',
      });
    }

    // Verify current password for authorization
    const isMatch = await admin.comparePassword(currentPassword);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: 'Incorrect current password. Please enter your existing password to verify.',
      });
    }

    const updatedFields = [];

    // 1. Update Username / Email if provided and changed
    if (email && email.trim().toLowerCase() !== admin.email) {
      const trimmedEmail = email.trim().toLowerCase();
      // Check collision with another user
      const collision = await Admin.findOne({
        email: trimmedEmail,
        _id: { $ne: admin._id },
      });
      if (collision) {
        return res.status(400).json({
          success: false,
          message: `The username or email '${trimmedEmail}' is already taken by another account.`,
        });
      }
      admin.email = trimmedEmail;
      updatedFields.push('Username / Email');
    }

    // 2. Update Display Name if provided
    if (name && name.trim() && name.trim() !== admin.name) {
      admin.name = name.trim();
      updatedFields.push('Display Name');
    }

    // 3. Update Password if provided
    if (newPassword && newPassword.trim()) {
      if (newPassword.length < 8) {
        return res.status(400).json({
          success: false,
          message: 'New password must be at least 8 characters long.',
        });
      }
      admin.passwordHash = await Admin.hashPassword(newPassword);
      updatedFields.push('Password');
    }

    if (updatedFields.length === 0) {
      return res.status(200).json({
        success: true,
        message: 'No changes were made to your account.',
        data: {
          admin: {
            id: admin._id,
            name: admin.name,
            email: admin.email,
            role: admin.role,
          },
        },
      });
    }

    await admin.save();

    res.status(200).json({
      success: true,
      message: `${updatedFields.join(' and ')} updated successfully!`,
      data: {
        admin: {
          id: admin._id,
          name: admin.name,
          email: admin.email,
          role: admin.role,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getPublicSettings,
  getAdminSettings,
  updateAdminSettings,
  changeAdminPassword,
};

