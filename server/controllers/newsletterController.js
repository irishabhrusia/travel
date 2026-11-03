const Subscriber = require('../models/Subscriber');
const { subscriberCreateSchema } = require('../utils/validators');

/**
 * Public: Subscribe to newsletter
 * POST /api/newsletter/subscribe
 */
exports.subscribe = async (req, res, next) => {
  try {
    const parsed = subscriberCreateSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        message: parsed.error.issues[0]?.message || 'Please enter a valid email address',
      });
    }

    // Honeypot bot protection
    if (parsed.data.website_url) {
      // Return fake success for bot
      return res.status(200).json({
        success: true,
        message: 'Thank you for subscribing to our newsletter!',
      });
    }

    const email = parsed.data.email.toLowerCase();
    let subscriber = await Subscriber.findOne({ email });

    if (subscriber) {
      if (subscriber.status === 'unsubscribed') {
        subscriber.status = 'active';
        subscriber.subscribedAt = new Date();
        await subscriber.save();
        return res.status(200).json({
          success: true,
          message: 'Welcome back! Your newsletter subscription has been reactivated.',
          data: { subscriber },
        });
      }

      return res.status(200).json({
        success: true,
        message: 'You are already subscribed to our newsletter!',
        data: { subscriber },
      });
    }

    subscriber = await Subscriber.create({
      email,
      source: parsed.data.source || 'footer',
      status: 'active',
      subscribedAt: new Date(),
    });

    return res.status(201).json({
      success: true,
      message: 'Thank you for subscribing to our newsletter!',
      data: { subscriber },
    });
  } catch (err) {
    return next(err);
  }
};

/**
 * Admin: Get all subscribers
 * GET /api/admin/newsletter
 */
exports.getAdminSubscribers = async (req, res, next) => {
  try {
    const subscribers = await Subscriber.find().sort({ subscribedAt: -1, createdAt: -1 }).lean();

    return res.status(200).json({
      success: true,
      count: subscribers.length,
      data: { subscribers },
    });
  } catch (err) {
    return next(err);
  }
};

/**
 * Admin: Toggle subscriber status
 * PATCH /api/admin/newsletter/:id
 */
exports.toggleAdminSubscriber = async (req, res, next) => {
  try {
    const subscriber = await Subscriber.findById(req.params.id);
    if (!subscriber) {
      return res.status(404).json({
        success: false,
        message: 'Subscriber not found',
      });
    }

    subscriber.status = subscriber.status === 'active' ? 'unsubscribed' : 'active';
    await subscriber.save();

    return res.status(200).json({
      success: true,
      message: `Subscriber status changed to ${subscriber.status}`,
      data: { subscriber },
    });
  } catch (err) {
    return next(err);
  }
};

/**
 * Admin: Delete subscriber
 * DELETE /api/admin/newsletter/:id
 */
exports.deleteAdminSubscriber = async (req, res, next) => {
  try {
    const subscriber = await Subscriber.findByIdAndDelete(req.params.id);
    if (!subscriber) {
      return res.status(404).json({
        success: false,
        message: 'Subscriber not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Subscriber removed successfully',
      data: { id: req.params.id },
    });
  } catch (err) {
    return next(err);
  }
};

/**
 * Admin: Export subscribers as CSV
 * GET /api/admin/newsletter/export
 */
exports.exportAdminSubscribersCSV = async (req, res, next) => {
  try {
    const subscribers = await Subscriber.find().sort({ subscribedAt: -1 }).lean();

    const headers = ['ID', 'Email', 'Status', 'Source', 'Subscribed At'];
    const rows = subscribers.map((s) => [
      s._id.toString(),
      `"${s.email}"`,
      s.status,
      s.source || 'footer',
      s.subscribedAt ? new Date(s.subscribedAt).toISOString() : '',
    ]);

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename=subscribers_${new Date().toISOString().slice(0, 10)}.csv`
    );

    return res.status(200).send(csvContent);
  } catch (err) {
    return next(err);
  }
};

