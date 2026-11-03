const CabType = require('../models/CabType');
const Cab = require('../models/Cab');
const { cabTypeCreateSchema, cabTypeUpdateSchema, reorderSchema } = require('../utils/validators');

/**
 * Public: Get active cab types
 * GET /api/cab-types
 */
exports.getPublicCabTypes = async (req, res, next) => {
  try {
    const types = await CabType.find({ isActive: true }).sort({ order: 1, name: 1 }).lean();
    return res.status(200).json({
      success: true,
      count: types.length,
      data: { types, cabTypes: types },
    });
  } catch (err) {
    return next(err);
  }
};

/**
 * Admin: Get all cab types with vehicle usage counts
 * GET /api/admin/cab-types
 */
exports.getAdminCabTypes = async (req, res, next) => {
  try {
    const types = await CabType.find().sort({ order: 1, name: 1 }).lean();

    // Attach usage count for each type
    const enriched = await Promise.all(
      types.map(async (t) => {
        const usageCount = await Cab.countDocuments({
          $or: [{ cabTypeId: t._id }, { type: t.name }],
        });
        return {
          ...t,
          usageCount,
        };
      })
    );

    return res.status(200).json({
      success: true,
      count: enriched.length,
      data: { types: enriched, cabTypes: enriched },
    });
  } catch (err) {
    return next(err);
  }
};

/**
 * Admin: Create cab type
 * POST /api/admin/cab-types
 */
exports.createAdminCabType = async (req, res, next) => {
  try {
    const parsed = cabTypeCreateSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        message: parsed.error.issues[0]?.message || 'Validation failed',
        errors: parsed.error.issues,
      });
    }

    const existing = await CabType.findOne({
      name: { $regex: new RegExp(`^${parsed.data.name}$`, 'i') },
    });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: `Cab type '${parsed.data.name}' already exists.`,
      });
    }

    if (parsed.data.order === undefined || parsed.data.order === 0) {
      const highest = await CabType.findOne().sort({ order: -1 }).select('order').lean();
      parsed.data.order = highest && typeof highest.order === 'number' ? highest.order + 1 : 1;
    }

    const cabType = await CabType.create(parsed.data);

    return res.status(201).json({
      success: true,
      message: 'Cab type created successfully',
      data: { cabType },
    });
  } catch (err) {
    return next(err);
  }
};

/**
 * Admin: Update cab type
 * PUT /api/admin/cab-types/:id
 */
exports.updateAdminCabType = async (req, res, next) => {
  try {
    const parsed = cabTypeUpdateSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        message: parsed.error.issues[0]?.message || 'Validation failed',
        errors: parsed.error.issues,
      });
    }

    const cabType = await CabType.findById(req.params.id);
    if (!cabType) {
      return res.status(404).json({
        success: false,
        message: 'Cab type not found',
      });
    }

    // If name is changed, check uniqueness and update existing cabs using the old name
    const oldName = cabType.name;
    if (parsed.data.name && parsed.data.name.toLowerCase() !== oldName.toLowerCase()) {
      const existing = await CabType.findOne({
        _id: { $ne: cabType._id },
        name: { $regex: new RegExp(`^${parsed.data.name}$`, 'i') },
      });
      if (existing) {
        return res.status(400).json({
          success: false,
          message: `Cab type '${parsed.data.name}' already exists.`,
        });
      }
    }

    Object.assign(cabType, parsed.data);
    await cabType.save();

    // If name was updated, propagate to cabs with old type name
    if (parsed.data.name && parsed.data.name !== oldName) {
      await Cab.updateMany(
        { $or: [{ cabTypeId: cabType._id }, { type: oldName }] },
        { $set: { type: parsed.data.name, cabTypeId: cabType._id } }
      );
    }

    return res.status(200).json({
      success: true,
      message: 'Cab type updated successfully',
      data: { cabType },
    });
  } catch (err) {
    return next(err);
  }
};

/**
 * Admin: Reorder cab types
 * POST /api/admin/cab-types/reorder
 */
exports.reorderAdminCabTypes = async (req, res, next) => {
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
      await CabType.bulkWrite(bulkOps);
    }

    const types = await CabType.find().sort({ order: 1, name: 1 }).lean();

    return res.status(200).json({
      success: true,
      message: 'Cab types reordered successfully',
      data: { types },
    });
  } catch (err) {
    return next(err);
  }
};

/**
 * Admin: Delete cab type
 * DELETE /api/admin/cab-types/:id
 */
exports.deleteAdminCabType = async (req, res, next) => {
  try {
    const cabType = await CabType.findById(req.params.id);
    if (!cabType) {
      return res.status(404).json({
        success: false,
        message: 'Cab type not found',
      });
    }

    // Safety constraint: Cannot delete if currently assigned to any cabs
    const inUseCount = await Cab.countDocuments({
      $or: [{ cabTypeId: cabType._id }, { type: cabType.name }],
    });

    if (inUseCount > 0) {
      return res.status(400).json({
        success: false,
        message: `Cannot delete cab type "${cabType.name}" because it is currently assigned to ${inUseCount} vehicle(s). Please reassign or delete those vehicles first, or deactivate this type instead.`,
        inUseCount,
      });
    }

    await CabType.findByIdAndDelete(req.params.id);

    return res.status(200).json({
      success: true,
      message: `Cab type "${cabType.name}" removed successfully`,
      data: { id: req.params.id },
    });
  } catch (err) {
    return next(err);
  }
};
