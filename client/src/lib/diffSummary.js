/**
 * Diff & Change Summary Utility for YTC Admin Dashboard
 * Compares initial (last saved) data against current form state.
 * Formats changes into readable summaries for the Publish Confirmation Dialog.
 */

import { formatINR } from "./prices";

/**
 * Format a value for user-facing display in diff summary
 */
function formatValue(key, val) {
  if (val === null || val === undefined || val === "") return "None";
  if (typeof val === "boolean") return val ? "Yes / Live" : "No / Draft";

  // Currency fields
  if (
    key.toLowerCase().includes("price") ||
    key.toLowerCase().includes("rate") ||
    key.toLowerCase().includes("charge")
  ) {
    const num = Number(val);
    if (!isNaN(num)) return formatINR(num);
  }

  // Arrays
  if (Array.isArray(val)) {
    return `${val.length} item${val.length === 1 ? "" : "s"}`;
  }

  // String truncation
  const str = String(val);
  if (str.length > 50) return `${str.substring(0, 47)}...`;
  return str;
}

/**
 * Human-friendly labels for entity fields
 */
const FIELD_LABELS = {
  title: "Title",
  name: "Name",
  slug: "URL Slug",
  category: "Category",
  destinationName: "Destination",
  stateOrCountry: "State / Country",
  duration: "Duration",
  price: "Standard Price",
  discountedPrice: "Discounted Price",
  ratePerKm: "Rate per KM",
  driverCharge: "Driver Allowance",
  airportPickupRate: "Airport Pickup Rate",
  startingPrice: "Starting Price",
  rating: "Rating",
  starRating: "Star Rating",
  seats: "Seating Capacity",
  type: "Vehicle Type",
  luggageCapacity: "Luggage Capacity",
  tagline: "Tagline",
  bestSeason: "Best Season",
  bestTimeToVisit: "Best Time to Visit",
  overview: "Overview Description",
  description: "Description",
  quote: "Customer Quote",
  caption: "Caption",
  youtubeUrl: "Video Review URL (YouTube / Instagram Reel)",
  coverImage: "Cover Photo",
  image: "Photo",
  backgroundImage: "Hero Background Image",
  heading: "Hero Main Heading",
  subheading: "Hero Subheading",
  ctaPrimaryText: "Primary Button Text",
  ctaPrimaryLink: "Primary Button Link",
  ctaSecondaryText: "Secondary Button Text",
  ctaSecondaryLink: "Secondary Button Link",
  videoUrl: "Watch Video URL (YouTube / Instagram Reel)",
  videoButtonText: "Watch Video Button Text",
  whatsappNumber: "WhatsApp Number",
  phone: "Phone Number",
  email: "Email Address",
  address: "Office Address",
  mapLink: "Google Maps Link",
  footerTagline: "Footer Tagline",
  isFamous: "Famous City Badge",
  isFeatured: "Featured Placement",
  isVerified: "Verified Traveler Badge",
  isAvailable: "Fleet Availability",
  isActive: "Publication Status",
  order: "Display Sort Order",
  highlights: "Highlights",
  itinerary: "Day-by-Day Itinerary",
  inclusions: "Inclusions",
  exclusions: "Exclusions",
  features: "Features",
  gallery: "Photo Gallery",
  announcement: "Announcement Bar",
  socialLinks: "Social Media Links",
};

/**
 * Compares two objects and returns:
 * - hasChanges: boolean
 * - changes: Array of { field, label, before, after, isMajor }
 * - summaryList: Array of strings (e.g. "Price: ₹25,000 → ₹22,000")
 */
export function calculateDiff(initialData, currentData, options = {}) {
  const isNew = !initialData || Object.keys(initialData).length === 0;

  if (isNew) {
    const mainEntries = [];
    if (currentData.title || currentData.name) {
      mainEntries.push({
        label: "Title / Name",
        value: currentData.title || currentData.name,
      });
    }
    if (currentData.price || currentData.startingPrice || currentData.ratePerKm) {
      const priceVal = currentData.price || currentData.startingPrice || currentData.ratePerKm;
      mainEntries.push({
        label: "Price",
        value: formatINR(priceVal),
      });
    }
    if (currentData.category) {
      mainEntries.push({ label: "Category", value: String(currentData.category) });
    }
    if (currentData.duration) {
      mainEntries.push({ label: "Duration", value: String(currentData.duration) });
    }

    return {
      isNew: true,
      hasChanges: true,
      changes: [],
      newSummary: mainEntries,
      summaryList: ["New entry to be published"],
    };
  }

  const changes = [];
  const keysToCheck = new Set([
    ...Object.keys(initialData || {}),
    ...Object.keys(currentData || {}),
  ]);

  // Keys to ignore from diffing
  const ignoredKeys = new Set([
    "_id",
    "id",
    "createdAt",
    "updatedAt",
    "__v",
    "slugCustomized",
  ]);

  keysToCheck.forEach((key) => {
    if (ignoredKeys.has(key)) return;

    const initialVal = initialData[key];
    const currentVal = currentData[key];

    // Arrays comparison
    if (Array.isArray(initialVal) || Array.isArray(currentVal)) {
      const arr1 = Array.isArray(initialVal) ? initialVal : [];
      const arr2 = Array.isArray(currentVal) ? currentVal : [];

      const str1 = JSON.stringify(arr1);
      const str2 = JSON.stringify(arr2);

      if (str1 !== str2) {
        let diffLabel = "Edited";
        if (key === "itinerary") {
          const diffDays = arr2.length - arr1.length;
          diffLabel =
            diffDays === 0
              ? `Days updated (${arr2.length} days total)`
              : diffDays > 0
              ? `${diffDays} day${diffDays > 1 ? "s" : ""} added (${arr2.length} days total)`
              : `${Math.abs(diffDays)} day${Math.abs(diffDays) > 1 ? "s" : ""} removed (${arr2.length} days total)`;
        } else if (key === "gallery" || key === "images") {
          diffLabel = `${arr2.length} photo${arr2.length === 1 ? "" : "s"} (${arr1.length} previously)`;
        } else {
          diffLabel = `${arr2.length} item${arr2.length === 1 ? "" : "s"} (${arr1.length} previously)`;
        }

        changes.push({
          field: key,
          label: FIELD_LABELS[key] || key,
          before: `${arr1.length} item${arr1.length === 1 ? "" : "s"}`,
          after: diffLabel,
          isComplex: true,
          isMajor: key === "itinerary" || key === "gallery",
        });
      }
      return;
    }

    // Objects comparison (e.g. announcement, socialLinks)
    if (
      typeof initialVal === "object" &&
      initialVal !== null &&
      typeof currentVal === "object" &&
      currentVal !== null
    ) {
      if (JSON.stringify(initialVal) !== JSON.stringify(currentVal)) {
        changes.push({
          field: key,
          label: FIELD_LABELS[key] || key,
          before: "Previous configuration",
          after: "Updated configuration",
          isComplex: true,
          isMajor: true,
        });
      }
      return;
    }

    // Scalar values comparison
    const norm1 = initialVal === undefined || initialVal === null ? "" : String(initialVal).trim();
    const norm2 = currentVal === undefined || currentVal === null ? "" : String(currentVal).trim();

    // Check numerical equality
    const num1 = Number(initialVal);
    const num2 = Number(currentVal);
    const bothNumbers = !isNaN(num1) && !isNaN(num2) && norm1 !== "" && norm2 !== "";

    const isDifferent = bothNumbers ? num1 !== num2 : norm1 !== norm2;

    if (isDifferent) {
      const isPrice =
        key.toLowerCase().includes("price") ||
        key.toLowerCase().includes("rate") ||
        key.toLowerCase().includes("charge");

      const isStatus = key === "isActive" || key === "isAvailable";

      let beforeText = formatValue(key, initialVal);
      let afterText = formatValue(key, currentVal);

      if (isStatus) {
        beforeText = initialVal ? "Live / Published" : "Draft / Hidden";
        afterText = currentVal ? "Live / Published" : "Draft / Hidden";
      }

      changes.push({
        field: key,
        label: FIELD_LABELS[key] || key,
        before: beforeText,
        after: afterText,
        isMajor: isPrice || isStatus || key.includes("phone") || key.includes("whatsapp"),
      });
    }
  });

  const summaryList = changes.map(
    (c) => `${c.label}: ${c.before} → ${c.after}`
  );

  return {
    isNew: false,
    hasChanges: changes.length > 0,
    changes,
    summaryList,
  };
}

