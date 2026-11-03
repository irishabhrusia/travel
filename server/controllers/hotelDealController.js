const HotelDeal = require('../models/HotelDeal');
const {
  hotelDealCreateSchema,
  hotelDealUpdateSchema,
  hotelDealToggleSchema,
  reorderSchema,
} = require('../utils/validators');

/**
 * Public: Get all active hotel & flight deals
 * Expired deals (validTill in past) are filtered out automatically
 * GET /api/hotel-deals
 */
exports.getPublicHotelDeals = async (req, res, next) => {
  try {
    const now = new Date();
    const filter = {
      isActive: true,
      $or: [{ validTill: null }, { validTill: { $exists: false } }, { validTill: { $gte: now } }],
    };

    if (req.query.type && ['hotel', 'flight'].includes(req.query.type)) {
      filter.dealType = req.query.type;
    }

    const deals = await HotelDeal.find(filter).sort({ order: 1, createdAt: 1 }).lean();

    return res.status(200).json({
      success: true,
      count: deals.length,
      data: { deals },
    });
  } catch (err) {
    return next(err);
  }
};

/**
 * Admin: Get all hotel and flight deals (live and draft)
 * GET /api/admin/hotel-deals
 */
exports.getAdminHotelDeals = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.type && ['hotel', 'flight'].includes(req.query.type)) {
      filter.dealType = req.query.type;
    }

    const rawDeals = await HotelDeal.find(filter).sort({ order: 1, createdAt: 1 }).lean();
    const now = new Date();

    const deals = rawDeals.map((d) => ({
      ...d,
      isExpired: Boolean(d.validTill && new Date(d.validTill) < now),
    }));

    return res.status(200).json({
      success: true,
      count: deals.length,
      data: { deals },
    });
  } catch (err) {
    return next(err);
  }
};

/**
 * Admin: Get deal by ID
 * GET /api/admin/hotel-deals/:id
 */
exports.getAdminHotelDealById = async (req, res, next) => {
  try {
    const deal = await HotelDeal.findById(req.params.id);
    if (!deal) {
      return res.status(404).json({
        success: false,
        message: 'Deal not found',
      });
    }

    const obj = deal.toObject();
    obj.isExpired = Boolean(obj.validTill && new Date(obj.validTill) < new Date());

    return res.status(200).json({
      success: true,
      data: { deal: obj },
    });
  } catch (err) {
    return next(err);
  }
};

/**
 * Admin: Create a new hotel or flight deal
 * POST /api/admin/hotel-deals
 */
exports.createAdminHotelDeal = async (req, res, next) => {
  try {
    // Default dealType to 'hotel' if omitted
    if (!req.body.dealType) {
      req.body.dealType = 'hotel';
    }

    const parsed = hotelDealCreateSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        message: parsed.error.issues[0]?.message || 'Validation failed',
        errors: parsed.error.issues,
      });
    }

    if (parsed.data.order === undefined || parsed.data.order === 0) {
      const highest = await HotelDeal.findOne({ dealType: parsed.data.dealType })
        .sort({ order: -1 })
        .select('order')
        .lean();
      parsed.data.order = highest && typeof highest.order === 'number' ? highest.order + 1 : 1;
    }

    if (parsed.data.dealType === 'flight' && (!parsed.data.name || !parsed.data.name.trim())) {
      parsed.data.name = `${parsed.data.fromCity} to ${parsed.data.toCity} (${parsed.data.airline || 'Special Fare'})`;
    }

    const deal = await HotelDeal.create(parsed.data);

    return res.status(201).json({
      success: true,
      message: `${deal.dealType === 'flight' ? 'Flight' : 'Hotel'} deal created successfully`,
      data: { deal },
    });
  } catch (err) {
    return next(err);
  }
};

/**
 * Admin: Update hotel or flight deal
 * PUT /api/admin/hotel-deals/:id
 */
exports.updateAdminHotelDeal = async (req, res, next) => {
  try {
    const parsed = hotelDealUpdateSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        message: parsed.error.issues[0]?.message || 'Validation failed',
        errors: parsed.error.issues,
      });
    }

    const deal = await HotelDeal.findByIdAndUpdate(req.params.id, parsed.data, {
      new: true,
      runValidators: true,
    });

    if (!deal) {
      return res.status(404).json({
        success: false,
        message: 'Deal not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Deal updated successfully',
      data: { deal },
    });
  } catch (err) {
    return next(err);
  }
};

/**
 * Admin: Duplicate deal as draft
 * POST /api/admin/hotel-deals/:id/duplicate
 */
exports.duplicateAdminHotelDeal = async (req, res, next) => {
  try {
    const sourceDeal = await HotelDeal.findById(req.params.id).lean();
    if (!sourceDeal) {
      return res.status(404).json({
        success: false,
        message: 'Source deal not found',
      });
    }

    const highest = await HotelDeal.findOne({ dealType: sourceDeal.dealType })
      .sort({ order: -1 })
      .select('order')
      .lean();
    const nextOrder = highest && typeof highest.order === 'number' ? highest.order + 1 : 1;

    delete sourceDeal._id;
    delete sourceDeal.id;
    delete sourceDeal.createdAt;
    delete sourceDeal.updatedAt;

    const copyName = `Copy of ${sourceDeal.name}`;
    const copySlug = `${sourceDeal.slug || 'deal'}-copy-${Date.now().toString().slice(-4)}`;

    const newDeal = await HotelDeal.create({
      ...sourceDeal,
      name: copyName,
      slug: copySlug,
      isActive: false, // Clone as draft
      order: nextOrder,
    });

    return res.status(201).json({
      success: true,
      message: `Duplicated "${sourceDeal.name}" as draft`,
      data: { deal: newDeal },
    });
  } catch (err) {
    return next(err);
  }
};

/**
 * Admin: Toggle deal active/draft status
 * PATCH /api/admin/hotel-deals/:id/toggle
 */
exports.toggleAdminHotelDeal = async (req, res, next) => {
  try {
    const parsed = hotelDealToggleSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        message: parsed.error.issues[0]?.message || 'Validation failed',
      });
    }

    const deal = await HotelDeal.findById(req.params.id);
    if (!deal) {
      return res.status(404).json({
        success: false,
        message: 'Deal not found',
      });
    }

    if (parsed.data.isActive !== undefined) {
      deal.isActive = parsed.data.isActive;
    }

    await deal.save();

    return res.status(200).json({
      success: true,
      message: 'Deal status updated',
      data: { deal },
    });
  } catch (err) {
    return next(err);
  }
};

/**
 * Admin: Reorder hotel deals
 * POST /api/admin/hotel-deals/reorder
 */
exports.reorderAdminHotelDeals = async (req, res, next) => {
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
      await HotelDeal.bulkWrite(bulkOps);
    }

    const deals = await HotelDeal.find().sort({ order: 1, createdAt: 1 }).lean();

    return res.status(200).json({
      success: true,
      message: 'Deals reordered successfully',
      data: { deals },
    });
  } catch (err) {
    return next(err);
  }
};

/**
 * Admin: Delete hotel deal (soft unlist or permanent delete)
 * DELETE /api/admin/hotel-deals/:id
 */
exports.deleteAdminHotelDeal = async (req, res, next) => {
  try {
    const deal = await HotelDeal.findById(req.params.id);
    if (!deal) {
      return res.status(404).json({
        success: false,
        message: 'Deal not found',
      });
    }

    const isPermanent = req.query.permanent === 'true' || req.body?.permanent === true;

    if (isPermanent) {
      if (deal.isActive) {
        return res.status(400).json({
          success: false,
          message: 'Active deals cannot be permanently deleted. Please unpublish (move to draft) first.',
        });
      }

      await HotelDeal.findByIdAndDelete(req.params.id);
      return res.status(200).json({
        success: true,
        message: `Permanently removed "${deal.name}"`,
        data: { id: req.params.id, permanent: true },
      });
    }

    // Soft delete / Move to Draft
    deal.isActive = false;
    await deal.save();

    return res.status(200).json({
      success: true,
      message: `Deal "${deal.name}" moved to draft (unlisted from site)`,
      data: { deal, permanent: false },
    });
  } catch (err) {
    return next(err);
  }
};
