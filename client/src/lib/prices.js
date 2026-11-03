/**
 * Central Price Configuration for YTC - YouGo Travel Company
 * All prices are stored in INR (Indian Rupees) as plain numbers.
 */

/**
 * Formats an amount into standard Indian currency format (e.g. ₹69,999 and ₹1,24,999).
 * Uses Intl.NumberFormat("en-IN") with Indian grouping (3 digits, then 2 digits).
 * 
 * @param {number|string} amount - Price amount in INR
 * @returns {string} Formatted INR currency string
 */
export function formatINR(amount) {
  if (amount === undefined || amount === null || isNaN(Number(amount))) return "₹0";
  const num = typeof amount === "number" ? amount : Number(String(amount).replace(/[^0-9.]/g, ""));
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(num);
}

export const formatPrice = formatINR;

/**
 * Central Package Prices in INR (numbers only)
 */
export const PACKAGE_PRICES = {
  "beach-escape": 69999,
  "mountain-adventure": 54999,
  "city-break": 49999,
  "cultural-journey": 89999,
};

/**
 * Domestic Tour Prices in INR (numbers only)
 */
export const DOMESTIC_TOUR_PRICES = {
  "kashmir-paradise": 18999,
  "kerala-backwaters": 15499,
  "rajasthan-royal": 22999,
  "himachal-shimla-manali": 14999,
  "goa-beach-bliss": 11999,
  "ladakh-expedition": 28500,
  "andaman-islands": 26999,
  "golden-triangle": 13999,
  "darjeeling-gangtok": 19999,
  "amritsar-golden-temple": 8999,
  "varanasi-ayodhya": 12499,
};

/**
 * International Tour Prices in INR (numbers only)
 */
export const INTERNATIONAL_TOUR_PRICES = {
  "maldives-luxury": 66000,
  "dubai-abu-dhabi": 58000,
  "bali-indonesia": 54000,
  "swiss-paris": 116000,
  "thailand-phuket-krabi": 41500,
  "singapore-sentosa": 51500,
  "turkey-cappadocia": 95000,
  "vietnam-halong-bay": 49900,
};

/**
 * Destination Starting Prices in INR (numbers only)
 */
export const DESTINATION_PRICES = {
  "maldives": 69999,
  "bali": 54999,
  "santorini": 79999,
  "new-york": 74999,
};

/**
 * Plan Your Trip Budget Ranges (stored in INR only)
 */
export const BUDGET_RANGES = [
  {
    id: "budget-1",
    minINR: 10000,
    maxINR: 25000,
    label: `${formatINR(10000)} – ${formatINR(25000)} per person`,
    value: "₹10,000 – ₹25,000 per person",
  },
  {
    id: "budget-2",
    minINR: 25000,
    maxINR: 50000,
    label: `${formatINR(25000)} – ${formatINR(50000)} per person`,
    value: "₹25,000 – ₹50,000 per person",
  },
  {
    id: "budget-3",
    minINR: 50000,
    maxINR: 100000,
    label: `${formatINR(50000)} – ${formatINR(100000)} per person`,
    value: "₹50,000 – ₹1,00,000 per person",
  },
  {
    id: "budget-4",
    minINR: 100000,
    maxINR: null,
    label: `${formatINR(100000)}+ Luxury Experience`,
    value: "₹1,00,000+ Luxury Experience",
  },
];
