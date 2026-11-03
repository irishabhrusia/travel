const Destination = require('../models/Destination');
const Package = require('../models/Package');
const { generateUniqueSlug } = require('../utils/slugify');

/**
 * @route   GET /api/destinations
 * @desc    Public: Get active destinations (category, famous, search, limit)
 * @access  Public
 */
const getPublicDestinations = async (req, res, next) => {
  try {
    const { category, famous, search, limit } = req.query;

    const query = { isActive: true };

    if (category && (category === 'india' || category === 'foreign')) {
      query.category = category;
    }

    if (famous === 'true' || req.query.featured === 'true') {
      query.isFamous = true;
    }

    if (search && search.trim() !== '') {
      const regex = new RegExp(search.trim(), 'i');
      query.$or = [
        { name: regex },
        { stateOrCountry: regex },
        { tagline: regex },
        { highlights: regex },
      ];
    }

    let cursor = Destination.find(query).sort({ order: 1, createdAt: -1 });

    if (limit) {
      cursor = cursor.limit(parseInt(limit, 10));
    }

    const destinations = await cursor.lean();

    res.status(200).json({
      success: true,
      message: 'Destinations retrieved successfully',
      data: {
        destinations,
        total: destinations.length,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/destinations/:slug
 * @desc    Public: Get single active destination by slug + its active packages
 * @access  Public
 */
const getPublicDestinationBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params;

    const destination = await Destination.findOne({ slug, isActive: true }).lean();

    if (!destination) {
      return res.status(404).json({
        success: false,
        message: `Destination not found with slug: ${slug}`,
        data: null,
      });
    }

    // Attach active packages linked to this destination
    const packages = await Package.find({
      $or: [{ destination: destination._id }, { destinationName: destination.name }],
      isActive: true,
    })
      .sort({ order: 1, createdAt: -1 })
      .lean();

    destination.packages = packages;

    res.status(200).json({
      success: true,
      message: 'Destination details retrieved successfully',
      data: {
        destination,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/admin/destinations
 * @desc    Admin: Get paginated, filtered, searchable destinations
 * @access  Private (Admin)
 */
const getAdminDestinations = async (req, res, next) => {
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
      query.$or = [{ name: regex }, { stateOrCountry: regex }, { tagline: regex }];
    }

    const [destinations, total] = await Promise.all([
      Destination.find(query).sort({ order: 1, createdAt: -1 }).skip(skip).limit(limit).lean(),
      Destination.countDocuments(query),
    ]);

    const totalPages = Math.ceil(total / limit) || 1;

    res.status(200).json({
      success: true,
      message: 'Admin destinations retrieved successfully',
      data: {
        destinations,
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
 * @route   GET /api/admin/destinations/:id
 * @desc    Admin: Get single destination by ID
 * @access  Private (Admin)
 */
const getAdminDestinationById = async (req, res, next) => {
  try {
    const destination = await Destination.findById(req.params.id);

    if (!destination) {
      return res.status(404).json({
        success: false,
        message: 'Destination not found',
        data: null,
      });
    }

    res.status(200).json({
      success: true,
      data: {
        destination,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   POST /api/admin/destinations
 * @desc    Admin: Create new destination
 * @access  Private (Admin)
 */
const createDestination = async (req, res, next) => {
  try {
    const slug = await generateUniqueSlug(Destination, req.body.name, req.body.slug);

    const destination = new Destination({
      ...req.body,
      slug,
    });

    await destination.save();

    res.status(201).json({
      success: true,
      message: 'Destination created successfully',
      data: {
        destination,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PATCH /api/admin/destinations/:id
 * @desc    Admin: Update destination
 * @access  Private (Admin)
 */
const updateDestination = async (req, res, next) => {
  try {
    const destination = await Destination.findById(req.params.id);

    if (!destination) {
      return res.status(404).json({
        success: false,
        message: 'Destination not found',
        data: null,
      });
    }

    const oldName = destination.name;

    // Check slug regeneration if title or custom slug changed
    if (req.body.name && req.body.name !== destination.name && !req.body.slug) {
      destination.slug = await generateUniqueSlug(Destination, req.body.name, null, destination._id);
    } else if (req.body.slug && req.body.slug !== destination.slug) {
      destination.slug = await generateUniqueSlug(Destination, req.body.slug, req.body.slug, destination._id);
    }

    Object.assign(destination, req.body);
    await destination.save();

    // If destination was renamed, update linked packages destinationName without breaking them
    if (req.body.name && req.body.name !== oldName) {
      await Package.updateMany(
        { destination: destination._id },
        { destinationName: destination.name }
      );
    }

    res.status(200).json({
      success: true,
      message: 'Destination updated successfully',
      data: {
        destination,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PATCH /api/admin/destinations/:id/toggle
 * @desc    Admin: Quick toggle (isActive, isFamous)
 * @access  Private (Admin)
 */
const toggleDestinationField = async (req, res, next) => {
  try {
    const { field } = req.body;
    if (!['isActive', 'isFamous'].includes(field)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid toggle field. Allowed: "isActive", "isFamous"',
        data: null,
      });
    }

    const destination = await Destination.findById(req.params.id);
    if (!destination) {
      return res.status(404).json({
        success: false,
        message: 'Destination not found',
        data: null,
      });
    }

    destination[field] = !destination[field];
    await destination.save();

    res.status(200).json({
      success: true,
      message: `Destination ${field} updated to ${destination[field]}`,
      data: {
        destination,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PATCH /api/admin/destinations/reorder
 * @desc    Admin: Reorder destinations (array of { id, order })
 * @access  Private (Admin)
 */
const reorderDestinations = async (req, res, next) => {
  try {
    const { items } = req.body;

    const bulkOps = items.map((item) => ({
      updateOne: {
        filter: { _id: item.id },
        update: { order: item.order },
      },
    }));

    await Destination.bulkWrite(bulkOps);

    res.status(200).json({
      success: true,
      message: 'Destinations reordered successfully',
      data: null,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   DELETE /api/admin/destinations/:id
 * @desc    Admin: Soft delete by default; permanent delete with ?permanent=true only if already inactive
 * @access  Private (Admin)
 */
const deleteDestination = async (req, res, next) => {
  try {
    const { id } = req.params;
    const isPermanent = req.query.permanent === 'true';

    const destination = await Destination.findById(id);

    if (!destination) {
      return res.status(404).json({
        success: false,
        message: 'Destination not found',
        data: null,
      });
    }

    if (isPermanent) {
      if (destination.isActive) {
        return res.status(400).json({
          success: false,
          message: 'Destination must be deactivated (inactive) before permanent deletion',
          data: null,
        });
      }
      await Destination.findByIdAndDelete(id);
      return res.status(200).json({
        success: true,
        message: 'Destination permanently deleted',
        data: null,
      });
    }

    // Default: Soft delete
    destination.isActive = false;
    await destination.save();

    res.status(200).json({
      success: true,
      message: 'Destination deactivated (soft deleted)',
      data: {
        destination,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getPublicDestinations,
  getPublicDestinationBySlug,
  getAdminDestinations,
  getAdminDestinationById,
  createDestination,
  updateDestination,
  toggleDestinationField,
  reorderDestinations,
  deleteDestination,
};

