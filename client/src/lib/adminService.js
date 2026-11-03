/**
 * Central Admin Service Layer
 * Every admin page talks ONLY to this service, providing a unified contract
 * whether the underlying module is connected to real Express/MongoDB API
 * or currently running against the in-memory mock store.
 */

import * as api from "@/lib/api";
import { adminMockStore, delay } from "@/data/adminMockData";

/**
 * Module-level mock toggles.
 * When a module is ready in the backend, simply switch its flag to `false`.
 */
export const MODULE_MOCK_CONFIG = {
  auth: false,          // Real API
  inquiries: false,     // Real API
  tours: false,         // Real API
  destinations: false,  // Real API
  videoReviews: false,  // Real API connected in Round 2
  cabs: false,          // Real API connected in Stage 2
  hero: false,          // Real API connected in Stage 3
  hotelDeals: false,    // Real API connected in Stage 4
  newsletter: false,    // Real API connected in Stage 5
  settings: false,      // Real API connected in Stage 1
};

// ============================================================================
// 1. AUTHENTICATION & SESSION (Real API)
// ============================================================================
export const authService = {
  login: async (credentials) => {
    return api.adminLogin(credentials);
  },
  logout: async () => {
    return api.adminLogout();
  },
  getMe: async () => {
    return api.getAdminMe();
  },
};

// ============================================================================
// 2. INQUIRIES & LEADS (Real API)
// ============================================================================
export const inquiryService = {
  getAll: async (params) => {
    return api.getAdminInquiries(params);
  },
  getById: async (id) => {
    return api.getAdminInquiryById(id);
  },
  update: async (id, data) => {
    return api.updateAdminInquiry(id, data);
  },
  delete: async (id) => {
    return api.deleteAdminInquiry(id);
  },
  getUnreadCount: async () => {
    return api.getAdminUnreadCount();
  },
  getExportCSVUrl: (params) => {
    return api.getAdminExportCSVUrl(params);
  },
  exportCSV: async (params = {}) => {
    return api.downloadAdminInquiriesCSV(params);
  },
};

// ============================================================================
// 3. TOURS & PACKAGES (Real API with fallback)
// ============================================================================
export const tourService = {
  getAll: async (params = {}) => {
    if (MODULE_MOCK_CONFIG.tours) {
      await delay();
      return { success: true, data: { packages: [], total: 0 } };
    }
    return api.getAdminPackages(params);
  },
  getById: async (id) => {
    return api.getAdminPackageById(id);
  },
  create: async (payload) => {
    return api.createAdminPackage(payload);
  },
  update: async (id, payload) => {
    return api.updateAdminPackage(id, payload);
  },
  delete: async (id, permanent = false) => {
    return api.deleteAdminPackage(id, permanent);
  },
  toggle: async (id, field, value) => {
    return api.toggleAdminPackage(id, field, value);
  },
  reorder: async (reorderList) => {
    return api.reorderAdminPackages(reorderList);
  },
};

// ============================================================================
// 4. DESTINATIONS (Real API with fallback)
// ============================================================================
export const destinationService = {
  getAll: async (params = {}) => {
    if (MODULE_MOCK_CONFIG.destinations) {
      await delay();
      return { success: true, data: { destinations: [], total: 0 } };
    }
    return api.getAdminDestinations(params);
  },
  getById: async (id) => {
    return api.getAdminDestinationById(id);
  },
  create: async (payload) => {
    return api.createAdminDestination(payload);
  },
  update: async (id, payload) => {
    return api.updateAdminDestination(id, payload);
  },
  delete: async (id, permanent = false) => {
    return api.deleteAdminDestination(id, permanent);
  },
  toggle: async (id, field, value) => {
    return api.toggleAdminDestination(id, field, value);
  },
  reorder: async (reorderList) => {
    return api.reorderAdminDestinations(reorderList);
  },
};

// ============================================================================
// 5. IMAGE UPLOADER (Real API / Multer Cloudinary)
// ============================================================================
export const uploadService = {
  uploadImages: async (files, folder = 'ytc/general') => {
    return api.uploadAdminImages(files, folder);
  },
};

// ============================================================================
// 6. VIDEO REVIEWS (In-memory Mock Store)
// ============================================================================
export const videoReviewService = {
  getAll: async (params = {}) => {
    if (MODULE_MOCK_CONFIG.videoReviews) {
      await delay();
      const sorted = [...adminMockStore.videoReviews].sort((a, b) => (a.order || 0) - (b.order || 0));
      return { success: true, data: { reviews: sorted, total: sorted.length } };
    }
    return api.getAdminVideoReviews(params);
  },
  getById: async (id) => {
    if (MODULE_MOCK_CONFIG.videoReviews) {
      await delay();
      const item = adminMockStore.videoReviews.find((r) => String(r.id) === String(id));
      if (!item) return { success: false, message: "Video review not found" };
      return { success: true, data: { review: { ...item } } };
    }
    return api.getAdminVideoReviewById(id);
  },
  create: async (payload) => {
    if (MODULE_MOCK_CONFIG.videoReviews) {
      await delay();
      const newId = `vid-${Date.now()}`;
      const nextOrder = adminMockStore.videoReviews.length + 1;
      const newItem = {
        id: newId,
        customerName: payload.customerName || "Traveler",
        city: payload.city || "India",
        tripName: payload.tripName || "Holiday Trip",
        youtubeUrl: payload.youtubeUrl || "",
        rating: Number(payload.rating) || 5,
        quote: payload.quote || "",
        coverImage: payload.coverImage || "",
        isVerified: Boolean(payload.isVerified),
        order: Number(payload.order) || nextOrder,
        isActive: payload.isActive !== false,
      };
      adminMockStore.videoReviews.push(newItem);
      return { success: true, message: "Video review added successfully", data: { review: newItem } };
    }
    return api.createAdminVideoReview(payload);
  },
  update: async (id, payload) => {
    if (MODULE_MOCK_CONFIG.videoReviews) {
      await delay();
      const idx = adminMockStore.videoReviews.findIndex((r) => String(r.id) === String(id));
      if (idx === -1) return { success: false, message: "Video review not found" };
      adminMockStore.videoReviews[idx] = {
        ...adminMockStore.videoReviews[idx],
        ...payload,
      };
      return { success: true, message: "Video review updated", data: { review: adminMockStore.videoReviews[idx] } };
    }
    return api.updateAdminVideoReview(id, payload);
  },
  delete: async (id, permanent = false) => {
    if (MODULE_MOCK_CONFIG.videoReviews) {
      await delay();
      const idx = adminMockStore.videoReviews.findIndex((r) => String(r.id) === String(id));
      if (idx === -1) return { success: false, message: "Video review not found" };
      adminMockStore.videoReviews.splice(idx, 1);
      return { success: true, message: "Video review removed" };
    }
    return api.deleteAdminVideoReview(id, permanent);
  },
  toggle: async (id, field, value) => {
    if (MODULE_MOCK_CONFIG.videoReviews) {
      await delay();
      const item = adminMockStore.videoReviews.find((r) => String(r.id) === String(id));
      if (!item) return { success: false, message: "Video review not found" };
      item[field] = value;
      return { success: true, message: `Updated ${field}`, data: { review: item } };
    }
    return api.toggleAdminVideoReview(id, field, value);
  },
  reorder: async (reorderList) => {
    if (MODULE_MOCK_CONFIG.videoReviews) {
      await delay();
      reorderList.forEach(({ id, order }) => {
        const item = adminMockStore.videoReviews.find((r) => String(r.id) === String(id));
        if (item) item.order = order;
      });
      return { success: true, message: "Order updated" };
    }
    return api.reorderAdminVideoReviews(reorderList);
  },
};

// ============================================================================
// 7. CABS FLEET
// ============================================================================
export const cabService = {
  getAll: async () => {
    if (MODULE_MOCK_CONFIG.cabs) {
      await delay();
      const sorted = [...adminMockStore.cabs].sort((a, b) => (a.order || 0) - (b.order || 0));
      return { success: true, data: { cabs: sorted, total: sorted.length } };
    }
    return api.getAdminCabs();
  },
  getById: async (id) => {
    if (MODULE_MOCK_CONFIG.cabs) {
      await delay();
      const item = adminMockStore.cabs.find((c) => String(c.id) === String(id));
      if (!item) return { success: false, message: "Cab not found" };
      return { success: true, data: { cab: { ...item } } };
    }
    return api.getAdminCabById(id);
  },
  create: async (payload) => {
    if (MODULE_MOCK_CONFIG.cabs) {
      await delay();
      const newId = `cab-${Date.now()}`;
      const nextOrder = adminMockStore.cabs.length + 1;
      const newItem = {
        id: newId,
        name: payload.name || "Cab",
        type: payload.type || "Sedan",
        seats: payload.seats || "4 Passengers",
        ratePerKm: Number(payload.ratePerKm) || 12,
        driverCharge: Number(payload.driverCharge) || 400,
        airportPickupRate: Number(payload.airportPickupRate) || 999,
        features: Array.isArray(payload.features) ? payload.features : [],
        luggageCapacity: payload.luggageCapacity || "2 Bags",
        image: payload.image || "",
        isAvailable: payload.isAvailable !== false,
        isActive: payload.isActive !== false,
        order: Number(payload.order) || nextOrder,
      };
      adminMockStore.cabs.push(newItem);
      return { success: true, message: "Cab fleet vehicle added", data: { cab: newItem } };
    }
    return api.createAdminCab(payload);
  },
  update: async (id, payload) => {
    if (MODULE_MOCK_CONFIG.cabs) {
      await delay();
      const idx = adminMockStore.cabs.findIndex((c) => String(c.id) === String(id));
      if (idx === -1) return { success: false, message: "Cab not found" };
      adminMockStore.cabs[idx] = {
        ...adminMockStore.cabs[idx],
        ...payload,
      };
      return { success: true, message: "Cab details updated", data: { cab: adminMockStore.cabs[idx] } };
    }
    return api.updateAdminCab(id, payload);
  },
  duplicate: async (id) => {
    return api.duplicateAdminCab(id);
  },
  delete: async (id, permanent = false) => {
    if (MODULE_MOCK_CONFIG.cabs) {
      await delay();
      const idx = adminMockStore.cabs.findIndex((c) => String(c.id) === String(id));
      if (idx === -1) return { success: false, message: "Cab not found" };
      adminMockStore.cabs.splice(idx, 1);
      return { success: true, message: "Cab removed from fleet" };
    }
    return api.deleteAdminCab(id, permanent);
  },
  toggle: async (id, field, value) => {
    if (MODULE_MOCK_CONFIG.cabs) {
      await delay();
      const item = adminMockStore.cabs.find((c) => String(c.id) === String(id));
      if (!item) return { success: false, message: "Cab not found" };
      item[field] = value;
      return { success: true, message: `Updated ${field}`, data: { cab: item } };
    }
    return api.toggleAdminCab(id, { [field]: value });
  },
  reorder: async (reorderList) => {
    if (MODULE_MOCK_CONFIG.cabs) {
      await delay();
      reorderList.forEach(({ id, order }) => {
        const item = adminMockStore.cabs.find((c) => String(c.id) === String(id));
        if (item) item.order = order;
      });
      return { success: true, message: "Order updated" };
    }
    return api.reorderAdminCabs(reorderList);
  },
};

// ============================================================================
// 7B. CAB TYPES MANAGEMENT
// ============================================================================
export const cabTypeService = {
  getAll: async () => {
    return api.getAdminCabTypes();
  },
  create: async (payload) => {
    return api.createAdminCabType(payload);
  },
  update: async (id, payload) => {
    return api.updateAdminCabType(id, payload);
  },
  reorder: async (reorderList) => {
    return api.reorderAdminCabTypes(reorderList);
  },
  delete: async (id) => {
    return api.deleteAdminCabType(id);
  },
};

// ============================================================================
// 8. HERO SECTION MANAGER
// ============================================================================
export const heroService = {
  get: async () => {
    if (MODULE_MOCK_CONFIG.hero) {
      await delay();
      return { success: true, data: { hero: { ...adminMockStore.hero } } };
    }
    return api.getAdminHero();
  },
  update: async (payload) => {
    if (MODULE_MOCK_CONFIG.hero) {
      await delay();
      adminMockStore.hero = {
        ...adminMockStore.hero,
        ...payload,
      };
      return { success: true, message: "Hero section updated", data: { hero: adminMockStore.hero } };
    }
    return api.updateAdminHero(payload);
  },
};

// ============================================================================
// 9. HOTELS & FLIGHTS DEALS
// ============================================================================
export const hotelDealService = {
  getAll: async () => {
    if (MODULE_MOCK_CONFIG.hotelDeals) {
      await delay();
      const sorted = [...adminMockStore.hotelDeals].sort((a, b) => (a.order || 0) - (b.order || 0));
      return { success: true, data: { deals: sorted, total: sorted.length } };
    }
    return api.getAdminHotelDeals();
  },
  getById: async (id) => {
    if (MODULE_MOCK_CONFIG.hotelDeals) {
      await delay();
      const item = adminMockStore.hotelDeals.find((d) => String(d.id) === String(id));
      if (!item) return { success: false, message: "Deal not found" };
      return { success: true, data: { deal: { ...item } } };
    }
    return api.getAdminHotelDealById(id);
  },
  create: async (payload) => {
    if (MODULE_MOCK_CONFIG.hotelDeals) {
      await delay();
      const newId = `deal-${Date.now()}`;
      const nextOrder = adminMockStore.hotelDeals.length + 1;
      const newItem = {
        id: newId,
        name: payload.name || "Hotel Deal",
        city: payload.city || "Destination",
        starRating: Number(payload.starRating) || 4,
        image: payload.image || "",
        startingPrice: Number(payload.startingPrice) || 4999,
        description: payload.description || "",
        isActive: payload.isActive !== false,
        order: Number(payload.order) || nextOrder,
      };
      adminMockStore.hotelDeals.push(newItem);
      return { success: true, message: "Deal created successfully", data: { deal: newItem } };
    }
    return api.createAdminHotelDeal(payload);
  },
  update: async (id, payload) => {
    if (MODULE_MOCK_CONFIG.hotelDeals) {
      await delay();
      const idx = adminMockStore.hotelDeals.findIndex((d) => String(d.id) === String(id));
      if (idx === -1) return { success: false, message: "Deal not found" };
      adminMockStore.hotelDeals[idx] = {
        ...adminMockStore.hotelDeals[idx],
        ...payload,
      };
      return { success: true, message: "Deal updated", data: { deal: adminMockStore.hotelDeals[idx] } };
    }
    return api.updateAdminHotelDeal(id, payload);
  },
  duplicate: async (id) => {
    return api.duplicateAdminHotelDeal(id);
  },
  delete: async (id, permanent = false) => {
    if (MODULE_MOCK_CONFIG.hotelDeals) {
      await delay();
      const idx = adminMockStore.hotelDeals.findIndex((d) => String(d.id) === String(id));
      if (idx === -1) return { success: false, message: "Deal not found" };
      adminMockStore.hotelDeals.splice(idx, 1);
      return { success: true, message: "Deal removed" };
    }
    return api.deleteAdminHotelDeal(id, permanent);
  },
  toggle: async (id, field, value) => {
    if (MODULE_MOCK_CONFIG.hotelDeals) {
      await delay();
      const item = adminMockStore.hotelDeals.find((d) => String(d.id) === String(id));
      if (!item) return { success: false, message: "Deal not found" };
      item[field] = value;
      return { success: true, message: `Updated ${field}`, data: { deal: item } };
    }
    return api.toggleAdminHotelDeal(id, { [field]: value });
  },
  reorder: async (reorderList) => {
    if (MODULE_MOCK_CONFIG.hotelDeals) {
      await delay();
      reorderList.forEach(({ id, order }) => {
        const item = adminMockStore.hotelDeals.find((d) => String(d.id) === String(id));
        if (item) item.order = order;
      });
      return { success: true, message: "Order updated" };
    }
    return api.reorderAdminHotelDeals(reorderList);
  },
};

// ============================================================================
// 10. NEWSLETTER SUBSCRIBERS
// ============================================================================
export const newsletterService = {
  getAll: async () => {
    if (MODULE_MOCK_CONFIG.newsletter) {
      await delay();
      return { success: true, data: { subscribers: [...adminMockStore.subscribers], total: adminMockStore.subscribers.length } };
    }
    return api.getAdminSubscribers();
  },
  delete: async (id) => {
    if (MODULE_MOCK_CONFIG.newsletter) {
      await delay();
      const idx = adminMockStore.subscribers.findIndex((s) => String(s.id) === String(id));
      if (idx === -1) return { success: false, message: "Subscriber not found" };
      adminMockStore.subscribers.splice(idx, 1);
      return { success: true, message: "Subscriber removed" };
    }
    return api.deleteAdminSubscriber(id);
  },
  exportCSV: async () => {
    if (MODULE_MOCK_CONFIG.newsletter) {
      await delay();
      const headers = "ID,Email,SubscribedAt,Status\n";
      const rows = adminMockStore.subscribers
        .map((s) => `"${s.id}","${s.email}","${s.subscribedAt}","${s.status}"`)
        .join("\n");
      return headers + rows;
    }
    const res = await fetch("http://localhost:5000/api/admin/newsletter/export", {
      credentials: "include",
    });
    return res.text();
  },
};

// ============================================================================
// 11. SITE SETTINGS
// ============================================================================
export const settingService = {
  get: async () => {
    if (MODULE_MOCK_CONFIG.settings) {
      await delay();
      return { success: true, data: { settings: { ...adminMockStore.settings } } };
    }
    return api.getAdminSettings();
  },
  update: async (payload) => {
    if (MODULE_MOCK_CONFIG.settings) {
      await delay();
      adminMockStore.settings = {
        ...adminMockStore.settings,
        ...payload,
      };
      return { success: true, message: "Site settings updated", data: { settings: adminMockStore.settings } };
    }
    return api.updateAdminSettings(payload);
  },
  changePassword: async (payload) => {
    return api.changeAdminPassword(payload);
  },
};

// ============================================================================
// 12. ADMIN USERS & STAFF MANAGEMENT
// ============================================================================
export const userService = {
  getAll: async () => {
    return api.getAdminUsers();
  },
  create: async (data) => {
    return api.createAdminUser(data);
  },
  update: async (id, data) => {
    return api.updateAdminUser(id, data);
  },
  delete: async (id) => {
    return api.deleteAdminUser(id);
  },
};

// ============================================================================
// 13. DASHBOARD OVERVIEW AGGREGATION
// ============================================================================
export const dashboardService = {
  getOverviewMetrics: async () => {
    // 1. Inquiries, packages, reviews & newsletter from real API
    const [inqRes, pkgRes, revRes, subRes] = await Promise.all([
      inquiryService.getAll({ limit: 100, page: 1 }).catch(() => null),
      tourService.getAll({ status: "active", limit: 1 }).catch(() => null),
      api.getAdminVideoReviews().catch(() => null),
      api.getAdminSubscribers().catch(() => null),
    ]);

    const inquiries = inqRes?.data?.inquiries || [];
    const newCount = inquiries.filter((i) => i.status === "new").length;
    const bookedCount = inquiries.filter((i) => i.status === "booked").length;

    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    const weekCount = inquiries.filter((i) => new Date(i.createdAt) >= oneWeekAgo).length;
    const totalInquiries = inqRes?.data?.pagination?.total ?? inquiries.length;
    const activeTours = pkgRes?.data?.pagination?.total ?? pkgRes?.data?.packages?.length ?? 0;

    const activeVideoReviews =
      revRes?.data?.reviews?.filter((r) => r.isActive).length ??
      adminMockStore.videoReviews.filter((r) => r.isActive).length;

    const totalSubscribers =
      subRes?.data?.subscribers?.filter((s) => s.status === "active" || s.status === "subscribed").length ??
      subRes?.count ??
      adminMockStore.subscribers.length;

    // 2. 7-Day Inquiries Chart Data calculation
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split("T")[0];
      const dayLabel = d.toLocaleDateString("en-IN", { weekday: "short" });
      const count = inquiries.filter((inq) => inq.createdAt && inq.createdAt.startsWith(dateStr)).length;
      days.push({ date: dateStr, day: dayLabel, count });
    }

    return {
      success: true,
      data: {
        stats: {
          newInquiries: totalInquiries ? Math.max(newCount, totalInquiries - bookedCount) : 0,
          weekInquiries: weekCount || inquiries.length,
          bookedTrips: bookedCount,
          activeTours,
          activeVideoReviews,
          newsletterSubscribers: totalSubscribers,
        },
        chartData: days,
        recentInquiries: inquiries.slice(0, 7),
      },
    };
  },
};

// ============================================================================
// 12. ABOUT US (Real API)
// ============================================================================
export const aboutService = {
  get: async () => {
    return api.getAdminAbout();
  },
  update: async (data) => {
    return api.updateAdminAbout(data);
  },
};

// ============================================================================
// 14. CHROME / BROWSER PUSH NOTIFICATIONS
// ============================================================================
function urlBase64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

export const pushNotificationService = {
  isSupported: () => {
    return (
      typeof window !== 'undefined' &&
      'serviceWorker' in navigator &&
      'PushManager' in window &&
      'Notification' in window
    );
  },
  getPermission: () => {
    if (typeof window === 'undefined' || !('Notification' in window)) return 'unsupported';
    return Notification.permission;
  },
  registerAndSubscribe: async () => {
    if (!pushNotificationService.isSupported()) {
      throw new Error('Push notifications are not supported in this browser.');
    }

    const permission = await Notification.requestPermission();
    if (permission !== 'granted') {
      throw new Error(
        permission === 'denied'
          ? 'Notifications are blocked in your browser. Please enable permissions in site settings.'
          : 'Notification permission was not granted.'
      );
    }

    const registration = await navigator.serviceWorker.register('/sw.js', { scope: '/' });
    await navigator.serviceWorker.ready;

    let vapidKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
    if (!vapidKey) {
      const res = await api.getVapidPublicKey();
      if (res?.success && res?.data?.publicKey) {
        vapidKey = res.data.publicKey;
      }
    }

    if (!vapidKey) {
      throw new Error('VAPID public key could not be retrieved from server.');
    }

    const applicationServerKey = urlBase64ToUint8Array(vapidKey);
    let subscription = await registration.pushManager.getSubscription();
    if (!subscription) {
      subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey,
      });
    }

    await api.subscribePushNotification(subscription.toJSON());
    return { success: true, subscription };
  },
  sendTestAlert: async () => {
    return api.testPushNotification();
  },
};

export default {
  MODULE_MOCK_CONFIG,
  auth: authService,
  inquiries: inquiryService,
  tours: tourService,
  destinations: destinationService,
  uploads: uploadService,
  videoReviews: videoReviewService,
  cabs: cabService,
  cabTypes: cabTypeService,
  hero: heroService,
  hotelDeals: hotelDealService,
  newsletter: newsletterService,
  settings: settingService,
  users: userService,
  dashboard: dashboardService,
  about: aboutService,
  notifications: pushNotificationService,
};
