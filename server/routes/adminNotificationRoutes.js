const express = require('express');
const router = express.Router();
const {
  VAPID_PUBLIC_KEY,
  saveSubscription,
  removeSubscription,
  sendLeadPushNotification,
} = require('../utils/pushNotificationService');

/**
 * @route   GET /api/admin/notifications/vapid-public-key
 * @desc    Get the public VAPID key for web push subscription
 * @access  Private (Admin)
 */
router.get('/vapid-public-key', (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      publicKey: VAPID_PUBLIC_KEY,
    },
  });
});

/**
 * @route   POST /api/admin/notifications/subscribe
 * @desc    Register a browser PushSubscription for the logged-in admin
 * @access  Private (Admin)
 */
router.post('/subscribe', async (req, res, next) => {
  try {
    const { subscription } = req.body;
    if (!subscription || !subscription.endpoint) {
      return res.status(400).json({
        success: false,
        message: 'Push subscription payload is required',
      });
    }

    const adminId = req.admin ? req.admin._id : null;
    const userAgent = req.headers['user-agent'] || '';

    const saved = await saveSubscription(subscription, adminId, userAgent);

    res.status(200).json({
      success: true,
      message: 'Chrome push notifications enabled successfully!',
      data: { id: saved._id },
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   POST /api/admin/notifications/unsubscribe
 * @desc    Unsubscribe a browser PushSubscription
 * @access  Private (Admin)
 */
router.post('/unsubscribe', async (req, res, next) => {
  try {
    const { endpoint } = req.body;
    if (endpoint) {
      await removeSubscription(endpoint);
    }
    res.status(200).json({
      success: true,
      message: 'Unsubscribed from push notifications',
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   POST /api/admin/notifications/test
 * @desc    Send a test push notification to verify Chrome integration
 * @access  Private (Admin)
 */
router.post('/test', async (req, res, next) => {
  try {
    const mockInquiry = {
      _id: 'test-' + Date.now(),
      name: 'Test Traveler (Ayush)',
      destination: 'Maldives Luxury Villa & Flights',
      phone: '+91 98765 43210',
    };

    const result = await sendLeadPushNotification(mockInquiry);

    res.status(200).json({
      success: true,
      message: 'Test notification triggered! Check your desktop/Chrome corner.',
      data: result,
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;

