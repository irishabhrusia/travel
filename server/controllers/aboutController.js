const About = require('../models/About');
const { z } = require('zod');

// Schema for updating About Us content
const aboutUpdateSchema = z.object({
  headerTagline: z.string().trim().min(1, 'Tagline is required').optional(),
  headerTitle: z.string().trim().min(1, 'Title is required').optional(),
  headerDescription: z.string().trim().optional(),
  bannerImage: z.string().trim().min(1, 'Banner image URL is required').optional(),
  stats: z
    .array(
      z.object({
        label: z.string().trim().min(1, 'Stat label is required'),
        value: z.string().trim().min(1, 'Stat value is required'),
      })
    )
    .optional(),
  storyBadge: z.string().trim().optional(),
  storyHeading: z.string().trim().min(1, 'Story heading is required').optional(),
  storyParagraph1: z.string().trim().optional(),
  storyParagraph2: z.string().trim().optional(),
  storyImages: z.array(z.string().trim()).optional(),
  valuesBadge: z.string().trim().optional(),
  valuesHeading: z.string().trim().min(1, 'Values heading is required').optional(),
  valuesDescription: z.string().trim().optional(),
  values: z
    .array(
      z.object({
        icon: z.string().trim().default('Globe'),
        title: z.string().trim().min(1, 'Value title is required'),
        desc: z.string().trim().min(1, 'Value description is required'),
      })
    )
    .optional(),
  ctaBadge: z.string().trim().optional(),
  ctaTitle: z.string().trim().optional(),
  ctaDescription: z.string().trim().optional(),
  ctaPrimaryText: z.string().trim().optional(),
  ctaPrimaryLink: z.string().trim().optional(),
  ctaWhatsAppText: z.string().trim().optional(),
});

/**
 * @route   GET /api/about
 * @desc    Get public About Us content
 * @access  Public
 */
const getPublicAbout = async (req, res, next) => {
  try {
    const about = await About.getSingleton();
    res.status(200).json({
      success: true,
      message: 'About content retrieved successfully',
      data: { about },
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @route   GET /api/admin/about
 * @desc    Get About Us content for Admin editing
 * @access  Admin Only
 */
const getAdminAbout = async (req, res, next) => {
  try {
    const about = await About.getSingleton();
    res.status(200).json({
      success: true,
      message: 'About content retrieved successfully',
      data: { about },
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @route   PUT /api/admin/about
 * @desc    Update About Us content
 * @access  Admin Only
 */
const updateAdminAbout = async (req, res, next) => {
  try {
    const parsed = aboutUpdateSchema.parse(req.body);
    const about = await About.getSingleton();

    Object.assign(about, parsed);
    await about.save();

    res.status(200).json({
      success: true,
      message: 'About Us page updated successfully!',
      data: { about },
    });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        message: err.errors[0]?.message || 'Validation error',
        errors: err.errors,
      });
    }
    next(err);
  }
};

module.exports = {
  getPublicAbout,
  getAdminAbout,
  updateAdminAbout,
};

