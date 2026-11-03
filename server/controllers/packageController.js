const Package = require('../models/Package');
const Destination = require('../models/Destination');
const { generateUniqueSlug } = require('../utils/slugify');

/**
 * @route   GET /api/packages
 * @desc    Public: Get active packages (category, featured, search, limit)
 * @access  Public
 */
const getPublicPackages = async (req, res, next) => {
  try {
    const { category, featured, search, limit } = req.query;

    const query = { isActive: true };

    if (category && (category === 'domestic' || category === 'international')) {
      query.category = category;
    }

    if (featured === 'true') {
      query.isFeatured = true;
    }

    if (search && search.trim() !== '') {
      const regex = new RegExp(search.trim(), 'i');
      query.$or = [
        { title: regex },
        { destinationName: regex },
        { overview: regex },
        { highlights: regex },
      ];
    }

    let cursor = Package.find(query).sort({ order: 1, createdAt: -1 });

    if (limit) {
      cursor = cursor.limit(parseInt(limit, 10));
    }

    const packages = await cursor.lean();

    res.status(200).json({
      success: true,
      message: 'Packages retrieved successfully',
      data: {
        packages,
        total: packages.length,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/packages/:slug
 * @desc    Public: Get single active package by slug
 * @access  Public
 */
const getPublicPackageBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params;

    const pkg = await Package.findOne({ slug, isActive: true })
      .populate('destination', 'name slug startingPrice image gallery')
      .lean();

    if (!pkg) {
      return res.status(404).json({
        success: false,
        message: `Package not found with slug: ${slug}`,
        data: null,
      });
    }

    res.status(200).json({
      success: true,
      message: 'Package details retrieved successfully',
      data: {
        package: pkg,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/admin/packages
 * @desc    Admin: Get paginated, filtered, searchable packages
 * @access  Private (Admin)
 */
const getAdminPackages = async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.max(1, Math.min(100, parseInt(req.query.limit, 10) || 20));
    const skip = (page - 1) * limit;

    const { category, status, search } = req.query;

    const query = {};

    if (category && category !== 'all') {
      query.category = category;
    }

    if (status === 'active') {
      query.isActive = true;
    } else if (status === 'inactive') {
      query.isActive = false;
    }

    if (search && search.trim() !== '') {
      const regex = new RegExp(search.trim(), 'i');
      query.$or = [{ title: regex }, { destinationName: regex }, { overview: regex }];
    }

    const [packages, total] = await Promise.all([
      Package.find(query)
        .populate('destination', 'name slug')
        .sort({ order: 1, createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Package.countDocuments(query),
    ]);

    const totalPages = Math.ceil(total / limit) || 1;

    res.status(200).json({
      success: true,
      message: 'Admin packages retrieved successfully',
      data: {
        packages,
        pagination: {
          total,
          page,
          totalPages,
          limit,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/admin/packages/:id
 * @desc    Admin: Get single package by ID
 * @access  Private (Admin)
 */
const getAdminPackageById = async (req, res, next) => {
  try {
    const pkg = await Package.findById(req.params.id).populate('destination', 'name slug');

    if (!pkg) {
      return res.status(404).json({
        success: false,
        message: 'Package not found',
        data: null,
      });
    }

    res.status(200).json({
      success: true,
      data: {
        package: pkg,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   POST /api/admin/packages
 * @desc    Admin: Create new package
 * @access  Private (Admin)
 */
const createPackage = async (req, res, next) => {
  try {
    const slug = await generateUniqueSlug(Package, req.body.title, req.body.slug);

    let destinationName = req.body.destinationName || '';
    if (req.body.destination && !destinationName) {
      const dest = await Destination.findById(req.body.destination).select('name');
      if (dest) destinationName = dest.name;
    }

    const pkg = new Package({
      ...req.body,
      slug,
      destinationName,
    });

    await pkg.save();

    res.status(201).json({
      success: true,
      message: 'Tour package created successfully',
      data: {
        package: pkg,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PATCH /api/admin/packages/:id
 * @desc    Admin: Update package
 * @access  Private (Admin)
 */
const updatePackage = async (req, res, next) => {
  try {
    const pkg = await Package.findById(req.params.id);

    if (!pkg) {
      return res.status(404).json({
        success: false,
        message: 'Package not found',
        data: null,
      });
    }

    // Slug regeneration check
    if (req.body.title && req.body.title !== pkg.title && !req.body.slug) {
      pkg.slug = await generateUniqueSlug(Package, req.body.title, null, pkg._id);
    } else if (req.body.slug && req.body.slug !== pkg.slug) {
      pkg.slug = await generateUniqueSlug(Package, req.body.slug, req.body.slug, pkg._id);
    }

    // Destination name resolution
    if (req.body.destination && req.body.destination !== String(pkg.destination)) {
      const dest = await Destination.findById(req.body.destination).select('name');
      if (dest) req.body.destinationName = dest.name;
    }

    Object.assign(pkg, req.body);
    await pkg.save();

    res.status(200).json({
      success: true,
      message: 'Tour package updated successfully',
      data: {
        package: pkg,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PATCH /api/admin/packages/:id/toggle
 * @desc    Admin: Quick toggle (isActive, isFeatured)
 * @access  Private (Admin)
 */
const togglePackageField = async (req, res, next) => {
  try {
    const { field } = req.body;
    if (!['isActive', 'isFeatured'].includes(field)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid toggle field. Allowed: "isActive", "isFeatured"',
        data: null,
      });
    }

    const pkg = await Package.findById(req.params.id);
    if (!pkg) {
      return res.status(404).json({
        success: false,
        message: 'Package not found',
        data: null,
      });
    }

    pkg[field] = !pkg[field];
    await pkg.save();

    res.status(200).json({
      success: true,
      message: `Package ${field} updated to ${pkg[field]}`,
      data: {
        package: pkg,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PATCH /api/admin/packages/reorder
 * @desc    Admin: Reorder packages (array of { id, order })
 * @access  Private (Admin)
 */
const reorderPackages = async (req, res, next) => {
  try {
    const { items } = req.body;

    const bulkOps = items.map((item) => ({
      updateOne: {
        filter: { _id: item.id },
        update: { order: item.order },
      },
    }));

    await Package.bulkWrite(bulkOps);

    res.status(200).json({
      success: true,
      message: 'Packages reordered successfully',
      data: null,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   DELETE /api/admin/packages/:id
 * @desc    Admin: Soft delete by default; permanent delete with ?permanent=true only if already inactive
 * @access  Private (Admin)
 */
const deletePackage = async (req, res, next) => {
  try {
    const { id } = req.params;
    const isPermanent = req.query.permanent === 'true';

    const pkg = await Package.findById(id);

    if (!pkg) {
      return res.status(404).json({
        success: false,
        message: 'Package not found',
        data: null,
      });
    }

    if (isPermanent) {
      if (pkg.isActive) {
        return res.status(400).json({
          success: false,
          message: 'Package must be deactivated (inactive) before permanent deletion',
          data: null,
        });
      }
      await Package.findByIdAndDelete(id);
      return res.status(200).json({
        success: true,
        message: 'Package permanently deleted',
        data: null,
      });
    }

    // Default: Soft delete
    pkg.isActive = false;
    await pkg.save();

    res.status(200).json({
      success: true,
      message: 'Package deactivated (soft deleted)',
      data: {
        package: pkg,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getPublicPackages,
  getPublicPackageBySlug,
  getAdminPackages,
  getAdminPackageById,
  createPackage,
  updatePackage,
  togglePackageField,
  reorderPackages,
  deletePackage,
};

