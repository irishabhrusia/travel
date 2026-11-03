const Cab = require('../models/Cab');
const { cabCreateSchema, cabUpdateSchema, cabToggleSchema, reorderSchema } = require('../utils/validators');

/**
 * Public: Get all active cabs
 * GET /api/cabs
 */
exports.getPublicCabs = async (req, res, next) => {
  try {
    const filter = { isActive: true };
    const cabs = await Cab.find(filter).sort({ order: 1, createdAt: 1 }).lean();

    return res.status(200).json({
      success: true,
      count: cabs.length,
      data: { cabs },
    });
  } catch (err) {
    return next(err);
  }
};

/**
 * Admin: Get all cabs (active and inactive)
 * GET /api/admin/cabs
 */
exports.getAdminCabs = async (req, res, next) => {
  try {
    const cabs = await Cab.find().sort({ order: 1, createdAt: 1 }).lean();

    return res.status(200).json({
      success: true,
      count: cabs.length,
      data: { cabs },
    });
  } catch (err) {
    return next(err);
  }
};

/**
 * Admin: Get a single cab by ID
 * GET /api/admin/cabs/:id
 */
exports.getAdminCabById = async (req, res, next) => {
  try {
    const cab = await Cab.findById(req.params.id);
    if (!cab) {
      return res.status(404).json({
        success: false,
        message: 'Cab not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: { cab },
    });
  } catch (err) {
    return next(err);
  }
};

/**
 * Admin: Create a new cab
 * POST /api/admin/cabs
 */
exports.createAdminCab = async (req, res, next) => {
  try {
    const parsed = cabCreateSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        message: parsed.error.issues[0]?.message || 'Validation failed',
        errors: parsed.error.issues,
      });
    }

    // Auto calculate order if not specified
    if (parsed.data.order === undefined || parsed.data.order === 0) {
      const highest = await Cab.findOne().sort({ order: -1 }).select('order').lean();
      parsed.data.order = highest && typeof highest.order === 'number' ? highest.order + 1 : 1;
    }

    const cab = await Cab.create(parsed.data);

    return res.status(201).json({
      success: true,
      message: 'Cab added to fleet successfully',
      data: { cab },
    });
  } catch (err) {
    return next(err);
  }
};

/**
 * Admin: Update an existing cab
 * PUT /api/admin/cabs/:id
 */
exports.updateAdminCab = async (req, res, next) => {
  try {
    const parsed = cabUpdateSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        message: parsed.error.issues[0]?.message || 'Validation failed',
        errors: parsed.error.issues,
      });
    }

    const cab = await Cab.findByIdAndUpdate(req.params.id, parsed.data, {
      new: true,
      runValidators: true,
    });

    if (!cab) {
      return res.status(404).json({
        success: false,
        message: 'Cab not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Cab details updated successfully',
      data: { cab },
    });
  } catch (err) {
    return next(err);
  }
};

/**
 * Admin: Toggle cab availability / active status
 * PATCH /api/admin/cabs/:id/toggle
 */
exports.toggleAdminCab = async (req, res, next) => {
  try {
    const parsed = cabToggleSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        message: parsed.error.issues[0]?.message || 'Validation failed',
      });
    }

    const cab = await Cab.findById(req.params.id);
    if (!cab) {
      return res.status(404).json({
        success: false,
        message: 'Cab not found',
      });
    }

    if (parsed.data.isAvailable !== undefined) {
      cab.isAvailable = parsed.data.isAvailable;
    }
    if (parsed.data.isActive !== undefined) {
      cab.isActive = parsed.data.isActive;
    }

    await cab.save();

    return res.status(200).json({
      success: true,
      message: 'Cab status updated',
      data: { cab },
    });
  } catch (err) {
    return next(err);
  }
};

/**
 * Admin: Reorder cabs
 * POST /api/admin/cabs/reorder
 */
exports.reorderAdminCabs = async (req, res, next) => {
  try {
    const parsed = reorderSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        message: parsed.error.issues[0]?.message || 'Invalid reorder array',
      });
    }

    const items = parsed.data.items;
    const bulkOps = items.map((item) => ({
      updateOne: {
        filter: { _id: item.id },
        update: { $set: { order: item.order } },
      },
    }));

    if (bulkOps.length > 0) {
      await Cab.bulkWrite(bulkOps);
    }

    const cabs = await Cab.find().sort({ order: 1, createdAt: 1 }).lean();

    return res.status(200).json({
      success: true,
      message: 'Cab fleet reordered successfully',
      data: { cabs },
    });
  } catch (err) {
    return next(err);
  }
};

/**
 * Admin: Duplicate a cab as draft
 * POST /api/admin/cabs/:id/duplicate
 */
exports.duplicateAdminCab = async (req, res, next) => {
  try {
    const sourceCab = await Cab.findById(req.params.id).lean();
    if (!sourceCab) {
      return res.status(404).json({
        success: false,
        message: 'Source cab not found',
      });
    }

    const highest = await Cab.findOne().sort({ order: -1 }).select('order').lean();
    const nextOrder = highest && typeof highest.order === 'number' ? highest.order + 1 : 1;

    delete sourceCab._id;
    delete sourceCab.id;
    delete sourceCab.createdAt;
    delete sourceCab.updatedAt;

    const copyName = `Copy of ${sourceCab.name}`;
    const copySlug = `${sourceCab.slug || 'cab'}-copy-${Date.now().toString().slice(-4)}`;

    const newCab = await Cab.create({
      ...sourceCab,
      name: copyName,
      slug: copySlug,
      isActive: false, // Save as draft
      isAvailable: false,
      order: nextOrder,
    });

    return res.status(201).json({
      success: true,
      message: `Duplicated "${sourceCab.name}" as draft`,
      data: { cab: newCab },
    });
  } catch (err) {
    return next(err);
  }
};

/**
 * Admin: Delete a cab (soft delete or permanent delete)
 * DELETE /api/admin/cabs/:id
 */
exports.deleteAdminCab = async (req, res, next) => {
  try {
    const cab = await Cab.findById(req.params.id);
    if (!cab) {
      return res.status(404).json({
        success: false,
        message: 'Cab not found',
      });
    }

    const isPermanent = req.query.permanent === 'true' || req.body?.permanent === true;

    if (isPermanent) {
      if (cab.isActive) {
        return res.status(400).json({
          success: false,
          message: 'Active vehicles cannot be permanently deleted. Please move to draft (deactivate) first.',
        });
      }

      await Cab.findByIdAndDelete(req.params.id);
      return res.status(200).json({
        success: true,
        message: `Permanently removed "${cab.name}" from fleet`,
        data: { id: req.params.id, permanent: true },
      });
    }

    // Soft delete / Move to Draft
    cab.isActive = false;
    cab.isAvailable = false;
    await cab.save();

    return res.status(200).json({
      success: true,
      message: `Vehicle "${cab.name}" moved to draft (unlisted from site)`,
      data: { cab, permanent: false },
    });
  } catch (err) {
    return next(err);
  }
};

