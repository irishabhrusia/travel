// YTC Travel - Service Worker for Web Push & Desktop Notifications

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

// Push Event: Received when server triggers webpush (even if browser tab is closed)
self.addEventListener('push', (event) => {
  let data = {};
  if (event.data) {
    try {
      data = event.data.json();
    } catch (_) {
      data = { title: 'New Travel Lead!', body: event.data.text() };
    }
  }

  const title = data.title || '🚀 New Travel Lead!';
  const options = {
    body: data.body || 'A new travel booking inquiry has just been submitted on your website.',
    icon: data.icon || '/icon.png',
    badge: data.badge || '/icon.png',
    tag: 'ytc-lead-' + (data.inquiryId || Date.now()),
    renotify: true,
    requireInteraction: true, // Stays visible until the user clicks or dismisses
    data: {
      url: data.url || '/ytc-admin/inquiries',
      inquiryId: data.inquiryId,
    },
    actions: [
      { action: 'open_inquiries', title: '👁️ View Lead' },
      { action: 'close', title: 'Dismiss' },
    ],
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

// Notification Click Handler: Focuses open admin tab or opens /ytc-admin/inquiries
self.addEventListener('notificationclick', (event) => {
  event.notification.close();

  if (event.action === 'close') {
    return;
  }

  const targetUrl = event.notification.data?.url || '/ytc-admin/inquiries';

  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      // If an admin tab is already open, focus it and navigate
      for (const client of clientList) {
        if (client.url.includes('/ytc-admin') && 'focus' in client) {
          if ('navigate' in client) {
            client.navigate(targetUrl);
          }
          return client.focus();
        }
      }
      // If no admin window is open, open a new window
      if (self.clients.openWindow) {
        return self.clients.openWindow(targetUrl);
      }
    })
  );
});

