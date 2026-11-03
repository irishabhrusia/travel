const Hero = require('../models/Hero');
const { heroUpdateSchema } = require('../utils/validators');

/**
 * Public: Get current active hero configuration
 * GET /api/hero
 */
exports.getPublicHero = async (req, res, next) => {
  try {
    const hero = await Hero.getSingleton();
    return res.status(200).json({
      success: true,
      data: { hero },
    });
  } catch (err) {
    return next(err);
  }
};

/**
 * Admin: Get hero configuration
 * GET /api/admin/hero
 */
exports.getAdminHero = async (req, res, next) => {
  try {
    const hero = await Hero.getSingleton();
    return res.status(200).json({
      success: true,
      data: { hero },
    });
  } catch (err) {
    return next(err);
  }
};

/**
 * Admin: Update hero configuration
 * PUT /api/admin/hero
 */
exports.updateAdminHero = async (req, res, next) => {
  try {
    const parsed = heroUpdateSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        message: parsed.error.issues[0]?.message || 'Validation failed',
        errors: parsed.error.issues,
      });
    }

    let hero = await Hero.getSingleton();
    Object.assign(hero, parsed.data);
    await hero.save();

    return res.status(200).json({
      success: true,
      message: 'Hero section updated successfully',
      data: { hero },
    });
  } catch (err) {
    return next(err);
  }
};

