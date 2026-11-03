const webpush = require('web-push');
const PushSubscription = require('../models/PushSubscription');

// VAPID Configuration
const VAPID_PUBLIC_KEY =
  process.env.VAPID_PUBLIC_KEY ||
  'BGzZi_BqqeHH4mWCNM0844qyV-ah9B9UJ-qsCrQUwewJ6j6Smo1xmx7U7uO_bW6ASKlcYyAwDUGXZyjZ1zG2Qxs';
const VAPID_PRIVATE_KEY =
  process.env.VAPID_PRIVATE_KEY || 'Xg7yQ6Pe83phx15tKYNUf6Zc4U54wuh5oA1cDiX3Skk';
const VAPID_SUBJECT = process.env.VAPID_SUBJECT || 'mailto:admin@yougotravel.com';

try {
  webpush.setVapidDetails(VAPID_SUBJECT, VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY);
} catch (err) {
  console.warn('⚠️ WebPush VAPID setup warning:', err.message);
}

/**
 * Save or update a push subscription from an admin browser
 */
async function saveSubscription(subscription, adminId = null, userAgent = '') {
  if (!subscription || !subscription.endpoint || !subscription.keys) {
    throw new Error('Invalid push subscription format');
  }

  const { endpoint, expirationTime, keys } = subscription;

  const result = await PushSubscription.findOneAndUpdate(
    { endpoint },
    {
      endpoint,
      expirationTime,
      keys: {
        p256dh: keys.p256dh,
        auth: keys.auth,
      },
      adminId,
      userAgent,
    },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  return result;
}

/**
 * Remove an existing subscription (e.g. on user logout / disable alerts)
 */
async function removeSubscription(endpoint) {
  if (!endpoint) return null;
  return PushSubscription.deleteOne({ endpoint });
}

/**
 * Broadcast a new lead notification to all subscribed admin devices
 */
async function sendLeadPushNotification(inquiry) {
  try {
    const subscriptions = await PushSubscription.find({});
    if (!subscriptions || subscriptions.length === 0) {
      return { success: true, sent: 0 };
    }

    const customerName = inquiry.name || 'A customer';
    const destination = inquiry.destination || inquiry.packageTitle || 'a custom trip';
    const phone = inquiry.phone || '';

    const payload = JSON.stringify({
      title: '🚀 New Travel Lead!',
      body: `${customerName} inquired about ${destination}${phone ? ` • ${phone}` : ''}`,
      url: '/ytc-admin/inquiries',
      icon: '/icon.png',
      badge: '/icon.png',
      inquiryId: inquiry._id,
      timestamp: Date.now(),
    });

    const sendPromises = subscriptions.map(async (sub) => {
      const pushConfig = {
        endpoint: sub.endpoint,
        expirationTime: sub.expirationTime,
        keys: {
          p256dh: sub.keys.p256dh,
          auth: sub.keys.auth,
        },
      };

      try {
        await webpush.sendNotification(pushConfig, payload);
      } catch (err) {
        // HTTP 404 or 410 means the subscription has expired or unsubscribed
        if (err.statusCode === 404 || err.statusCode === 410) {
          console.log(`🧹 Removing expired push subscription for endpoint: ${sub.endpoint.slice(0, 30)}...`);
          await PushSubscription.deleteOne({ _id: sub._id }).catch(() => {});
        } else {
          console.warn('⚠️ Push notification dispatch error:', err.message);
        }
      }
    });

    await Promise.allSettled(sendPromises);
    return { success: true, sent: subscriptions.length };
  } catch (err) {
    console.error('Push broadcast error:', err);
    return { success: false, error: err.message };
  }
}

module.exports = {
  VAPID_PUBLIC_KEY,
  saveSubscription,
  removeSubscription,
  sendLeadPushNotification,
};

