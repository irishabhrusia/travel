/**
 * Central API Client for YTC - YouGo Travel Company
 * Connects frontend forms and Admin Dashboard to the backend Express API.
 */

const API_BASE_URL =
  typeof window !== 'undefined'
    ? ''
    : process.env.INTERNAL_API_URL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// Helper to get stored auth token (synchronized with localStorage and cookie)
export function getStoredToken() {
  if (typeof window === 'undefined') return null;
  const token = localStorage.getItem('ytc_admin_token');
  if (token && !document.cookie.includes('ytc_admin_token=')) {
    document.cookie = `ytc_admin_token=${token}; path=/; max-age=604800; SameSite=Lax`;
  }
  return token;
}

export function setStoredToken(token) {
  if (typeof window === 'undefined') return;
  if (token) {
    localStorage.setItem('ytc_admin_token', token);
    document.cookie = `ytc_admin_token=${token}; path=/; max-age=604800; SameSite=Lax`;
  } else {
    localStorage.removeItem('ytc_admin_token');
    document.cookie = 'ytc_admin_token=; path=/; max-age=0; SameSite=Lax';
  }
}

/**
 * Universal fetch wrapper with credentials and JSON parsing
 */
async function apiRequest(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const token = getStoredToken();
  const isFormData =
    Boolean(options.body) &&
    (
      (typeof FormData !== 'undefined' && options.body instanceof FormData) ||
      (typeof options.body?.append === 'function' && options.body?.toString?.() === '[object FormData]') ||
      options.body?.constructor?.name === 'FormData'
    );

  const headers = {
    ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const config = {
    ...options,
    headers,
    credentials: 'include', // sends httpOnly cookies
  };

  try {
    const res = await fetch(url, config);

    // If 401 on protected admin route, clear local token
    if (res.status === 401 && endpoint.startsWith('/api/admin') && !endpoint.includes('/login')) {
      setStoredToken(null);
    }

    const json = await res.json().catch(() => null);

    if (!res.ok) {
      const errorMsg = json?.message || `Request failed with status ${res.status}`;
      const err = new Error(errorMsg);
      err.status = res.status;
      err.data = json?.data;
      throw err;
    }

    return json;
  } catch (error) {
    throw error;
  }
}

/* ==========================================================================
   PUBLIC INQUIRY API
   ========================================================================== */

/**
 * Submit traveler inquiry from any website form
 * @param {Object} data
 */
export async function submitInquiry(data) {
  return apiRequest('/api/inquiries', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

/* ==========================================================================
   ADMIN AUTHENTICATION API
   ========================================================================== */

/**
 * Admin login with email & password
 */
export async function adminLogin({ email, password }) {
  const res = await apiRequest('/api/admin/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });

  if (res?.data?.token) {
    setStoredToken(res.data.token);
  }
  return res;
}

/**
 * Admin logout
 */
export async function adminLogout() {
  try {
    await apiRequest('/api/admin/logout', { method: 'POST' });
  } finally {
    setStoredToken(null);
  }
}

/**
 * Get current admin session
 */
export async function getAdminMe() {
  return apiRequest('/api/admin/me', { method: 'GET' });
}

/* ==========================================================================
   ADMIN INQUIRIES API (LEADS MANAGEMENT)
   ========================================================================== */

/**
 * Get paginated list of inquiries with filters
 */
export async function getAdminInquiries(params = {}) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, val]) => {
    if (val !== undefined && val !== null && val !== '') {
      query.append(key, val);
    }
  });

  const endpoint = `/api/admin/inquiries${query.toString() ? `?${query.toString()}` : ''}`;
  return apiRequest(endpoint, { method: 'GET' });
}

/**
 * Get single inquiry by ID
 */
export async function getAdminInquiryById(id) {
  return apiRequest(`/api/admin/inquiries/${id}`, { method: 'GET' });
}

/**
 * Update inquiry (status, notes, followUpDate, isRead)
 */
export async function updateAdminInquiry(id, data) {
  return apiRequest(`/api/admin/inquiries/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  });
}

/**
 * Delete inquiry permanently
 */
export async function deleteAdminInquiry(id) {
  return apiRequest(`/api/admin/inquiries/${id}`, { method: 'DELETE' });
}

/**
 * Get count of unread inquiries & 5 latest for bell icon
 */
export async function getAdminUnreadCount() {
  return apiRequest('/api/admin/inquiries/unread-count', { method: 'GET' });
}

/**
 * Build CSV Export URL with Bearer token
 */
export function getAdminExportCSVUrl(params = {}) {
  const query = new URLSearchParams();
  const token = getStoredToken();
  if (token) query.append('token', token);

  Object.entries(params).forEach(([key, val]) => {
    if (val !== undefined && val !== null && val !== '') {
      query.append(key, val);
    }
  });

  return `${API_BASE_URL}/api/admin/inquiries/export?${query.toString()}`;
}

/**
 * Download inquiries as CSV file safely via client-side trigger
 */
export async function downloadAdminInquiriesCSV(params = {}) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, val]) => {
    if (val !== undefined && val !== null && val !== '') {
      query.append(key, val);
    }
  });

  const url = `${API_BASE_URL}/api/admin/inquiries/export?${query.toString()}`;
  const token = getStoredToken();
  const res = await fetch(url, {
    method: 'GET',
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    credentials: 'include',
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    let msg = 'Failed to download inquiries CSV';
    try {
      const parsed = JSON.parse(errText);
      if (parsed.message) msg = parsed.message;
    } catch (_) {}
    throw new Error(msg);
  }

  const blob = await res.blob();
  const downloadUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = downloadUrl;
  link.download = `ytc-leads-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(downloadUrl);
}

/* ==========================================================================
   PUBLIC DESTINATIONS & PACKAGES API
   ========================================================================== */

export async function getDestinations(params = {}) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, val]) => {
    if (val !== undefined && val !== null && val !== '') {
      query.append(key, val);
    }
  });
  return apiRequest(`/api/destinations${query.toString() ? `?${query.toString()}` : ''}`, { method: 'GET' });
}

export async function getDestinationBySlug(slug) {
  return apiRequest(`/api/destinations/${slug}`, { method: 'GET' });
}

export async function getPackages(params = {}) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, val]) => {
    if (val !== undefined && val !== null && val !== '') {
      query.append(key, val);
    }
  });
  return apiRequest(`/api/packages${query.toString() ? `?${query.toString()}` : ''}`, { method: 'GET' });
}

export async function getPackageBySlug(slug) {
  return apiRequest(`/api/packages/${slug}`, { method: 'GET' });
}

/* ==========================================================================
   ADMIN DESTINATIONS API
   ========================================================================== */

export async function getAdminDestinations(params = {}) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, val]) => {
    if (val !== undefined && val !== null && val !== '') {
      query.append(key, val);
    }
  });
  return apiRequest(`/api/admin/destinations${query.toString() ? `?${query.toString()}` : ''}`, { method: 'GET' });
}

export async function getAdminDestinationById(id) {
  return apiRequest(`/api/admin/destinations/${id}`, { method: 'GET' });
}

export async function createAdminDestination(data) {
  return apiRequest('/api/admin/destinations', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function updateAdminDestination(id, data) {
  return apiRequest(`/api/admin/destinations/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  });
}

export async function toggleAdminDestination(id, field) {
  return apiRequest(`/api/admin/destinations/${id}/toggle`, {
    method: 'PATCH',
    body: JSON.stringify({ field }),
  });
}

export async function reorderAdminDestinations(items) {
  return apiRequest('/api/admin/destinations/reorder', {
    method: 'PATCH',
    body: JSON.stringify({ items }),
  });
}

export async function deleteAdminDestination(id, permanent = false) {
  return apiRequest(`/api/admin/destinations/${id}${permanent ? '?permanent=true' : ''}`, {
    method: 'DELETE',
  });
}

/* ==========================================================================
   ADMIN PACKAGES (TOURS) API
   ========================================================================== */

export async function getAdminPackages(params = {}) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, val]) => {
    if (val !== undefined && val !== null && val !== '') {
      query.append(key, val);
    }
  });
  return apiRequest(`/api/admin/packages${query.toString() ? `?${query.toString()}` : ''}`, { method: 'GET' });
}

export async function getAdminPackageById(id) {
  return apiRequest(`/api/admin/packages/${id}`, { method: 'GET' });
}

export async function createAdminPackage(data) {
  return apiRequest('/api/admin/packages', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function updateAdminPackage(id, data) {
  return apiRequest(`/api/admin/packages/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  });
}

export async function toggleAdminPackage(id, field) {
  return apiRequest(`/api/admin/packages/${id}/toggle`, {
    method: 'PATCH',
    body: JSON.stringify({ field }),
  });
}

export async function reorderAdminPackages(items) {
  return apiRequest('/api/admin/packages/reorder', {
    method: 'PATCH',
    body: JSON.stringify({ items }),
  });
}

export async function deleteAdminPackage(id, permanent = false) {
  return apiRequest(`/api/admin/packages/${id}${permanent ? '?permanent=true' : ''}`, {
    method: 'DELETE',
  });
}

/* ==========================================================================
   ADMIN IMAGE UPLOAD API (CLOUDINARY)
   ========================================================================== */

export async function uploadAdminImages(data, folder = 'ytc/general') {
  let body = data;

  const isAlreadyFormData =
    Boolean(data) &&
    (
      (typeof FormData !== 'undefined' && data instanceof FormData) ||
      (typeof data?.append === 'function' && data?.toString?.() === '[object FormData]') ||
      data?.constructor?.name === 'FormData'
    );

  if (!isAlreadyFormData) {
    const formData = new FormData();
    const files = Array.isArray(data)
      ? data
      : (typeof FileList !== 'undefined' && data instanceof FileList)
      ? Array.from(data)
      : [data];

    files.forEach((file) => {
      if (file && (file instanceof File || file instanceof Blob)) {
        formData.append('images', file);
      }
    });

    if (folder) {
      formData.append('folder', folder);
    }
    body = formData;
  }

  return apiRequest('/api/admin/upload', {
    method: 'POST',
    body,
  });
}

/* ==========================================================================
   VIDEO REVIEWS API (PUBLIC & ADMIN)
   ========================================================================== */

export async function getPublicVideoReviews() {
  return apiRequest('/api/video-reviews');
}

export async function getAdminVideoReviews(params = {}) {
  const query = new URLSearchParams();
  if (params.search) query.append('search', params.search);
  const qs = query.toString() ? `?${query.toString()}` : '';
  return apiRequest(`/api/admin/video-reviews${qs}`);
}

export async function getAdminVideoReviewById(id) {
  return apiRequest(`/api/admin/video-reviews/${id}`);
}

export async function createAdminVideoReview(data) {
  return apiRequest('/api/admin/video-reviews', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function updateAdminVideoReview(id, data) {
  return apiRequest(`/api/admin/video-reviews/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export async function toggleAdminVideoReview(id, field, value) {
  return apiRequest(`/api/admin/video-reviews/${id}/toggle`, {
    method: 'PATCH',
    body: JSON.stringify({ field, value }),
  });
}

export async function reorderAdminVideoReviews(reorderList) {
  return apiRequest('/api/admin/video-reviews/reorder', {
    method: 'PATCH',
    body: JSON.stringify({ reorderList }),
  });
}

export async function deleteAdminVideoReview(id, permanent = false) {
  return apiRequest(`/api/admin/video-reviews/${id}${permanent ? '?permanent=true' : ''}`, {
    method: 'DELETE',
  });
}

/* ==========================================================================
   SITE SETTINGS & ADMIN PASSWORD API
   ========================================================================== */

export async function getPublicSettings() {
  return apiRequest('/api/settings');
}

export async function getAdminSettings() {
  return apiRequest('/api/admin/settings');
}

export async function updateAdminSettings(data) {
  return apiRequest('/api/admin/settings', {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export async function changeAdminPassword(data) {
  return apiRequest('/api/admin/change-password', {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

// ==========================================
// Cabs Fleet API
// ==========================================

export async function getPublicCabs() {
  return apiRequest('/api/cabs', {
    method: 'GET',
    next: { revalidate: 60 },
  });
}

export async function getAdminCabs() {
  return apiRequest('/api/admin/cabs', {
    method: 'GET',
  });
}

export async function getAdminCabById(id) {
  return apiRequest(`/api/admin/cabs/${id}`, {
    method: 'GET',
  });
}

export async function createAdminCab(data) {
  return apiRequest('/api/admin/cabs', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function updateAdminCab(id, data) {
  return apiRequest(`/api/admin/cabs/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export async function toggleAdminCab(id, data) {
  return apiRequest(`/api/admin/cabs/${id}/toggle`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  });
}

export async function reorderAdminCabs(items) {
  return apiRequest('/api/admin/cabs/reorder', {
    method: 'POST',
    body: JSON.stringify({ items }),
  });
}

export async function duplicateAdminCab(id) {
  return apiRequest(`/api/admin/cabs/${id}/duplicate`, {
    method: 'POST',
  });
}

export async function deleteAdminCab(id, permanent = false) {
  return apiRequest(`/api/admin/cabs/${id}${permanent ? '?permanent=true' : ''}`, {
    method: 'DELETE',
  });
}

// ==========================================
// Cab Types API
// ==========================================

export async function getPublicCabTypes() {
  return apiRequest('/api/cab-types', {
    method: 'GET',
    next: { revalidate: 60 },
  });
}

export async function getAdminCabTypes() {
  return apiRequest('/api/admin/cab-types', {
    method: 'GET',
    cache: 'no-store',
  });
}

export async function createAdminCabType(data) {
  return apiRequest('/api/admin/cab-types', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function updateAdminCabType(id, data) {
  return apiRequest(`/api/admin/cab-types/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export async function reorderAdminCabTypes(items) {
  return apiRequest('/api/admin/cab-types/reorder', {
    method: 'POST',
    body: JSON.stringify({ items }),
  });
}

export async function deleteAdminCabType(id) {
  return apiRequest(`/api/admin/cab-types/${id}`, {
    method: 'DELETE',
  });
}

// ==========================================
// Hero Section API
// ==========================================

export async function getPublicHero() {
  return apiRequest('/api/hero', {
    method: 'GET',
    next: { revalidate: 60 },
  });
}

export async function getAdminHero() {
  return apiRequest('/api/admin/hero', {
    method: 'GET',
  });
}

export async function updateAdminHero(data) {
  return apiRequest('/api/admin/hero', {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

// ==========================================
// Hotels & Flights Deals API
// ==========================================

export async function getPublicHotelDeals() {
  return apiRequest('/api/hotel-deals', {
    method: 'GET',
    next: { revalidate: 60 },
  });
}

export async function getAdminHotelDeals() {
  return apiRequest('/api/admin/hotel-deals', {
    method: 'GET',
  });
}

export async function getAdminHotelDealById(id) {
  return apiRequest(`/api/admin/hotel-deals/${id}`, {
    method: 'GET',
  });
}

export async function createAdminHotelDeal(data) {
  return apiRequest('/api/admin/hotel-deals', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function updateAdminHotelDeal(id, data) {
  return apiRequest(`/api/admin/hotel-deals/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export async function toggleAdminHotelDeal(id, data) {
  return apiRequest(`/api/admin/hotel-deals/${id}/toggle`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  });
}

export async function reorderAdminHotelDeals(items) {
  return apiRequest('/api/admin/hotel-deals/reorder', {
    method: 'POST',
    body: JSON.stringify({ items }),
  });
}

export async function duplicateAdminHotelDeal(id) {
  return apiRequest(`/api/admin/hotel-deals/${id}/duplicate`, {
    method: 'POST',
  });
}

export async function deleteAdminHotelDeal(id, permanent = false) {
  return apiRequest(`/api/admin/hotel-deals/${id}${permanent ? '?permanent=true' : ''}`, {
    method: 'DELETE',
  });
}

// ==========================================
// Newsletter Subscribers API
// ==========================================

export async function subscribeNewsletter(data) {
  return apiRequest('/api/newsletter/subscribe', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function getAdminSubscribers() {
  return apiRequest('/api/admin/newsletter', {
    method: 'GET',
  });
}

export async function toggleAdminSubscriber(id) {
  return apiRequest(`/api/admin/newsletter/${id}`, {
    method: 'PATCH',
  });
}

export async function deleteAdminSubscriber(id) {
  return apiRequest(`/api/admin/newsletter/${id}`, {
    method: 'DELETE',
  });
}

export function getAdminNewsletterExportUrl() {
  return `${API_BASE_URL}/api/admin/newsletter/export`;
}

// ==========================================
// Admin Users & Staff API
// ==========================================

export async function getAdminUsers() {
  return apiRequest('/api/admin/users', {
    method: 'GET',
  });
}

export async function createAdminUser(data) {
  return apiRequest('/api/admin/users', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function updateAdminUser(id, data) {
  return apiRequest(`/api/admin/users/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export async function deleteAdminUser(id) {
  return apiRequest(`/api/admin/users/${id}`, {
    method: 'DELETE',
  });
}

// ==========================================
// About Us API
// ==========================================

export async function getPublicAbout() {
  return apiRequest('/api/about', { method: 'GET' });
}

export async function getAdminAbout() {
  return apiRequest('/api/admin/about', { method: 'GET' });
}

export async function updateAdminAbout(data) {
  return apiRequest('/api/admin/about', {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export async function getVapidPublicKey() {
  return apiRequest('/api/admin/notifications/vapid-public-key', { method: 'GET' });
}

export async function subscribePushNotification(subscription) {
  return apiRequest('/api/admin/notifications/subscribe', {
    method: 'POST',
    body: JSON.stringify({ subscription }),
  });
}

export async function unsubscribePushNotification(endpoint) {
  return apiRequest('/api/admin/notifications/unsubscribe', {
    method: 'POST',
    body: JSON.stringify({ endpoint }),
  });
}

export async function testPushNotification() {
  return apiRequest('/api/admin/notifications/test', { method: 'POST' });
}

export default {
  submitInquiry,
  adminLogin,
  adminLogout,
  getAdminMe,
  getAdminInquiries,
  getAdminInquiryById,
  updateAdminInquiry,
  deleteAdminInquiry,
  getAdminUnreadCount,
  getAdminExportCSVUrl,
  downloadAdminInquiriesCSV,
  getDestinations,
  getDestinationBySlug,
  getPackages,
  getPackageBySlug,
  getAdminDestinations,
  getAdminDestinationById,
  createAdminDestination,
  updateAdminDestination,
  toggleAdminDestination,
  reorderAdminDestinations,
  deleteAdminDestination,
  getAdminPackages,
  getAdminPackageById,
  createAdminPackage,
  updateAdminPackage,
  toggleAdminPackage,
  reorderAdminPackages,
  deleteAdminPackage,
  uploadAdminImages,
  getPublicVideoReviews,
  getAdminVideoReviews,
  getAdminVideoReviewById,
  createAdminVideoReview,
  updateAdminVideoReview,
  toggleAdminVideoReview,
  reorderAdminVideoReviews,
  deleteAdminVideoReview,
  getPublicSettings,
  getAdminSettings,
  updateAdminSettings,
  changeAdminPassword,
  getPublicCabs,
  getAdminCabs,
  getAdminCabById,
  createAdminCab,
  updateAdminCab,
  duplicateAdminCab,
  toggleAdminCab,
  reorderAdminCabs,
  deleteAdminCab,
  getPublicCabTypes,
  getAdminCabTypes,
  createAdminCabType,
  updateAdminCabType,
  reorderAdminCabTypes,
  deleteAdminCabType,
  getPublicHero,
  getAdminHero,
  updateAdminHero,
  getPublicHotelDeals,
  getAdminHotelDeals,
  getAdminHotelDealById,
  createAdminHotelDeal,
  updateAdminHotelDeal,
  duplicateAdminHotelDeal,
  toggleAdminHotelDeal,
  reorderAdminHotelDeals,
  deleteAdminHotelDeal,
  subscribeNewsletter,
  getAdminSubscribers,
  toggleAdminSubscriber,
  deleteAdminSubscriber,
  getAdminNewsletterExportUrl,
  getAdminUsers,
  createAdminUser,
  updateAdminUser,
  deleteAdminUser,
  getPublicAbout,
  getAdminAbout,
  updateAdminAbout,
  getVapidPublicKey,
  subscribePushNotification,
  unsubscribePushNotification,
  testPushNotification,
};

