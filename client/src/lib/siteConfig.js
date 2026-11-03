/**
 * Central site configuration for YTC - YouGo Travel Company
 * Edit these values in one place to update contact and social details across the site.
 * 
 * @typedef {Object} SocialLinks
 * @property {string} facebook
 * @property {string} instagram
 * @property {string} twitter
 * @property {string} linkedin
 * @property {string} youtube
 */

/**
 * @typedef {Object} SiteConfig
 * @property {string} name
 * @property {string} tagline
 * @property {string} whatsappNumber - WhatsApp phone number with country code (e.g. 919876543210)
 * @property {string} defaultWhatsAppMessage - Default pre-filled message for WhatsApp chats
 * @property {string} phone - Contact phone number
 * @property {string} email - Contact email address
 * @property {string} address - Physical office address
 * @property {SocialLinks} socialLinks - Social media profile URLs
 */

/** @type {SiteConfig} */
export const siteConfig = {
  name: "YTC - YouGo Travel Company",
  tagline: "#We Create Memories & Build Careers#",
  whatsappNumber: "+91 9876543210",
  defaultWhatsAppMessage: "Hi YTC, I want to plan a trip",
  phone: "+91 9876543210",
  email: "contact@yougotravel.com",
  address: "123 Travel Lane, Gwalior, Madhya Pradesh 474001, India",
  socialLinks: {
    facebook: "",
    instagram: "",
    twitter: "",
    linkedin: "",
    youtube: "",
  },
};

/**
 * Returns a direct https://wa.me link with sanitized phone digits and URL-encoded message.
 * @param {string} [message] - Optional message override. Falls back to siteConfig.defaultWhatsAppMessage.
 * @returns {string} Fully qualified WhatsApp chat URL
 */
export function getWhatsAppLink(message) {
  let cleanNumber = (siteConfig.whatsappNumber || "").replace(/[^0-9]/g, "");
  // If 10 digits entered without country code, prepend India's 91
  if (cleanNumber.length === 10) {
    cleanNumber = `91${cleanNumber}`;
  }
  const text =
    message !== undefined && message !== null && message !== ""
      ? message
      : siteConfig.defaultWhatsAppMessage;
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;
}

export default siteConfig;

