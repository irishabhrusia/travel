"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  MapPin,
  Clock,
  Star,
  ArrowRight,
  CheckCircle2,
  XCircle,
  X,
  Phone,
  ShieldCheck,
  Sparkles,
  Search,
  Filter,
  Compass,
  Calendar,
  Info,
  ChevronRight,
  Check,
  MessageCircle,
} from "lucide-react";
import Price from "@/app/component/common/Price";
import { SlideUp, AnimateIn } from "@/app/component/animations";
import {
  DOMESTIC_TOUR_PRICES,
  INTERNATIONAL_TOUR_PRICES,
  formatINR,
} from "@/lib/prices";
import { getPackages } from "@/lib/api";
import { useSettings } from "@/context/SettingsContext";
import { siteConfig } from "@/lib/siteConfig";

// Comprehensive fallback catalog combining domestic and international packages
const DEFAULT_PACKAGES = [
  // Domestic
  {
    id: "kashmir-paradise",
    slug: "kashmir-paradise",
    title: "Kashmir Paradise & Valley Tour",
    category: "domestic",
    location: "Srinagar, Gulmarg & Pahalgam",
    destinationName: "Kashmir",
    duration: "6 Days / 5 Nights",
    durationDays: 6,
    price: DOMESTIC_TOUR_PRICES["kashmir-paradise"] ? Math.round(DOMESTIC_TOUR_PRICES["kashmir-paradise"] * 1.2) : 22999,
    discountedPrice: DOMESTIC_TOUR_PRICES["kashmir-paradise"] || 18999,
    rating: 4.9,
    reviews: 420,
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80",
    description: "Experience the Heaven on Earth with iconic Dal Lake Shikara ride, luxury houseboat stay, Gulmarg Gondola snow ride, and Pahalgam Betaab Valley.",
    highlights: ["Dal Lake Houseboat Stay", "Gulmarg Gondola Ride (Phase 1 & 2)", "Pahalgam Betaab & Aru Valley", "Shikara Ride at Sunset", "All Transfers in Private Cab"],
    inclusions: ["5 Nights accommodation (1N Houseboat + 4N Deluxe Hotel)", "Daily Buffet Breakfast & Dinner", "Shikara Ride on Dal Lake", "Private AC Cab for all transfers and sightseeing", "All toll tax, parking, and driver allowances"],
    exclusions: ["Flight / Train tickets", "Gulmarg Gondola ticket", "Pony rides / Union cabs in Pahalgam", "Personal expenses and laundry", "Any monument entry fees"],
    itinerary: [
      { day: 1, title: "Arrival in Srinagar & Dal Lake Houseboat", description: "Arrive at Srinagar airport. Meet our executive and transfer to a luxury houseboat on Dal Lake. Enjoy a serene sunset Shikara ride." },
      { day: 2, title: "Srinagar to Gulmarg Meadow of Flowers", description: "Drive to Gulmarg. Experience the world's highest cable car Gondola ride up to Apharwat Peak. Overnight in Gulmarg or Srinagar." },
      { day: 3, title: "Pahalgam Valley Exploration", description: "Drive to Pahalgam via saffron fields. Visit Betaab Valley, Chandanwari, and Aru Valley. Enjoy riverside pine forests." },
      { day: 4, title: "Pahalgam to Srinagar Mughal Gardens", description: "Return to Srinagar. Visit Shalimar Bagh, Nishat Bagh, and Chashme Shahi Mughal Gardens overlooking Dal Lake." },
      { day: 5, title: "Day Excursion to Sonamarg Golden Meadow", description: "Drive to Sonamarg, gateway to Ladakh. View Thajiwas Glacier and Sindh river valley. Return to Srinagar." },
      { day: 6, title: "Departure from Srinagar", description: "After breakfast, pack memories and transfer to Srinagar Airport for your onward journey." }
    ]
  },
  {
    id: "kerala-backwaters",
    slug: "kerala-backwaters",
    title: "Kerala Backwaters & Munnar Hills",
    category: "domestic",
    location: "Cochin, Munnar, Thekkady & Alleppey",
    destinationName: "Kerala",
    duration: "5 Days / 4 Nights",
    durationDays: 5,
    price: DOMESTIC_TOUR_PRICES["kerala-backwaters"] ? Math.round(DOMESTIC_TOUR_PRICES["kerala-backwaters"] * 1.2) : 18500,
    discountedPrice: DOMESTIC_TOUR_PRICES["kerala-backwaters"] || 15499,
    rating: 4.8,
    reviews: 380,
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80",
    description: "Cruise the emerald backwaters in a private luxury houseboat, breathe in aromatic tea gardens of Munnar, and watch spice plantations in Thekkady.",
    highlights: ["Alleppey Houseboat with All Meals", "Munnar Tea Gardens & Mattupetty Dam", "Periyar Wildlife Sanctuary", "Traditional Kathakali Show", "Private AC Cab for Sightseeing"],
    inclusions: ["3 Nights Hotel + 1 Night Private Houseboat", "All meals on Houseboat (Breakfast, Lunch, Dinner)", "Breakfast at Munnar & Thekkady hotels", "Private AC vehicle throughout the tour", "Sightseeing per itinerary"],
    exclusions: ["Airfare / Train tickets", "Entry tickets to tea museums or spice gardens", "Boating charges in Periyar", "Tips and personal expenses"],
    itinerary: [
      { day: 1, title: "Cochin to Munnar (Hill Station)", description: "Arrive at Cochin, scenic drive past Cheeyappara Waterfalls to Munnar. Evening at leisure." },
      { day: 2, title: "Munnar Tea Estates & Mattupetty", description: "Full day sightseeing: Mattupetty Dam, Echo Point, Tea Museum, and Eravikulam National Park." },
      { day: 3, title: "Munnar to Thekkady Spice Hills", description: "Drive to Thekkady. Visit spice plantations and enjoy boat ride on Periyar Lake." },
      { day: 4, title: "Thekkady to Alleppey Houseboat", description: "Board traditional Kerala houseboat at Alleppey. Cruise tranquil palm-fringed canals. Fresh Kerala dinner on board." },
      { day: 5, title: "Alleppey to Cochin Departure", description: "Check out after breakfast, transfer to Cochin airport or railway station." }
    ]
  },
  {
    id: "rajasthan-royal",
    slug: "rajasthan-royal",
    title: "Royal Rajasthan Heritage Tour",
    category: "domestic",
    location: "Jaipur, Udaipur, Jodhpur & Jaisalmer",
    destinationName: "Rajasthan",
    duration: "7 Days / 6 Nights",
    durationDays: 7,
    price: DOMESTIC_TOUR_PRICES["rajasthan-royal"] ? Math.round(DOMESTIC_TOUR_PRICES["rajasthan-royal"] * 1.2) : 27500,
    discountedPrice: DOMESTIC_TOUR_PRICES["rajasthan-royal"] || 22999,
    rating: 4.9,
    reviews: 510,
    image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=800&q=80",
    description: "Relive royalty with majestic fort tours, royal palace stays, Udaipur romantic lake boat cruises, and Jaisalmer desert camel safari under the stars.",
    highlights: ["Amer Fort & Hawa Mahal", "Lake Pichola Sunset Boat Ride", "Sam Sand Dunes Camel Safari", "Rajasthani Cultural Dance & Gala Dinner", "Heritage Hotel Stays"],
    inclusions: ["6 Nights accommodation in heritage hotels & desert camp", "Daily breakfast & desert camp dinner with folk dance", "Camel ride on Sam Sand Dunes", "Private AC sedan / SUV with seasoned chauffeur", "Intercity toll and parking"],
    exclusions: ["Monument entrance fees & camera fees", "Jeep safari upgrade on dunes", "Lunches and drinks", "Airfare to/from Rajasthan"],
    itinerary: [
      { day: 1, title: "Arrival in Jaipur - Pink City", description: "Check in to heritage hotel. Evening visit to Birla Temple and Chokhi Dhani ethnic resort." },
      { day: 2, title: "Jaipur Forts & Palaces", description: "Visit Amer Fort, Jal Mahal, City Palace, Jantar Mantar observatory, and iconic Hawa Mahal." },
      { day: 3, title: "Jaipur to Jodhpur - Blue City", description: "Drive to Jodhpur. Explore mighty Mehrangarh Fort, Jaswant Thada, and Umaid Bhawan Palace museum." },
      { day: 4, title: "Jodhpur to Jaisalmer Desert Sands", description: "Head into Thar Desert. Check in to luxury Swiss tent at Sam Sand Dunes. Enjoy sunset camel safari and cultural folk music." },
      { day: 5, title: "Jaisalmer Golden Fort to Jodhpur", description: "Tour Jaisalmer Sonar Qila and Patwon ki Haveli before heading towards Udaipur." },
      { day: 6, title: "Romantic Udaipur City of Lakes", description: "Visit City Palace, Saheliyon ki Bari, and take a sunset boat ride on Lake Pichola." },
      { day: 7, title: "Departure from Udaipur", description: "Breakfast at hotel, free time for handicrafts shopping, transfer to Udaipur airport." }
    ]
  },
  {
    id: "himachal-shimla-manali",
    slug: "himachal-shimla-manali",
    title: "Himachal Wonders (Shimla & Manali)",
    category: "domestic",
    location: "Shimla, Kufri, Manali & Solang",
    destinationName: "Himachal",
    duration: "6 Days / 5 Nights",
    durationDays: 6,
    price: DOMESTIC_TOUR_PRICES["himachal-shimla-manali"] ? Math.round(DOMESTIC_TOUR_PRICES["himachal-shimla-manali"] * 1.2) : 17999,
    discountedPrice: DOMESTIC_TOUR_PRICES["himachal-shimla-manali"] || 14999,
    rating: 4.7,
    reviews: 460,
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
    description: "Towering pine forests, snow-clad mountain peaks, Solang Valley adventure sports, Atal Tunnel, and serene Himalayan apple orchards.",
    highlights: ["Solang Valley Adventure Sports", "Atal Tunnel & Sissu Valley Day Trip", "Kufri Snow Viewpoint", "Mall Road Evening Walks", "Daily Breakfast & Dinner Included"],
    inclusions: ["5 Nights hotel stay in 3/4 star properties", "Daily breakfast and dinner", "Individual private cab for transfers and sightseeing", "Rohtang / Atal Tunnel permits guidance", "Driver charges & road taxes"],
    exclusions: ["Adventure sports fees (paragliding, skiing, ATV)", "Rohtang Pass green cess fee", "Lunch and personal expenses"],
    itinerary: [
      { day: 1, title: "Delhi / Chandigarh to Shimla", description: "Scenic uphill drive into the Himalayas. Arrive and check into your Shimla hotel." },
      { day: 2, title: "Shimla & Kufri Snow Excursion", description: "Visit Kufri adventure park and snow viewpoints. Evening walk on Ridge and Mall Road." },
      { day: 3, title: "Shimla to Manali via Kullu Valley", description: "Scenic drive passing Pandoh Dam, Hanogi Mata temple, and Kullu shawl weaving centers." },
      { day: 4, title: "Solang Valley & Atal Tunnel", description: "Experience Solang Valley adventure sports and drive through engineering marvel Atal Tunnel to Sissu." },
      { day: 5, title: "Manali Local Sightseeing", description: "Visit Hadimba Devi temple, Manu temple, Vashisht hot water springs, and Tibetan monastery." },
      { day: 6, title: "Manali to Chandigarh / Delhi Departure", description: "Depart with memories of snow-capped mountains and alpine valleys." }
    ]
  },
  {
    id: "goa-beach-bliss",
    slug: "goa-beach-bliss",
    title: "Goa Beach, Cruise & Party Escape",
    category: "domestic",
    location: "North Goa & South Goa",
    destinationName: "Goa",
    duration: "4 Days / 3 Nights",
    durationDays: 4,
    price: DOMESTIC_TOUR_PRICES["goa-beach-bliss"] ? Math.round(DOMESTIC_TOUR_PRICES["goa-beach-bliss"] * 1.2) : 14500,
    discountedPrice: DOMESTIC_TOUR_PRICES["goa-beach-bliss"] || 11999,
    rating: 4.8,
    reviews: 620,
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80",
    description: "Sun, sand, and ocean breezes. Relax on pristine beaches, enjoy watersports at Baga/Calangute, explore Portuguese churches, and take a sunset river cruise.",
    highlights: ["Mandovi River Sunset Cruise", "Calangute & Baga Beach Watersports", "Old Goa Heritage Basilicas", "Resort Stay with Swimming Pool", "Airport / Railway Station Transfers"],
    inclusions: ["3 Nights at premium beach resort with pool", "Daily buffet breakfast", "Mandovi River cruise tickets", "North and South Goa sightseeing in private AC car", "Airport / Madgaon station pickup and drop"],
    exclusions: ["Flight tickets", "Watersports package fees", "Nightclub covers and alcohol", "Personal expenses"],
    itinerary: [
      { day: 1, title: "Arrival in Goa & Beach Relaxation", description: "Pickup from airport/railway station. Check in to resort. Evening stroll along Calangute Beach." },
      { day: 2, title: "North Goa Beaches & Forts", description: "Visit Fort Aguada, Chapora Fort (Dil Chahta Hai point), Anjuna beach flea market, and Baga beach." },
      { day: 3, title: "South Goa Heritage & River Cruise", description: "Explore Old Goa Basilica of Bom Jesus, Se Cathedral, Miramar Beach, and sunset Mandovi river cruise." },
      { day: 4, title: "Departure from Goa", description: "Relax by the pool, souvenir shopping, and transfer to airport." }
    ]
  },
  {
    id: "ladakh-expedition",
    slug: "ladakh-expedition",
    title: "Leh Ladakh Himalayan Expedition",
    category: "domestic",
    location: "Leh, Nubra Valley & Pangong Lake",
    destinationName: "Ladakh",
    duration: "7 Days / 6 Nights",
    durationDays: 7,
    price: DOMESTIC_TOUR_PRICES["ladakh-expedition"] ? Math.round(DOMESTIC_TOUR_PRICES["ladakh-expedition"] * 1.2) : 34000,
    discountedPrice: DOMESTIC_TOUR_PRICES["ladakh-expedition"] || 28500,
    rating: 4.9,
    reviews: 290,
    image: "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=800&q=80",
    description: "The ultimate road adventure. Cross Khardung La (world highest motorable pass), camp beside the surreal blue waters of Pangong Lake, and ride double-humped camels.",
    highlights: ["Pangong Lake Luxury Camp Stay", "Khardung La Pass (17,582 ft)", "Nubra Valley Hunder Sand Dunes", "Magnetic Hill & Hall of Fame", "Oxygen Cylinder & First Aid Support"],
    inclusions: ["6 Nights accommodation (Leh hotel + Nubra Swiss tents + Pangong luxury camp)", "Daily breakfast and dinner", "Non-AC Scorpio / Innova suited for rugged terrain", "Inner Line Permits and Wildlife fees", "Emergency oxygen support in vehicle"],
    exclusions: ["Airfare to/from Leh", "Double-humped camel ride in Hunder", "Rafting in Zanskar", "Personal gear and thermal clothing"],
    itinerary: [
      { day: 1, title: "Arrival in Leh & Acclimatization", description: "Fly into Leh (11,500 ft). Strict rest for acclimatization. Evening short walk to Leh Market and Shanti Stupa." },
      { day: 2, title: "Leh Local & Sham Valley", description: "Visit Hall of Fame war memorial, Magnetic Hill, confluence of Indus & Zanskar rivers (Sangam), and Gurudwara Pathar Sahib." },
      { day: 3, title: "Leh to Nubra Valley via Khardung La", description: "Drive across Khardung La Pass (17,582 ft). Arrive in Nubra, visit Diskit Monastery and ride Bactrian camels on Hunder dunes." },
      { day: 4, title: "Nubra Valley to Pangong Tso Lake", description: "Drive along Shyok River to surreal Pangong Lake (14,270 ft). Watch the lake change shades of blue. Overnight camp stay." },
      { day: 5, title: "Pangong Lake to Leh via Chang La", description: "Sunrise photography at Pangong Lake. Cross Chang La Pass (17,590 ft), visit Thiksey Monastery, and return to Leh." },
      { day: 6, title: "Leh Monasteries & Free Exploration", description: "Visit Shey Palace and Hemis Monastery. Free evening for shopping pashmina and apricots." },
      { day: 7, title: "Departure from Leh", description: "Transfer to Kushok Bakula Rimpochee Airport for early morning flight." }
    ]
  },
  {
    id: "andaman-islands",
    slug: "andaman-islands",
    title: "Andaman Emerald Islands & Beaches",
    category: "domestic",
    location: "Port Blair, Havelock & Neil Island",
    destinationName: "Andaman",
    duration: "6 Days / 5 Nights",
    durationDays: 6,
    price: DOMESTIC_TOUR_PRICES["andaman-islands"] ? Math.round(DOMESTIC_TOUR_PRICES["andaman-islands"] * 1.2) : 32000,
    discountedPrice: DOMESTIC_TOUR_PRICES["andaman-islands"] || 26999,
    rating: 4.9,
    reviews: 340,
    image: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=800&q=80",
    description: "Turquoise waters and white powdery beaches. Visit Asia's best Radhanagar Beach, witness Cellular Jail Light & Sound show, and cruise on luxury Catamaran.",
    highlights: ["Radhanagar Beach Sunset", "Cellular Jail Historical Tour", "Luxury Cruise (Makruzz/Green Ocean)", "Elephant Beach Snorkeling Trip", "Beachside Resort Accommodations"],
    inclusions: ["5 Nights hotel & beach resort stays", "Daily breakfast at all hotels", "Inter-island luxury ferry tickets (Makruzz / Green Ocean)", "All entry tickets and boat permits", "Private AC transfers on each island"],
    exclusions: ["Airfare to Port Blair", "Scuba diving / Sea walk charges", "Lunches and dinners (except specified)"],
    itinerary: [
      { day: 1, title: "Arrival in Port Blair & Cellular Jail", description: "Pickup and check in. Visit Cellular Jail and witness the poignant Light & Sound show in the evening." },
      { day: 2, title: "Port Blair to Havelock Island", description: "Board high-speed Catamaran to Havelock Island. Afternoon relaxation at world-famous Radhanagar Beach." },
      { day: 3, title: "Elephant Beach Snorkeling Adventure", description: "Speedboat excursion to Elephant Beach. Snorkel coral reefs, try jet skiing or sea walk." },
      { day: 4, title: "Havelock to Neil Island", description: "Cruise to tranquil Neil Island. Visit Bharatpur beach, Laxmanpur beach sunset, and Natural Coral Rock Bridge." },
      { day: 5, title: "Neil Island to Port Blair", description: "Return ferry to Port Blair. Visit Chidiya Tapu for sunset views." },
      { day: 6, title: "Departure from Port Blair", description: "Transfer to Veer Savarkar International Airport with unforgettable tropical memories." }
    ]
  },

  // International
  {
    id: "maldives-luxury",
    slug: "maldives-luxury",
    title: "Maldives Luxury Overwater Villa Escape",
    category: "international",
    location: "Maldives Atolls",
    destinationName: "Maldives",
    duration: "5 Days / 4 Nights",
    durationDays: 5,
    price: INTERNATIONAL_TOUR_PRICES["maldives-luxury"] ? Math.round(INTERNATIONAL_TOUR_PRICES["maldives-luxury"] * 1.2) : 79000,
    discountedPrice: INTERNATIONAL_TOUR_PRICES["maldives-luxury"] || 66000,
    rating: 4.9,
    reviews: 580,
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80",
    description: "Step into paradise with private lagoon overwater villas, all-inclusive gourmet dining, coral reef snorkeling, and romantic sunset dolphin cruises.",
    highlights: ["Private Water Villa Stay", "Airport Speedboat Transfer Included", "All Meals & Alcoholic/Non-Alcoholic Beverages", "Complimentary Snorkeling Gear & Guide", "Visa on Arrival Assistance"],
    inclusions: ["4 Nights in Luxury Overwater Villa", "All-Inclusive Plan (Breakfast, Lunch, Dinner, Unlimited Premium Drinks)", "Return Airport Speedboat / Seaplane Transfers", "Sunset Dolphin Cruise", "Green Tax & Service Charges"],
    exclusions: ["International Flights", "Spa treatments", "Motorized watersports", "Travel insurance"],
    itinerary: [
      { day: 1, title: "Arrival in Malé & Speedboat Transfer", description: "Warm greeting at Velana International Airport. Scenic speedboat ride to your private island resort. Check into your Overwater Villa." },
      { day: 2, title: "Lagoon Snorkeling & Beach Relaxation", description: "Dive into crystal turquoise lagoon directly from your villa deck. Guided house reef snorkeling to see reef sharks and sea turtles." },
      { day: 3, title: "Sunset Dolphin Cruise & Candlelight Dinner", description: "Relax at the infinity pool. Late afternoon cruise into the Indian Ocean to watch wild spinner dolphins. Private 4-course beach dinner." },
      { day: 4, title: "Spa Wellness & Water Sports", description: "Enjoy complimentary paddleboarding and kayaking. Rejuvenate with balinese spa treatments." },
      { day: 5, title: "Departure to Malé Airport", description: "Breakfast overlooking the ocean. Speedboat transfer back to airport for your flight home." }
    ]
  },
  {
    id: "dubai-abu-dhabi",
    slug: "dubai-abu-dhabi",
    title: "Dubai & Abu Dhabi Grand Extravaganza",
    category: "international",
    location: "Dubai & Abu Dhabi, UAE",
    destinationName: "Dubai",
    duration: "6 Days / 5 Nights",
    durationDays: 6,
    price: INTERNATIONAL_TOUR_PRICES["dubai-abu-dhabi"] ? Math.round(INTERNATIONAL_TOUR_PRICES["dubai-abu-dhabi"] * 1.2) : 69000,
    discountedPrice: INTERNATIONAL_TOUR_PRICES["dubai-abu-dhabi"] || 58000,
    rating: 4.8,
    reviews: 640,
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80",
    description: "Ascend Burj Khalifa 124th floor, race through the desert sands on 4x4 dune safari with BBQ dinner, cruise Dubai Marina on a luxury yacht, and visit Sheikh Zayed Grand Mosque.",
    highlights: ["Burj Khalifa 124th Floor Ticket", "Desert Safari with Dune Bashing & BBQ", "Marina Luxury Yacht Cruise with Dinner", "Abu Dhabi City Tour & Grand Mosque", "UAE Tourist Visa Assistance Included"],
    inclusions: ["5 Nights in 4-Star Downtown / Marina Hotel", "Daily Buffet Breakfast", "Burj Khalifa 124/125th Floor Observation Deck Ticket", "4x4 Desert Safari with BBQ Dinner, Tanoura Dance & Fire Show", "Marina Dhow Cruise with Dinner", "Full Day Abu Dhabi Tour with Grand Mosque", "Return Airport Transfers in AC Coach"],
    exclusions: ["International Flight Tickets", "Tourism Dirham Fee (payable at hotel check-in)", "Optional Ferrari World or Museum of the Future tickets"],
    itinerary: [
      { day: 1, title: "Arrival in Dubai & Marina Dhow Cruise", description: "Arrive at Dubai International Airport. Check in. In the evening, enjoy a 2-hour Marina cruise with live entertainment and dinner." },
      { day: 2, title: "Dubai Half-Day City Tour & Burj Khalifa", description: "Visit Dubai Frame, Jumeirah Beach, and Burj Al Arab. Evening visit to Dubai Mall and ascend Burj Khalifa 124th floor for skyline views." },
      { day: 3, title: "Afternoon Desert Safari & Gala BBQ", description: "Morning free for shopping at Gold & Spice Souks. Afternoon 4x4 Land Cruiser dune bashing in Red Dunes, camel ride, and BBQ dinner show." },
      { day: 4, title: "Full Day Abu Dhabi City & Grand Mosque", description: "Day trip to Abu Dhabi. Marvel at the architectural masterpiece Sheikh Zayed Grand Mosque, Emirates Palace, and Corniche." },
      { day: 5, title: "Miracle Garden / Future Museum / Atlantis", description: "Visit Dubai Miracle Garden or futuristic Museum of the Future. Explore Palm Jumeirah monorail." },
      { day: 6, title: "Departure from Dubai", description: "Morning free for last minute shopping. Transfer to airport for flight." }
    ]
  },
  {
    id: "bali-indonesia",
    slug: "bali-indonesia",
    title: "Bali Tropical Island, Temples & Culture",
    category: "international",
    location: "Ubud, Kuta, Seminyak & Nusa Penida",
    destinationName: "Bali",
    duration: "6 Days / 5 Nights",
    durationDays: 6,
    price: INTERNATIONAL_TOUR_PRICES["bali-indonesia"] ? Math.round(INTERNATIONAL_TOUR_PRICES["bali-indonesia"] * 1.2) : 64000,
    discountedPrice: INTERNATIONAL_TOUR_PRICES["bali-indonesia"] || 54000,
    rating: 4.8,
    reviews: 490,
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80",
    description: "Lush green terraced rice fields in Ubud, Mount Batur sunrise trek, sacred Ulun Danu water temple, iconic Nusa Penida Kelingking beach, and vibrant Seminyak beach clubs.",
    highlights: ["Ubud Sacred Monkey Forest & Rice Terraces", "Nusa Penida Island Speedboat Day Tour", "Mount Batur Sunrise Jeep / Trek", "Balinese Traditional Massage Session", "All Private Airport & Hotel Shuttles"],
    inclusions: ["3 Nights Ubud Pool Villa + 2 Nights Seminyak Beach Resort", "Daily Breakfast", "Full-Day Nusa Penida Island Speedboat Tour with West Coast Sightseeing", "Kintamani & Ubud Cultural Tour", "Private AC vehicle with English speaking driver-guide"],
    exclusions: ["International Flights", "Bali Tourist Levy / Visa on Arrival fee ($35 USD)", "Personal water sports & lunches"],
    itinerary: [
      { day: 1, title: "Arrival in Bali & Ubud Villa Check-in", description: "Meet and greet at Denpasar Airport with flower garland. Transfer to your Ubud tropical villa." },
      { day: 2, title: "Ubud Cultural Tour & Tegalalang Rice Fields", description: "Visit Sacred Monkey Forest, Tegalalang Rice Terrace giant swing, Tegenungan Waterfall, and Ubud Art Market." },
      { day: 3, title: "Kintamani Volcano & Coffee Plantation", description: "View Mount Batur volcano and Lake Batur from Kintamani. Visit Luwak coffee plantation and Tirta Empul Holy Water Temple." },
      { day: 4, title: "Nusa Penida Island Speedboat Excursion", description: "Early morning speedboat to Nusa Penida. Visit T-Rex Kelingking Beach, Broken Beach, and Angel's Billabong. Transfer to Seminyak hotel." },
      { day: 5, title: "Tanah Lot Sunset Temple & Seminyak Beach", description: "Relax at Seminyak beaches or beach clubs. Afternoon visit to dramatic sea temple Tanah Lot for famous sunset." },
      { day: 6, title: "Departure from Bali", description: "Complimentary 60-min Balinese massage before transfer to Ngurah Rai Airport." }
    ]
  },
  {
    id: "swiss-paris",
    slug: "swiss-paris",
    title: "Swiss Alps & Paris Romantic Holidays",
    category: "international",
    location: "Zurich, Lucerne, Interlaken & Paris",
    destinationName: "Switzerland",
    duration: "7 Days / 6 Nights",
    durationDays: 7,
    price: INTERNATIONAL_TOUR_PRICES["swiss-paris"] ? Math.round(INTERNATIONAL_TOUR_PRICES["swiss-paris"] * 1.2) : 138000,
    discountedPrice: INTERNATIONAL_TOUR_PRICES["swiss-paris"] || 116000,
    rating: 4.9,
    reviews: 380,
    image: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80",
    description: "Europe dream journey: Mount Titlis cable car in Switzerland, Lake Lucerne cruise, high-speed TGV train to Paris, Seine River cruise, and Eiffel Tower summit views.",
    highlights: ["Mount Titlis Rotair Cable Car Ticket", "Lake Lucerne Scenic Cruise", "Paris Eiffel Tower 2nd Level Access", "Seine River Cruise with Audio Guide", "Schengen Visa Documentation Support"],
    inclusions: ["3 Nights in Switzerland (Zurich/Lucerne) + 3 Nights in Paris", "Daily Continental Breakfast", "Mount Titlis Cable Car with Ice Flyer", "Lucerne City Tour with Chapel Bridge & Lion Monument", "TGV High-Speed Train Ticket from Switzerland to Paris", "Eiffel Tower 2nd Floor ticket & Seine River Cruise", "Private/Shared Transfers per itinerary"],
    exclusions: ["International Flights from India", "Schengen Visa fee and Biometric appointment", "City tourist taxes", "Lunches & dinners"],
    itinerary: [
      { day: 1, title: "Arrival in Zurich - Welcome to Switzerland", description: "Arrive at Zurich Airport. Transfer to your hotel. Evening walk by Lake Zurich and historic Bahnhofstrasse." },
      { day: 2, title: "Lucerne & Mount Titlis Snow Adventure", description: "Drive to Engelberg. Board world's first revolving cable car Rotair to Mount Titlis (10,000 ft). Walk the Cliff Bridge and explore Glacier Cave. Lucerne city walk." },
      { day: 3, title: "Interlaken & Lauterbrunnen Valley", description: "Day trip to picturesque Interlaken tucked between Lake Thun and Lake Brienz, and 72 waterfalls of Lauterbrunnen." },
      { day: 4, title: "TGV Train to Paris - City of Lights", description: "Board high-speed TGV train to Paris. Check into Paris hotel. Evening romantic 1-hour cruise on River Seine." },
      { day: 5, title: "Eiffel Tower & Paris Grand Monuments", description: "Ascend Eiffel Tower 2nd floor for 360-degree views. Drive along Champs-Élysées, Arc de Triomphe, Louvre exterior, and Notre Dame." },
      { day: 6, title: "Disneyland Paris or Versailles Palace", description: "Optional excursion to magical Disneyland Paris or the opulent Palace of Versailles and royal gardens." },
      { day: 7, title: "Departure from Paris", description: "Morning free for French perfumes and pastries shopping. Transfer to Charles de Gaulle Airport." }
    ]
  },
  {
    id: "thailand-phuket-krabi",
    slug: "thailand-phuket-krabi",
    title: "Thailand Island Hopping (Phuket & Krabi)",
    category: "international",
    location: "Phuket, Phi Phi Islands & Krabi",
    destinationName: "Thailand",
    duration: "5 Days / 4 Nights",
    durationDays: 5,
    price: INTERNATIONAL_TOUR_PRICES["thailand-phuket-krabi"] ? Math.round(INTERNATIONAL_TOUR_PRICES["thailand-phuket-krabi"] * 1.2) : 49000,
    discountedPrice: INTERNATIONAL_TOUR_PRICES["thailand-phuket-krabi"] || 41500,
    rating: 4.7,
    reviews: 710,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    description: "Golden limestone karsts rising from crystal waters. Speedboat through Maya Bay (The Beach), snorkel with exotic fish in Phi Phi, and enjoy 4-Island tour in Krabi.",
    highlights: ["Phi Phi Islands Speedboat Tour with Lunch", "Krabi 4-Islands Sunset Boat Tour", "Phuket Big Buddha & Old Town Tour", "4-Star Beachside Resort Accommodations", "Visa on Arrival Guidance"],
    inclusions: ["2 Nights in Phuket + 2 Nights in Krabi (4-Star Resorts)", "Daily Breakfast", "Full-Day Phi Phi Island Speedboat Tour with Buffet Lunch", "Krabi 4-Island Speedboat Tour", "Ferry transfer between Phuket and Krabi", "Airport pickup & drop"],
    exclusions: ["International Flights", "National Marine Park entry fees (approx 400 THB/pax)", "Personal expenses and dinners"],
    itinerary: [
      { day: 1, title: "Arrival in Phuket & Patong Beach", description: "Arrive at Phuket Airport. Transfer to beach resort. Evening explore Bangla Road and Patong nightlife." },
      { day: 2, title: "Phi Phi Islands & Maya Bay Speedboat", description: "Speedboat across Andaman Sea. Visit Maya Bay, Viking Cave, Monkey Beach, and snorkel in turquoise waters. Buffet lunch on Phi Phi Don." },
      { day: 3, title: "Phuket to Krabi by Scenic Ferry", description: "Transfer to Krabi by ferry. Check in to Ao Nang beach resort. Relax with Thai foot massage and night street food market." },
      { day: 4, title: "Krabi 4 Islands Speedboat Tour", description: "Visit Chicken Island, Tup Island with connecting sandbar, Poda Island, and Phra Nang Cave Beach." },
      { day: 5, title: "Departure from Krabi", description: "Transfer to Krabi Airport for flight back to India." }
    ]
  },
  {
    id: "singapore-sentosa",
    slug: "singapore-sentosa",
    title: "Singapore City & Sentosa Island Fun",
    category: "international",
    location: "Marina Bay & Sentosa Island",
    destinationName: "Singapore",
    duration: "5 Days / 4 Nights",
    durationDays: 5,
    price: INTERNATIONAL_TOUR_PRICES["singapore-sentosa"] ? Math.round(INTERNATIONAL_TOUR_PRICES["singapore-sentosa"] * 1.2) : 62000,
    discountedPrice: INTERNATIONAL_TOUR_PRICES["singapore-sentosa"] || 51500,
    rating: 4.8,
    reviews: 430,
    image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=800&q=80",
    description: "The futuristic Garden City: Gardens by the Bay Cloud Forest & Supertree Grove, Universal Studios Singapore thrills, Sentosa Cable Car, and Marina Bay Sands SkyPark.",
    highlights: ["Universal Studios Singapore Day Pass", "Gardens by the Bay Flower Dome & Cloud Forest", "Sentosa Cable Car Round Trip", "Night Safari Adventure with Tram Ride", "Singapore E-Visa Assistance Included"],
    inclusions: ["4 Nights in centrally located 4-Star Singapore Hotel", "Daily Buffet Breakfast", "Universal Studios Singapore 1-Day Ticket", "Gardens by the Bay Double Conservatories Entry", "Sentosa Cable Car + Wings of Time show", "Return Airport Transfers in AC Coach"],
    exclusions: ["International flights", "Singapore Tourist Visa fee", "Lunches & dinners"],
    itinerary: [
      { day: 1, title: "Arrival in Singapore & Night Safari", description: "Land at world-class Changi Airport with Jewel waterfall. Transfer to hotel. Evening visit to world's first nocturnal Night Safari with tram ride." },
      { day: 2, title: "Singapore City Tour & Gardens by the Bay", description: "Visit Merlion Park, Chinatown, Little India. Afternoon in Gardens by the Bay: Flower Dome and misty Cloud Forest indoor waterfall." },
      { day: 3, title: "Universal Studios Singapore Thrills", description: "Full day in Universal Studios on Sentosa Island: Transformers 3D ride, Battlestar Galactica roller coaster, and Jurassic Park rapids." },
      { day: 4, title: "Sentosa Island Cable Car & Beach", description: "Scenic cable car into Sentosa. Visit S.E.A. Aquarium, Siloso Beach, and evening Wings of Time laser & water show." },
      { day: 5, title: "Changi Jewel & Departure", description: "Explore Jewel Changi indoor rain vortex and canopy park before departure flight." }
    ]
  },
  {
    id: "turkey-cappadocia",
    slug: "turkey-cappadocia",
    title: "Turkey Magic (Istanbul & Cappadocia)",
    category: "international",
    location: "Istanbul & Cappadocia",
    destinationName: "Turkey",
    duration: "7 Days / 6 Nights",
    durationDays: 7,
    price: INTERNATIONAL_TOUR_PRICES["turkey-cappadocia"] ? Math.round(INTERNATIONAL_TOUR_PRICES["turkey-cappadocia"] * 1.2) : 115000,
    discountedPrice: INTERNATIONAL_TOUR_PRICES["turkey-cappadocia"] || 95000,
    rating: 4.9,
    reviews: 320,
    image: "https://images.unsplash.com/photo-1527838832700-5059252407fa?auto=format&fit=crop&w=800&q=80",
    description: "Sunrise hot air balloon ride over Cappadocia fairy chimneys, cave hotel stays, historic Istanbul Grand Bazaar, Hagia Sophia, and Bosphorus private sunset cruise.",
    highlights: ["Hot Air Balloon Flight in Cappadocia", "Boutique Cave Hotel Accommodation", "Bosphorus Strait Dinner Cruise", "Blue Mosque & Hagia Sophia Guided Tour", "Domestic Turkey Flights Included"],
    inclusions: ["3 Nights in Istanbul Hotel + 3 Nights in Authentic Cave Hotel Cappadocia", "Daily Turkish Breakfast", "Domestic Flights (Istanbul - Cappadocia - Istanbul)", "Bosphorus Dinner Cruise with Turkish Night Show", "Cappadocia Red Tour with Göreme Open Air Museum", "All guided transfers"],
    exclusions: ["International Flights from India", "Turkey Tourist Visa", "Hot Air balloon flight slot fee (subject to weather)"],
    itinerary: [
      { day: 1, title: "Arrival in Istanbul - Gateway to Two Continents", description: "Arrive at Istanbul Airport. Transfer to historic Sultanahmet area hotel. Relax with Turkish tea." },
      { day: 2, title: "Historic Istanbul Wonders", description: "Guided tour of Hagia Sophia, Blue Mosque, Topkapi Palace, and shopping in the labyrinthine Grand Bazaar." },
      { day: 3, title: "Bosphorus Cruise & Fly to Cappadocia", description: "Morning scenic cruise on Bosphorus separating Europe & Asia. Evening domestic flight to Cappadocia. Check into boutique cave hotel." },
      { day: 4, title: "Cappadocia Hot Air Balloon & Fairy Chimneys", description: "Sunrise Hot Air Balloon flight over surreal lunar landscape. Tour Göreme Open Air Museum, Pasabag Monks Valley, and Devrent Valley." },
      { day: 5, title: "Underground City & Pigeon Valley", description: "Explore Kaymakli underground city carved by early Christians. Hike through Pigeon Valley and Uchisar Castle viewpoint." },
      { day: 6, title: "Cappadocia to Istanbul", description: "Flight back to Istanbul. Free afternoon for Taksim Square and Istiklal Street shopping." },
      { day: 7, title: "Departure from Istanbul", description: "Transfer to Istanbul Airport for return flight." }
    ]
  },
  {
    id: "vietnam-halong-bay",
    slug: "vietnam-halong-bay",
    title: "Vietnam Wonders & Halong Bay Luxury Cruise",
    category: "international",
    location: "Hanoi, Halong Bay & Da Nang",
    destinationName: "Vietnam",
    duration: "6 Days / 5 Nights",
    durationDays: 6,
    price: INTERNATIONAL_TOUR_PRICES["vietnam-halong-bay"] ? Math.round(INTERNATIONAL_TOUR_PRICES["vietnam-halong-bay"] * 1.2) : 59900,
    discountedPrice: INTERNATIONAL_TOUR_PRICES["vietnam-halong-bay"] || 49900,
    rating: 4.8,
    reviews: 390,
    image: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=800&q=80",
    description: "Overnight luxury 5-star cruise through the emerald waters of UNESCO Halong Bay, Golden Hands Bridge at Ba Na Hills in Da Nang, and lanterns of Hoi An Ancient Town.",
    highlights: ["Overnight 5-Star Halong Bay Cruise with All Meals", "Ba Na Hills Golden Bridge Cable Car", "Hoi An Ancient Lantern Town Tour", "Hanoi Old Quarter Food Tour", "Vietnam E-Visa Assistance"],
    inclusions: ["1 Night Luxury Halong Bay Cruise + 4 Nights in 4-Star Hotels", "All meals on Cruise + Daily Breakfast at Hotels", "Round-trip luxury Limousine bus Hanoi - Halong Bay", "Ba Na Hills Cable Car & Golden Bridge entry", "Domestic Flight Hanoi to Da Nang", "Private Airport and tour transfers"],
    exclusions: ["International Flights", "Vietnam E-Visa fee ($25 USD)", "Beverages and personal laundry"],
    itinerary: [
      { day: 1, title: "Arrival in Hanoi - Old Quarter", description: "Pickup from Noi Bai Airport. Check into hotel. Evening rickshaw cyclo ride around French Quarter and Hoan Kiem Lake." },
      { day: 2, title: "Hanoi to Halong Bay 5-Star Cruise", description: "Scenic drive to Halong Bay. Board luxury cruise vessel. Savor seafood lunch sailing past limestone pillars. Kayaking in Sung Sot Cave. Sunset party on deck." },
      { day: 3, title: "Halong Bay Sunrise to Da Nang", description: "Morning Tai Chi on sundeck, visit Titop Island. Disembark cruise, transfer to Hanoi airport for flight to Da Nang." },
      { day: 4, title: "Ba Na Hills & Iconic Golden Bridge", description: "Take the world's longest single-cable car to Ba Na Hills. Walk on the breathtaking Golden Bridge held by colossal giant hands." },
      { day: 5, title: "Hoi An Ancient Lantern Town", description: "Visit UNESCO heritage Hoi An: Japanese Covered Bridge, Chinese Assembly Halls, and release floating lotus lanterns on Hoai River." },
      { day: 6, title: "Departure from Da Nang", description: "Transfer to Da Nang International Airport for departure." }
    ]
  }
];

export default function PackagesContent() {
  const { settings, getWhatsAppLink: getSettingsWhatsAppLink } = useSettings();
  const [packages, setPackages] = useState(DEFAULT_PACKAGES);
  const [loading, setLoading] = useState(true);

  // Dynamic destination chips based on actual available packages
  const quickDestinations = useMemo(() => {
    const destSet = new Set(["All"]);
    packages.forEach((p) => {
      const name = (p.destinationName || "").trim();
      if (name) {
        destSet.add(name);
      } else if (p.location && p.location.trim()) {
        const first = p.location.trim().split(",")[0].trim();
        if (first) destSet.add(first);
      }
    });
    return Array.from(destSet).slice(0, 18);
  }, [packages]);

  // Filter & Search states
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all"); // 'all' | 'domestic' | 'international'
  const [selectedDestination, setSelectedDestination] = useState("All");
  const [sortBy, setSortBy] = useState("featured"); // 'featured' | 'price-low' | 'price-high' | 'duration' | 'rating'

  // Modal state
  const [activePackage, setActivePackage] = useState(null);
  const [modalTab, setModalTab] = useState("overview"); // 'overview' | 'itinerary' | 'inclusions'

  // Fetch real packages from backend if available
  useEffect(() => {
    let isMounted = true;
    async function loadBackendPackages() {
      try {
        const res = await getPackages({ limit: 100 });
        if (
          isMounted &&
          res?.success &&
          Array.isArray(res?.data?.packages) &&
          res.data.packages.length > 0
        ) {
          const apiPkgs = res.data.packages.map((p) => {
            // Find static template to enrich if matching slug exists
            const match = DEFAULT_PACKAGES.find(
              (dp) => dp.slug === p.slug || dp.id === p.slug
            );

            // Extract numeric duration in days if possible
            const durMatch = (p.duration || "").match(/(\d+)\s*Days?/i);
            const durationDays = durMatch ? parseInt(durMatch[1], 10) : (match?.durationDays || 5);

            return {
              id: p._id || p.slug,
              slug: p.slug,
              title: p.title,
              category: p.category || (match?.category || "domestic"),
              location: p.destinationName || match?.location || "India",
              destinationName: p.destinationName || match?.destinationName || "Tour",
              duration: p.duration || match?.duration || "5 Days / 4 Nights",
              durationDays,
              price: p.price || match?.price || 25000,
              discountedPrice: p.discountedPrice || match?.discountedPrice || p.price,
              rating: p.rating || match?.rating || 4.8,
              reviews: match?.reviews || 350,
              image: p.coverImage || p.gallery?.[0] || match?.image || DEFAULT_PACKAGES[0].image,
              gallery: Array.isArray(p.gallery) && p.gallery.length > 0 ? p.gallery : (match ? [match.image] : []),
              description: p.overview || match?.description || "Handcrafted getaway package by YTC Travel.",
              highlights: Array.isArray(p.highlights) && p.highlights.length > 0 ? p.highlights : (match?.highlights || []),
              inclusions: Array.isArray(p.inclusions) && p.inclusions.length > 0 ? p.inclusions : (match?.inclusions || []),
              exclusions: Array.isArray(p.exclusions) && p.exclusions.length > 0 ? p.exclusions : (match?.exclusions || []),
              itinerary: Array.isArray(p.itinerary) && p.itinerary.length > 0 ? p.itinerary : (match?.itinerary || []),
              bestTimeToVisit: p.bestTimeToVisit || "",
              notes: p.notes || ""
            };
          });

          if (apiPkgs.length > 0) {
            setPackages(apiPkgs);
          }
        }
      } catch (err) {
        // Fallback silently to comprehensive default catalog
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadBackendPackages();
    return () => {
      isMounted = false;
    };
  }, []);

  // WhatsApp helper
  const generateWhatsAppUrl = (pkg) => {
    const defaultMsg = `Hi YTC, I want to book the "${pkg.title}" package (${pkg.duration}, ${pkg.location}). Please share availability and best quote.`;
    if (typeof getSettingsWhatsAppLink === "function") {
      return getSettingsWhatsAppLink(defaultMsg);
    }
    const cleanNum = (settings?.whatsappNumber || siteConfig.whatsappNumber || "919876543210").replace(/[^0-9]/g, "");
    return `https://wa.me/${cleanNum}?text=${encodeURIComponent(defaultMsg)}`;
  };

  const contactPhone = settings?.phone || siteConfig.phone || "+91 9876543210";

  // Filtered & Sorted packages list
  const filteredPackages = useMemo(() => {
    let result = [...packages];

    // 1. Category Filter
    if (selectedCategory !== "all") {
      result = result.filter(
        (p) => (p.category || "").toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // 2. Destination Chip Filter
    if (selectedDestination !== "All") {
      const q = selectedDestination.toLowerCase();
      result = result.filter(
        (p) =>
          (p.destinationName || "").toLowerCase().includes(q) ||
          (p.location || "").toLowerCase().includes(q) ||
          (p.title || "").toLowerCase().includes(q)
      );
    }

    // 3. Search Query Filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          (p.title || "").toLowerCase().includes(q) ||
          (p.location || "").toLowerCase().includes(q) ||
          (p.destinationName || "").toLowerCase().includes(q) ||
          (p.description || "").toLowerCase().includes(q) ||
          (p.highlights || []).some((h) => h.toLowerCase().includes(q))
      );
    }

    // 4. Sorting
    switch (sortBy) {
      case "price-low":
        result.sort(
          (a, b) => (a.discountedPrice || a.price) - (b.discountedPrice || b.price)
        );
        break;
      case "price-high":
        result.sort(
          (a, b) => (b.discountedPrice || b.price) - (a.discountedPrice || a.price)
        );
        break;
      case "duration":
        result.sort((a, b) => (a.durationDays || 0) - (b.durationDays || 0));
        break;
      case "rating":
        result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      case "featured":
      default:
        // natural order
        break;
    }

    return result;
  }, [packages, selectedCategory, selectedDestination, searchQuery, sortBy]);

  // Counts for tabs
  const domesticCount = useMemo(
    () => packages.filter((p) => (p.category || "").toLowerCase() === "domestic").length,
    [packages]
  );
  const internationalCount = useMemo(
    () => packages.filter((p) => (p.category || "").toLowerCase() === "international").length,
    [packages]
  );

  return (
    <div className="min-h-screen bg-slate-50">
      {/* 1. Header Hero Banner */}
      <section className="relative pt-36 pb-20 bg-[#07192b] text-white overflow-hidden">
        {/* Ambient background photo */}
        <div className="absolute inset-0 z-0 opacity-25">
          <img
            src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=2400&q=80"
            alt="Handcrafted Travel Packages"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#07192b] via-transparent to-[#07192b]/80" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-4">
          <SlideUp delay={100}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>HANDCRAFTED HOLIDAY GETAWAYS</span>
            </div>
          </SlideUp>

          <SlideUp delay={200}>
            <h1 className="font-heading font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight uppercase">
              EXPLORE ALL PACKAGES
            </h1>
          </SlideUp>

          <SlideUp delay={300}>
            <p className="text-white/80 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              Discover our complete collection of curated domestic tours across India and luxury international holidays worldwide. Fully customizable with flights, star hotels, and dedicated private transport.
            </p>
          </SlideUp>

          {/* Quick Stats Grid */}
          <SlideUp delay={400}>
            <div className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-3 backdrop-blur-sm">
                <div className="font-heading font-black text-xl text-amber-400">{packages.length}+</div>
                <div className="text-[11px] text-white/70 uppercase tracking-wider font-semibold">Tours Available</div>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-3 backdrop-blur-sm">
                <div className="font-heading font-black text-xl text-amber-400">100%</div>
                <div className="text-[11px] text-white/70 uppercase tracking-wider font-semibold">Customizable</div>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-3 backdrop-blur-sm">
                <div className="font-heading font-black text-xl text-amber-400">24/7</div>
                <div className="text-[11px] text-white/70 uppercase tracking-wider font-semibold">On-Ground Support</div>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-3 backdrop-blur-sm">
                <div className="font-heading font-black text-xl text-amber-400">Best</div>
                <div className="text-[11px] text-white/70 uppercase tracking-wider font-semibold">Price Guaranteed</div>
              </div>
            </div>
          </SlideUp>
        </div>
      </section>

      {/* 2. Interactive Search & Filter Controls */}
      <section className="sticky top-20 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            {/* Category Tabs */}
            <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-full border border-slate-200 overflow-x-auto shrink-0">
              <button
                onClick={() => {
                  setSelectedCategory("all");
                  setSelectedDestination("All");
                }}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  selectedCategory === "all"
                    ? "bg-[#07192b] text-white shadow"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                All Packages ({packages.length})
              </button>
              <button
                onClick={() => {
                  setSelectedCategory("domestic");
                  setSelectedDestination("All");
                }}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                  selectedCategory === "domestic"
                    ? "bg-[#07192b] text-white shadow"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <span>🇮🇳</span>
                <span>Domestic Tours ({domesticCount})</span>
              </button>
              <button
                onClick={() => {
                  setSelectedCategory("international");
                  setSelectedDestination("All");
                }}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                  selectedCategory === "international"
                    ? "bg-[#07192b] text-white shadow"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <span>✈️</span>
                <span>International Escapes ({internationalCount})</span>
              </button>
            </div>

            {/* Search Input & Sort Dropdown */}
            <div className="flex items-center gap-3 flex-1 lg:max-w-xl">
              {/* Search Box */}
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search destination, tour name, or highlights..."
                  className="w-full pl-10 pr-9 py-2 rounded-full border border-slate-200 text-xs sm:text-sm bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 transition-all"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Sort Dropdown */}
              <div className="shrink-0">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-2 rounded-full border border-slate-200 text-xs font-semibold bg-slate-50 text-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 cursor-pointer"
                >
                  <option value="featured">Popular / Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="duration">Duration (Days)</option>
                  <option value="rating">Top Rated (★)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Quick Destination Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pt-1 no-scrollbar text-xs">
            <span className="text-slate-400 font-semibold shrink-0 mr-1 text-[11px] uppercase tracking-wider flex items-center gap-1">
              <MapPin className="w-3 h-3 text-amber-500" />
              Destinations:
            </span>
            {quickDestinations.map((dest) => (
              <button
                key={dest}
                onClick={() => setSelectedDestination(dest)}
                className={`px-3 py-1 rounded-full whitespace-nowrap font-medium text-xs transition-colors cursor-pointer ${
                  selectedDestination === dest
                    ? "bg-amber-400 text-slate-950 font-bold shadow-sm"
                    : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                }`}
              >
                {dest}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Packages Grid Display */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Results summary bar */}
        <div className="flex items-center justify-between mb-8 pb-3 border-b border-slate-200 text-xs sm:text-sm text-slate-500">
          <div>
            Showing <strong className="text-slate-900">{filteredPackages.length}</strong> {filteredPackages.length === 1 ? "tour package" : "tour packages"}
            {searchQuery && (
              <span> for query &ldquo;<span className="text-amber-600 font-semibold">{searchQuery}</span>&rdquo;</span>
            )}
            {selectedDestination !== "All" && (
              <span> in <span className="text-amber-600 font-semibold">{selectedDestination}</span></span>
            )}
          </div>

          {(searchQuery || selectedDestination !== "All" || selectedCategory !== "all") && (
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedDestination("All");
                setSelectedCategory("all");
              }}
              className="text-xs text-amber-600 hover:text-amber-700 font-bold underline cursor-pointer"
            >
              Reset All Filters
            </button>
          )}
        </div>

        {/* Empty State */}
        {filteredPackages.length === 0 && (
          <div className="py-20 text-center max-w-md mx-auto space-y-4">
            <div className="w-16 h-16 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center mx-auto">
              <Compass className="w-8 h-8" />
            </div>
            <h3 className="font-heading font-black text-2xl text-slate-900">
              No Packages Found
            </h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              We couldn&apos;t find any tour packages matching your search or filters. Try adjusting your query or view all available packages.
            </p>
            <div>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedDestination("All");
                  setSelectedCategory("all");
                }}
                className="btn-gold px-6 py-2.5 rounded-full text-xs font-bold shadow-md cursor-pointer inline-flex items-center gap-2"
              >
                <span>View All Packages</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredPackages.map((pkg, idx) => {
            const isDomestic = (pkg.category || "").toLowerCase() === "domestic";
            const originalPrice = pkg.price;
            const currentPrice = pkg.discountedPrice || pkg.price;
            const hasDiscount = originalPrice && currentPrice < originalPrice;
            const discountPercent = hasDiscount
              ? Math.round(((originalPrice - currentPrice) / originalPrice) * 100)
              : 0;

            return (
              <AnimateIn
                key={pkg.id || pkg.slug || idx}
                delay={idx % 4 * 60}
                className="h-full"
              >
                <div className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border border-slate-100 flex flex-col justify-between hover:-translate-y-1.5 h-full">
                  {/* Image container */}
                  <div className="relative h-52 w-full overflow-hidden bg-slate-900">
                    <img
                      src={pkg.image}
                      alt={pkg.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span
                        className={`text-[10px] font-heading font-extrabold uppercase px-2.5 py-1 rounded-full shadow ${
                          isDomestic
                            ? "bg-emerald-500 text-white"
                            : "bg-sky-500 text-white"
                        }`}
                      >
                        {isDomestic ? "🇮🇳 Domestic" : "✈️ International"}
                      </span>

                      {/* Rating pill */}
                      <span className="bg-black/60 backdrop-blur-sm text-white text-[11px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        <span>{pkg.rating || 4.8}</span>
                      </span>
                    </div>

                    {/* Duration badge bottom-left */}
                    <div className="absolute bottom-3 left-3 text-white text-xs font-semibold flex items-center gap-1.5 bg-black/50 backdrop-blur-sm px-2.5 py-1 rounded-full">
                      <Clock className="w-3.5 h-3.5 text-amber-400" />
                      <span>{pkg.duration}</span>
                    </div>

                    {hasDiscount && (
                      <div className="absolute bottom-3 right-3 bg-amber-400 text-slate-950 text-[10px] font-heading font-black px-2 py-1 rounded-full shadow">
                        SAVE {discountPercent}%
                      </div>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      {/* Destination subtitle */}
                      <div className="flex items-center gap-1.5 text-xs text-amber-600 font-semibold">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{pkg.location}</span>
                      </div>

                      {/* Title */}
                      <h3 className="font-heading font-bold text-base sm:text-lg text-slate-900 group-hover:text-amber-600 transition-colors line-clamp-2 leading-snug">
                        {pkg.title}
                      </h3>

                      {/* Snippet */}
                      <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                        {pkg.description}
                      </p>

                      {/* Highlights preview */}
                      {Array.isArray(pkg.highlights) && pkg.highlights.length > 0 && (
                        <div className="pt-2 space-y-1">
                          {pkg.highlights.slice(0, 2).map((hl, i) => (
                            <div key={i} className="flex items-center gap-1.5 text-[11px] text-slate-600">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                              <span className="truncate">{hl}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Price and Action Section */}
                    <div className="pt-3 border-t border-slate-100 space-y-3">
                      <div className="flex items-baseline justify-between gap-2">
                        <div>
                          <div className="text-[10px] text-slate-400 font-medium">Starting from</div>
                          <div className="flex items-baseline gap-2">
                            <span className="font-heading font-black text-xl text-amber-500">
                              {formatINR(currentPrice)}
                            </span>
                            {hasDiscount && (
                              <span className="text-xs text-slate-400 line-through">
                                {formatINR(originalPrice)}
                              </span>
                            )}
                          </div>
                          <div className="text-[10px] text-slate-400">per person</div>
                        </div>

                        <button
                          onClick={() => {
                            setActivePackage(pkg);
                            setModalTab("overview");
                          }}
                          className="btn-gold px-4 py-2 rounded-full text-xs font-bold shadow-sm hover:scale-105 transition-transform flex items-center gap-1 shrink-0 cursor-pointer"
                        >
                          <span>View Details</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* WhatsApp Fast Book Button */}
                      <a
                        href={generateWhatsAppUrl(pkg)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2 px-3 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors border border-emerald-200"
                      >
                        <MessageCircle className="w-3.5 h-3.5 fill-emerald-600 text-emerald-600" />
                        <span>Book on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              </AnimateIn>
            );
          })}
        </div>
      </section>

      {/* 4. Comprehensive Package Details Modal */}
      {activePackage && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto"
          onClick={() => setActivePackage(null)}
        >
          <div
            className="relative w-full max-w-3xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200 my-8 flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header with Cover Image */}
            <div className="relative h-60 sm:h-72 w-full shrink-0">
              <img
                src={activePackage.image}
                alt={activePackage.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20" />

              {/* Close Button */}
              <button
                onClick={() => setActivePackage(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center transition-all cursor-pointer shadow-lg z-10"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Header Title Overlay */}
              <div className="absolute bottom-4 left-6 right-6 text-white space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className={`text-[10px] font-heading font-extrabold uppercase px-2.5 py-0.5 rounded-full shadow ${
                      (activePackage.category || "").toLowerCase() === "domestic"
                        ? "bg-emerald-500 text-white"
                        : "bg-sky-500 text-white"
                    }`}
                  >
                    {(activePackage.category || "").toLowerCase() === "domestic" ? "🇮🇳 Domestic Tour" : "✈️ International Tour"}
                  </span>
                  <span className="text-amber-400 text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {activePackage.duration}
                  </span>
                  <span className="text-white/80 text-xs flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" />
                    {activePackage.location}
                  </span>
                </div>
                <h2 className="font-heading font-black text-2xl sm:text-3xl leading-tight">
                  {activePackage.title}
                </h2>
              </div>
            </div>

            {/* Modal Navigation Tabs */}
            <div className="flex border-b border-slate-200 px-6 bg-slate-50 shrink-0 overflow-x-auto text-xs sm:text-sm font-bold">
              <button
                onClick={() => setModalTab("overview")}
                className={`py-3 px-4 border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                  modalTab === "overview"
                    ? "border-amber-500 text-amber-600"
                    : "border-transparent text-slate-500 hover:text-slate-800"
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setModalTab("itinerary")}
                className={`py-3 px-4 border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                  modalTab === "itinerary"
                    ? "border-amber-500 text-amber-600"
                    : "border-transparent text-slate-500 hover:text-slate-800"
                }`}
              >
                Day-by-Day Itinerary ({activePackage.itinerary?.length || 0})
              </button>
              <button
                onClick={() => setModalTab("inclusions")}
                className={`py-3 px-4 border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                  modalTab === "inclusions"
                    ? "border-amber-500 text-amber-600"
                    : "border-transparent text-slate-500 hover:text-slate-800"
                }`}
              >
                Inclusions &amp; Exclusions
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1 text-slate-700">
              {/* Tab 1: Overview */}
              {modalTab === "overview" && (
                <div className="space-y-6">
                  <div>
                    <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-slate-900 mb-2">
                      Package Overview
                    </h4>
                    <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                      {activePackage.description}
                    </p>
                  </div>

                  {/* Highlights section */}
                  {Array.isArray(activePackage.highlights) && activePackage.highlights.length > 0 && (
                    <div className="space-y-3">
                      <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-slate-400">
                        Key Tour Highlights
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {activePackage.highlights.map((hl, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-2.5 p-2.5 rounded-xl bg-amber-50/70 border border-amber-200/50 text-xs text-slate-800"
                          >
                            <Sparkles className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                            <span>{hl}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Trust features */}
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0" />
                      <div>
                        <div className="font-bold text-slate-900">Verified Hotels</div>
                        <div className="text-slate-500 text-[11px]">3-Star &amp; 4-Star Stays</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0" />
                      <div>
                        <div className="font-bold text-slate-900">Private Vehicle</div>
                        <div className="text-slate-500 text-[11px]">Dedicated AC Cab &amp; Chauffeur</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0" />
                      <div>
                        <div className="font-bold text-slate-900">24/7 Helpline</div>
                        <div className="text-slate-500 text-[11px]">On-Trip Dedicated Support</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 2: Itinerary */}
              {modalTab === "itinerary" && (
                <div className="space-y-4">
                  <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-slate-900 mb-2">
                    Detailed Day-Wise Plan
                  </h4>
                  {Array.isArray(activePackage.itinerary) && activePackage.itinerary.length > 0 ? (
                    <div className="space-y-4 relative before:absolute before:top-3 before:bottom-3 before:left-4 before:w-0.5 before:bg-amber-200">
                      {activePackage.itinerary.map((day, idx) => (
                        <div key={idx} className="relative pl-10">
                          {/* Day marker dot */}
                          <div className="absolute left-1.5 top-1.5 w-5 h-5 rounded-full bg-amber-400 text-slate-950 font-black text-[10px] flex items-center justify-center shadow">
                            {day.day || idx + 1}
                          </div>
                          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-1">
                            <h5 className="font-heading font-bold text-sm text-slate-900">
                              Day {day.day || idx + 1}: {day.title}
                            </h5>
                            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                              {day.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-8 text-center bg-slate-50 rounded-2xl text-slate-500 text-sm">
                      Detailed day-wise itinerary will be shared upon booking or customize it on WhatsApp.
                    </div>
                  )}
                </div>
              )}

              {/* Tab 3: Inclusions & Exclusions */}
              {modalTab === "inclusions" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Inclusions */}
                  <div className="space-y-3">
                    <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-emerald-700 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      What&apos;s Included
                    </h4>
                    <div className="space-y-2">
                      {Array.isArray(activePackage.inclusions) && activePackage.inclusions.length > 0 ? (
                        activePackage.inclusions.map((item, idx) => (
                          <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700">
                            <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </div>
                        ))
                      ) : (
                        <div className="text-xs text-slate-500">
                          Hotels, daily breakfast, and private vehicle sightseeing included.
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Exclusions */}
                  <div className="space-y-3">
                    <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-rose-700 flex items-center gap-1.5">
                      <XCircle className="w-4 h-4 text-rose-500" />
                      What&apos;s Excluded
                    </h4>
                    <div className="space-y-2">
                      {Array.isArray(activePackage.exclusions) && activePackage.exclusions.length > 0 ? (
                        activePackage.exclusions.map((item, idx) => (
                          <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700">
                            <X className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </div>
                        ))
                      ) : (
                        <div className="text-xs text-slate-500">
                          Personal expenses, adventure activities, and optional tours.
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Bottom Bar */}
            <div className="p-4 sm:p-6 border-t border-slate-200 bg-slate-50 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 shrink-0">
              <div>
                <span className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold">
                  Starting Price Per Person
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="font-heading font-black text-2xl sm:text-3xl text-amber-500">
                    {formatINR(activePackage.discountedPrice || activePackage.price)}
                  </span>
                  {activePackage.price && activePackage.discountedPrice && activePackage.discountedPrice < activePackage.price && (
                    <span className="text-sm text-slate-400 line-through">
                      {formatINR(activePackage.price)}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href={`tel:${contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="px-4 py-2.5 rounded-full border border-slate-300 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Phone className="w-3.5 h-3.5 text-slate-600" />
                  <span className="hidden sm:inline">Call Us</span>
                </a>

                <a
                  href={generateWhatsAppUrl(activePackage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold px-6 py-2.5 rounded-full text-xs font-bold flex items-center justify-center gap-2 shadow-md hover:scale-105 transition-transform cursor-pointer flex-1 sm:flex-none"
                >
                  <MessageCircle className="w-4 h-4 fill-slate-950" />
                  <span>Book on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

