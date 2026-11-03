/**
 * In-memory Mock Data Store for Admin Modules without backend routes yet:
 * - Video Reviews
 * - Cabs Fleet
 * - Hero Slide
 * - Hotels & Flights Deals
 * - Newsletter Subscribers
 * - Site Settings
 *
 * Persists in-memory for the current browser session.
 * All field names match future MongoDB Mongoose models.
 */

// 1. Initial Video Reviews
let initialVideoReviews = [
  {
    id: "vid-1",
    customerName: "Rahul Sharma",
    city: "Gwalior",
    tripName: "Goa Beach Holiday",
    youtubeUrl: "https://www.youtube.com/shorts/RBJuFF0MF2M",
    rating: 5,
    quote: "Breathtaking private cab transfers & North Goa beachfront stay planned by YTC!",
    coverImage: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80",
    isVerified: true,
    order: 1,
    isActive: true,
  },
  {
    id: "vid-2",
    customerName: "Priya Verma",
    city: "Bhopal",
    tripName: "Kerala Backwaters Trip",
    youtubeUrl: "https://www.youtube.com/shorts/JWQeO5T8DPs",
    rating: 5,
    quote: "The Alleppey houseboat experience & Munnar tea hills were completely hassle-free.",
    coverImage: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80",
    isVerified: true,
    order: 2,
    isActive: true,
  },
  {
    id: "vid-3",
    customerName: "Amit Patel",
    city: "Ahmedabad",
    tripName: "Kashmir Paradise Tour",
    youtubeUrl: "https://www.youtube.com/shorts/LIVCWqAk_ls",
    rating: 5,
    quote: "Dal Lake shikara ride and snowy Gulmarg gondola. 10/10 coordination by YTC team!",
    coverImage: "https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=800&q=80",
    isVerified: true,
    order: 3,
    isActive: true,
  },
  {
    id: "vid-4",
    customerName: "Sneha Kulkarni",
    city: "Pune",
    tripName: "Manali Snow Vacation",
    youtubeUrl: "https://www.youtube.com/shorts/SJd1DN9Jjuw",
    rating: 5,
    quote: "Rohtang Pass snow activities and Solang valley adventures. Highly recommended!",
    coverImage: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80",
    isVerified: true,
    order: 4,
    isActive: true,
  },
];

// 2. Initial Cabs Fleet
let initialCabs = [
  {
    id: "cab-1",
    name: "Sedan (Dzire / Etios / Aura)",
    type: "Sedan",
    seats: "4 Passengers",
    ratePerKm: 12,
    driverCharge: 400,
    airportPickupRate: 999,
    features: ["Chilled AC", "Music System", "Clean Interiors", "Luggage Boot Space"],
    luggageCapacity: "2 Large Bags + 2 Handbags",
    image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80",
    isAvailable: true,
    order: 1,
  },
  {
    id: "cab-2",
    name: "SUV (Innova Crysta / Ertiga)",
    type: "SUV",
    seats: "6 - 7 Passengers",
    ratePerKm: 18,
    driverCharge: 500,
    airportPickupRate: 1599,
    features: ["Dual AC Blower", "Reclining Captain Seats", "Spacious Legroom", "Roof Carrier Available"],
    luggageCapacity: "4-5 Large Bags",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80",
    isAvailable: true,
    order: 2,
  },
  {
    id: "cab-3",
    name: "Luxury Chauffeur (Mercedes / BMW)",
    type: "Luxury",
    seats: "4 Passengers",
    ratePerKm: 45,
    driverCharge: 800,
    airportPickupRate: 3999,
    features: ["Uniformed Chauffeur", "Climate Control", "Premium Leather Seats", "Bottled Water & Wi-Fi"],
    luggageCapacity: "3 Medium Bags",
    image: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=80",
    isAvailable: true,
    order: 3,
  },
  {
    id: "cab-4",
    name: "Tempo Traveller (12 - 26 Seater)",
    type: "Tempo Traveller",
    seats: "12 to 26 Seats",
    ratePerKm: 25,
    driverCharge: 600,
    airportPickupRate: 2799,
    features: ["Pushback Luxury Seats", "LED TV & Sound", "Ample Luggage Boot", "Charging Points on Every Seat"],
    luggageCapacity: "10-15 Large Bags",
    image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=800&q=80",
    isAvailable: true,
    order: 4,
  },
];

// 3. Initial Hero Configuration
let initialHero = {
  id: "hero-main",
  heading: "EXPLORE THE WORLD, YOUR WAY",
  subheading: "Custom domestic & international tours, verified hotels, luxury cabs, and 24/7 dedicated travel support crafted for unforgettable memories.",
  backgroundImage: "/hero-beach.jpg?v=3",
  ctaPrimaryText: "Plan Your Trip",
  ctaPrimaryLink: "#plan-trip",
  ctaSecondaryText: "Chat on WhatsApp",
  ctaSecondaryLink: "whatsapp",
  isActive: true,
};

// 4. Initial Hotel & Flight Deals
let initialHotelDeals = [
  {
    id: "deal-1",
    name: "Taj Lake Palace & City Luxury Stay",
    city: "Udaipur",
    starRating: 5,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
    startingPrice: 12500,
    description: "Iconic royal palace stay on Lake Pichola with complimentary breakfast, boat transfers, and heritage walk.",
    isActive: true,
    order: 1,
  },
  {
    id: "deal-2",
    name: "Beachfront Villa & Pool Resort",
    city: "Goa (Candolim)",
    starRating: 4,
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
    startingPrice: 5999,
    description: "Direct beach access with private pool, sunset terrace dining, and complimentary airport transfers.",
    isActive: true,
    order: 2,
  },
  {
    id: "deal-3",
    name: "Munnar Misty Tea Garden Resort",
    city: "Kerala",
    starRating: 4,
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80",
    startingPrice: 4200,
    description: "Wake up amidst rolling tea plantations with organic spice garden tours and Ayurvedic spa therapies.",
    isActive: true,
    order: 3,
  },
  {
    id: "deal-4",
    name: "Snow Valley Himalayan Retreat",
    city: "Manali",
    starRating: 4,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80",
    startingPrice: 3800,
    description: "Panoramic mountain valley views, wooden heated chalets, campfire bonfires, and apple orchard treks.",
    isActive: true,
    order: 4,
  },
];

// 5. Initial Newsletter Subscribers
let initialSubscribers = [
  {
    id: "sub-1",
    email: "traveler.rohit@gmail.com",
    subscribedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    status: "subscribed",
  },
  {
    id: "sub-2",
    email: "ananya.sharma92@outlook.com",
    subscribedAt: new Date(Date.now() - 86400000 * 4).toISOString(),
    status: "subscribed",
  },
  {
    id: "sub-3",
    email: "vikram.mehta@yahoo.com",
    subscribedAt: new Date(Date.now() - 86400000 * 7).toISOString(),
    status: "subscribed",
  },
  {
    id: "sub-4",
    email: "pooja.verma88@gmail.com",
    subscribedAt: new Date(Date.now() - 86400000 * 12).toISOString(),
    status: "subscribed",
  },
  {
    id: "sub-5",
    email: "harsh.travels@techmail.com",
    subscribedAt: new Date(Date.now() - 86400000 * 18).toISOString(),
    status: "unsubscribed",
  },
];

// 6. Initial Site Settings
let initialSettings = {
  whatsappNumber: "+91 9876543210",
  phone: "+91 9876543210",
  email: "contact@yougotravel.com",
  address: "123 Travel Lane, Gwalior, Madhya Pradesh 474001, India",
  mapLink: "https://maps.google.com/?q=Gwalior+Madhya+Pradesh",
  socialLinks: {
    instagram: "https://instagram.com/yougotravel",
    facebook: "https://facebook.com/yougotravel",
    youtube: "https://youtube.com/@yougotravel",
    linkedin: "https://linkedin.com/company/yougotravel",
  },
  announcement: {
    text: "Flat ₹2,000 OFF on all Kashmir & Kerala family tour packages this month! Use code: YTCFAMILY",
    link: "/tours/domestic",
    isActive: true,
  },
  footerTagline: "#We Create Memories & Build Careers#",
};

/**
 * In-memory Mock Data Store
 */
export const adminMockStore = {
  videoReviews: [...initialVideoReviews],
  cabs: [...initialCabs],
  hero: { ...initialHero },
  hotelDeals: [...initialHotelDeals],
  subscribers: [...initialSubscribers],
  settings: { ...initialSettings },
};

// Helper to simulate network latency for realism
export const delay = (ms = 150) => new Promise((resolve) => setTimeout(resolve, ms));

