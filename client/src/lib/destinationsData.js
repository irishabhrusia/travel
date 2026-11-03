/**
 * Central Destinations & Cities Dataset for YTC - YouGo Travel Company
 * Includes comprehensive list of Indian (Domestic) and Foreign (International) cities,
 * with famous cities tagged for top display, and available tour packages with INR pricing.
 */

export const DESTINATIONS_DATA = [
  // ==========================================
  // INDIAN CITIES (DOMESTIC)
  // ==========================================
  {
    id: "kashmir",
    name: "Kashmir",
    location: "Srinagar, Gulmarg & Pahalgam",
    stateCountry: "Jammu & Kashmir, India",
    category: "india",
    isFamous: true,
    rating: 4.9,
    reviews: 420,
    startingPrice: 18999,
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80",
    tagline: "Heaven on Earth with Dal Lake houseboats & Gulmarg snow gondolas.",
    bestSeason: "Mar - Oct (Spring/Autumn) & Dec - Feb (Snow)",
    tourLink: "/tours/domestic",
    packages: [
      {
        title: "Kashmir Paradise & Valley Tour",
        duration: "6 Days / 5 Nights",
        price: 18999,
        highlights: ["Dal Lake Houseboat Stay", "Gulmarg Gondola Ride", "Pahalgam Betaab Valley", "Sunset Shikara Ride"],
      },
      {
        title: "Kashmir Romantic Honeymoon Special",
        duration: "5 Days / 4 Nights",
        price: 24999,
        highlights: ["Candlelight Dinner on Houseboat", "Snow Activities in Gulmarg", "Aru Valley Horse Riding"],
      },
    ],
  },
  {
    id: "goa",
    name: "Goa",
    location: "North & South Goa Beaches",
    stateCountry: "Goa, India",
    category: "india",
    isFamous: true,
    rating: 4.8,
    reviews: 640,
    startingPrice: 11999,
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80",
    tagline: "Sun-kissed beaches, vibrant coastal nightlife & Portuguese colonial heritage.",
    bestSeason: "Oct - Apr",
    tourLink: "/tours/domestic",
    packages: [
      {
        title: "Goa Beach Bliss & Sunsets",
        duration: "4 Days / 3 Nights",
        price: 11999,
        highlights: ["Baga & Calangute Beach Hopping", "Mandovi River Sunset Cruise", "Old Goa Churches Tour", "Water Sports at Anjuna"],
      },
      {
        title: "South Goa Luxury Beach Resort",
        duration: "5 Days / 4 Nights",
        price: 19500,
        highlights: ["5-Star Beachfront Resort", "Private Cab for Sightseeing", "Dudhsagar Waterfalls Safari"],
      },
    ],
  },
  {
    id: "manali-shimla",
    name: "Manali & Shimla",
    location: "Shimla, Kufri, Manali & Solang Valley",
    stateCountry: "Himachal Pradesh, India",
    category: "india",
    isFamous: true,
    rating: 4.8,
    reviews: 490,
    startingPrice: 14999,
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80",
    tagline: "Snow-capped Himalayan peaks, pine forests, adventure valleys & Mall Road.",
    bestSeason: "Oct - Jun (Summer) & Dec - Feb (Snow)",
    tourLink: "/tours/domestic",
    packages: [
      {
        title: "Himachal Wonders (Shimla & Manali)",
        duration: "6 Days / 5 Nights",
        price: 14999,
        highlights: ["Kufri Snow Viewpoint", "Solang Valley Paragliding & Skiing", "Atal Tunnel & Rohtang Pass", "Mall Road Evening Stroll"],
      },
    ],
  },
  {
    id: "jaipur-udaipur",
    name: "Jaipur & Udaipur",
    location: "Jaipur, Udaipur, Jodhpur & Jaisalmer",
    stateCountry: "Rajasthan, India",
    category: "india",
    isFamous: true,
    rating: 4.9,
    reviews: 510,
    startingPrice: 22999,
    image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=800&q=80",
    tagline: "Grand fortresses, royal Rajput palaces, desert dunes & romantic lake cruises.",
    bestSeason: "Oct - Mar",
    tourLink: "/tours/domestic",
    packages: [
      {
        title: "Royal Rajasthan Heritage Tour",
        duration: "7 Days / 6 Nights",
        price: 22999,
        highlights: ["Amer Fort & Hawa Mahal in Jaipur", "Lake Pichola Sunset Boat in Udaipur", "Sam Sand Dunes Desert Safari in Jaisalmer"],
      },
    ],
  },
  {
    id: "kerala",
    name: "Kerala (Munnar & Alleppey)",
    location: "Cochin, Munnar, Thekkady & Alleppey",
    stateCountry: "Kerala, India",
    category: "india",
    isFamous: true,
    rating: 4.9,
    reviews: 380,
    startingPrice: 15499,
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80",
    tagline: "God's Own Country with private emerald backwater houseboats & mist-clad tea gardens.",
    bestSeason: "Sep - Mar",
    tourLink: "/tours/domestic",
    packages: [
      {
        title: "Kerala Backwaters & Munnar Hills",
        duration: "5 Days / 4 Nights",
        price: 15499,
        highlights: ["Alleppey Houseboat with All Meals", "Munnar Tea Gardens & Mattupetty Dam", "Periyar Wildlife Sanctuary", "Traditional Kathakali Show"],
      },
    ],
  },
  {
    id: "ladakh",
    name: "Leh Ladakh",
    location: "Leh, Pangong Tso, Nubra & Khardung La",
    stateCountry: "Ladakh, India",
    category: "india",
    isFamous: true,
    rating: 4.9,
    reviews: 290,
    startingPrice: 28500,
    image: "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=800&q=80",
    tagline: "World's highest motorable passes, crystal-blue Pangong Lake & ancient Buddhist monasteries.",
    bestSeason: "May - Sep",
    tourLink: "/tours/domestic",
    packages: [
      {
        title: "Ladakh High Passes & Nubra Expedition",
        duration: "7 Days / 6 Nights",
        price: 28500,
        highlights: ["Khardung La Pass (17,582 ft)", "Pangong Tso Blue Lake Camping", "Hunder Sand Dunes Double-Hump Camel", "Diskit Monastery"],
      },
    ],
  },
  {
    id: "andaman",
    name: "Andaman Islands",
    location: "Port Blair, Havelock & Neil Island",
    stateCountry: "Andaman & Nicobar Islands, India",
    category: "india",
    isFamous: true,
    rating: 4.8,
    reviews: 310,
    startingPrice: 26999,
    image: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=800&q=80",
    tagline: "Asia's best Radhanagar beach, live coral reefs, scuba diving & historic Cellular Jail.",
    bestSeason: "Oct - May",
    tourLink: "/tours/domestic",
    packages: [
      {
        title: "Andaman Exotic Islands & Coral Reefs",
        duration: "6 Days / 5 Nights",
        price: 26999,
        highlights: ["Radhanagar Beach Sunset", "Scuba & Sea Walk at Elephant Beach", "Cellular Jail Light & Sound Show", "Private Catamaran Cruise Transfer"],
      },
    ],
  },
  {
    id: "varanasi-ayodhya",
    name: "Varanasi & Ayodhya",
    location: "Kashi, Sarnath & Ayodhya",
    stateCountry: "Uttar Pradesh, India",
    category: "india",
    isFamous: true,
    rating: 4.9,
    reviews: 460,
    startingPrice: 12499,
    image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80",
    tagline: "Timeless Ghats of Ganga, hypnotic evening Maha Aarti & sacred temple corridors.",
    bestSeason: "Oct - Mar",
    tourLink: "/tours/domestic",
    packages: [
      {
        title: "Spiritual Varanasi & Ayodhya Ram Mandir",
        duration: "4 Days / 3 Nights",
        price: 12499,
        highlights: ["Dashashwamedh Ghat Evening Ganga Aarti", "Morning Boat Ride on the Ganges", "Kashi Vishwanath Corridor Darshan", "Ayodhya Shri Ram Janmabhoomi Visit"],
      },
    ],
  },
  {
    id: "rishikesh",
    name: "Rishikesh & Haridwar",
    location: "Rishikesh, Haridwar & Shivpuri",
    stateCountry: "Uttarakhand, India",
    category: "india",
    isFamous: false,
    rating: 4.8,
    reviews: 340,
    startingPrice: 9999,
    image: "https://images.unsplash.com/photo-1596895111956-bf1cf0599ce5?auto=format&fit=crop&w=800&q=80",
    tagline: "World capital of Yoga, white-water Ganga rafting, cliff jumping & Har Ki Pauri Aarti.",
    bestSeason: "Sep - Jun",
    tourLink: "/tours/domestic",
    packages: [
      {
        title: "Rishikesh Adventure & Haridwar Aarti",
        duration: "3 Days / 2 Nights",
        price: 9999,
        highlights: ["16km White Water Rafting", "Riverside Campfire & Music", "Laxman Jhula & Beatles Ashram", "Har Ki Pauri Evening Aarti"],
      },
    ],
  },
  {
    id: "delhi-agra",
    name: "Golden Triangle (Delhi & Agra)",
    location: "Delhi, Agra & Mathura",
    stateCountry: "Delhi NCR & Uttar Pradesh, India",
    category: "india",
    isFamous: false,
    rating: 4.7,
    reviews: 390,
    startingPrice: 13999,
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80",
    tagline: "The wonder of Taj Mahal, Mughal monuments, India Gate & Chandni Chowk delicacies.",
    bestSeason: "Oct - Mar",
    tourLink: "/tours/domestic",
    packages: [
      {
        title: "Classic Golden Triangle (Delhi & Agra)",
        duration: "4 Days / 3 Nights",
        price: 13999,
        highlights: ["Taj Mahal Sunrise Tour with Guide", "Agra Fort & Fatehpur Sikri", "Delhi Red Fort & Qutub Minar", "Private AC Cab"],
      },
    ],
  },
  {
    id: "darjeeling-gangtok",
    name: "Darjeeling & Gangtok",
    location: "Darjeeling, Gangtok & Tsomgo Lake",
    stateCountry: "Sikkim & West Bengal, India",
    category: "india",
    isFamous: true,
    rating: 4.8,
    reviews: 260,
    startingPrice: 19999,
    image: "https://images.unsplash.com/photo-1622308644420-b20142dc993c?auto=format&fit=crop&w=800&q=80",
    tagline: "Mt. Kanchenjunga sunrise from Tiger Hill, heritage toy train & serene Buddhist monasteries.",
    bestSeason: "Mar - May & Oct - Dec",
    tourLink: "/tours/domestic",
    packages: [
      {
        title: "Sikkim & Darjeeling Himalayan Enchantment",
        duration: "6 Days / 5 Nights",
        price: 19999,
        highlights: ["Tiger Hill Sunrise over Kanchenjunga", "Tsomgo Glacial Lake & Baba Mandir", "Darjeeling Himalayan Toy Train Ride", "Rumtek Monastery"],
      },
    ],
  },
  {
    id: "ooty",
    name: "Ooty & Kodaikanal",
    location: "Ooty, Coonoor & Kodaikanal",
    stateCountry: "Tamil Nadu, India",
    category: "india",
    isFamous: false,
    rating: 4.7,
    reviews: 220,
    startingPrice: 13499,
    image: "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=800&q=80",
    tagline: "Queen of the Nilgiris with mist-veiled botanical gardens, pine forests & toy trains.",
    bestSeason: "Oct - Jun",
    tourLink: "/tours/domestic",
    packages: [
      {
        title: "Ooty & Nilgiri Toy Train Gateway",
        duration: "4 Days / 3 Nights",
        price: 13499,
        highlights: ["UNESCO Nilgiri Toy Train Ride", "Ooty Lake Boating & Rose Garden", "Doddabetta Peak Viewpoint", "Tea Factory Tour in Coonoor"],
      },
    ],
  },
  {
    id: "amritsar",
    name: "Amritsar",
    location: "Golden Temple & Wagah Border",
    stateCountry: "Punjab, India",
    category: "india",
    isFamous: true,
    rating: 4.9,
    reviews: 310,
    startingPrice: 8999,
    image: "https://images.unsplash.com/photo-1609947017136-9daf32a5eb16?auto=format&fit=crop&w=800&q=80",
    tagline: "Golden Temple serenity, sacred Sarovar, Wagah Border patriotism & legendary Amritsari food.",
    bestSeason: "Oct - Mar",
    tourLink: "/tours/domestic",
    packages: [
      {
        title: "Amritsar Golden Temple & Heritage Tour",
        duration: "3 Days / 2 Nights",
        price: 8999,
        highlights: ["Golden Temple Palki Sahib Ceremony", "Wagah Border Beating Retreat VIP Seats", "Jallianwala Bagh Historic Memorial", "Authentic Amritsari Food Tour"],
      },
    ],
  },

  // ==========================================
  // FOREIGN CITIES (INTERNATIONAL)
  // ==========================================
  {
    id: "dubai",
    name: "Dubai & Abu Dhabi",
    location: "Dubai Marina, Downtown & Abu Dhabi",
    stateCountry: "United Arab Emirates (UAE)",
    category: "foreign",
    isFamous: true,
    rating: 4.9,
    reviews: 780,
    startingPrice: 58000,
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80",
    tagline: "Futuristic skyscrapers, Burj Khalifa 148th floor, desert 4x4 safaris & mega malls.",
    bestSeason: "Oct - Apr",
    tourLink: "/tours/international",
    packages: [
      {
        title: "Dazzling Dubai & Abu Dhabi Grand Tour",
        duration: "5 Days / 4 Nights",
        price: 58000,
        highlights: ["Burj Khalifa 124th & 125th Floor Tickets", "Desert Safari with BBQ & Belly Dance", "Dubai Marina Luxury Dhow Cruise", "Abu Dhabi Sheikh Zayed Grand Mosque"],
      },
      {
        title: "Dubai City Break & Shopping Festival",
        duration: "4 Days / 3 Nights",
        price: 49999,
        highlights: ["Dubai Mall & Miracle Garden", "Gold Souk & Museum of the Future", "Yacht Cruise around Atlantis The Palm"],
      },
    ],
  },
  {
    id: "maldives-foreign",
    name: "Maldives",
    location: "North & South Malé Atolls",
    stateCountry: "Maldives",
    category: "foreign",
    isFamous: true,
    rating: 4.9,
    reviews: 890,
    startingPrice: 66000,
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80",
    tagline: "World's most coveted private overwater villas, crystal lagoons & manta ray diving.",
    bestSeason: "Nov - Apr",
    tourLink: "/tours/international",
    packages: [
      {
        title: "Maldives Luxury Overwater Island Escape",
        duration: "5 Days / 4 Nights",
        price: 66000,
        highlights: ["Overwater Lagoon Villa Stay", "All-Inclusive Meals & Drinks", "Speedboat Airport Transfers", "Sunset Dolphin Safari Cruise"],
      },
      {
        title: "Maldives Beach Escape Special",
        duration: "5 Days / 4 Nights",
        price: 69999,
        highlights: ["Private Water Pool Villa", "Complimentary Snorkeling Kit", "Balinese Spa Treatment for Couple"],
      },
    ],
  },
  {
    id: "bali",
    name: "Bali",
    location: "Ubud, Kuta, Seminyak & Nusa Penida",
    stateCountry: "Indonesia",
    category: "foreign",
    isFamous: true,
    rating: 4.8,
    reviews: 620,
    startingPrice: 54000,
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80",
    tagline: "Island of the Gods with sacred water temples, Ubud jungle swings & Nusa Penida cliffs.",
    bestSeason: "Apr - Oct",
    tourLink: "/tours/international",
    packages: [
      {
        title: "Exotic Bali Island & Ubud Culture Tour",
        duration: "6 Days / 5 Nights",
        price: 54000,
        highlights: ["Ubud Sacred Monkey Forest & Rice Terraces", "Nusa Penida Kelingking Beach Day Tour", "Tanah Lot Sunset Temple", "Water Sports at Benoa"],
      },
    ],
  },
  {
    id: "paris-switzerland",
    name: "Paris & Switzerland",
    location: "Paris, Zurich, Lucerne & Interlaken",
    stateCountry: "France & Switzerland",
    category: "foreign",
    isFamous: true,
    rating: 5.0,
    reviews: 950,
    startingPrice: 116000,
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
    tagline: "Eiffel Tower glittering lights, Seine River cruises & snow-capped Swiss Alpine peaks.",
    bestSeason: "May - Sep (Summer) & Dec - Feb (Snow)",
    tourLink: "/tours/international",
    packages: [
      {
        title: "Swiss Alps & Paris Romantic Dream",
        duration: "7 Days / 6 Nights",
        price: 116000,
        highlights: ["Eiffel Tower 2nd Floor & Seine Cruise", "Mt. Titlis Cable Car with Rotair", "Lucerne Chapel Bridge & Lake Cruise", "Swiss Pass Assistance Included"],
      },
    ],
  },
  {
    id: "thailand",
    name: "Thailand (Phuket & Bangkok)",
    location: "Bangkok, Phuket, Krabi & Phi Phi",
    stateCountry: "Thailand",
    category: "foreign",
    isFamous: true,
    rating: 4.8,
    reviews: 820,
    startingPrice: 41500,
    image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=800&q=80",
    tagline: "Emerald limestone karsts, James Bond island, vibrant floating markets & Thai massages.",
    bestSeason: "Nov - Apr",
    tourLink: "/tours/international",
    packages: [
      {
        title: "Thailand Highlights (Phuket, Krabi & Bangkok)",
        duration: "6 Days / 5 Nights",
        price: 41500,
        highlights: ["Phi Phi Islands Speedboat Tour with Lunch", "Bangkok Grand Palace & Wat Arun", "Krabi 4 Island Sunset Tour", "All Airport & Island Transfers"],
      },
    ],
  },
  {
    id: "singapore",
    name: "Singapore & Sentosa",
    location: "Marina Bay, Sentosa Island & Orchard",
    stateCountry: "Singapore",
    category: "foreign",
    isFamous: true,
    rating: 4.9,
    reviews: 690,
    startingPrice: 51500,
    image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=800&q=80",
    tagline: "Avatar-like Gardens by the Bay, Marina Bay Sands, Universal Studios & Night Safari.",
    bestSeason: "Nov - Aug (Year-Round)",
    tourLink: "/tours/international",
    packages: [
      {
        title: "Futuristic Singapore & Sentosa Island Tour",
        duration: "5 Days / 4 Nights",
        price: 51500,
        highlights: ["Universal Studios Singapore Full Day Pass", "Gardens by the Bay Flower Dome & Cloud Forest", "Sentosa Cable Car & S.E.A. Aquarium", "Night Safari Tram Ride"],
      },
    ],
  },
  {
    id: "turkey",
    name: "Turkey & Cappadocia",
    location: "Istanbul, Cappadocia & Bosphorus",
    stateCountry: "Turkey",
    category: "foreign",
    isFamous: true,
    rating: 4.9,
    reviews: 470,
    startingPrice: 89999,
    image: "https://images.unsplash.com/photo-1527838832700-5059252407fa?auto=format&fit=crop&w=800&q=80",
    tagline: "Sunrise hot air balloons over fairy chimneys, Blue Mosque & Bosphorus yacht dinners.",
    bestSeason: "Apr - Oct",
    tourLink: "/tours/international",
    packages: [
      {
        title: "Cultural Journey (Istanbul & Cappadocia)",
        duration: "8 Days / 7 Nights",
        price: 89999,
        highlights: ["Cappadocia Hot Air Balloon Sunrise Experience", "Cave Boutique Hotel Stay", "Hagia Sophia & Grand Bazaar Guided Walk", "Bosphorus Luxury Dinner Cruise"],
      },
    ],
  },
  {
    id: "london",
    name: "London & Edinburgh",
    location: "London, Thames & Edinburgh Castle",
    stateCountry: "United Kingdom (UK)",
    category: "foreign",
    isFamous: true,
    rating: 4.8,
    reviews: 430,
    startingPrice: 125000,
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=800&q=80",
    tagline: "Historic Big Ben, London Eye, royal Buckingham Palace & Scottish Highland castles.",
    bestSeason: "May - Sep",
    tourLink: "/tours/international",
    packages: [
      {
        title: "Best of Britain (London & Edinburgh)",
        duration: "6 Days / 5 Nights",
        price: 125000,
        highlights: ["London Eye Fast-Track Entry", "Thames River Cruise", "Buckingham Palace Changing of the Guards", "High-Speed Scenic Train to Edinburgh"],
      },
    ],
  },
  {
    id: "vietnam",
    name: "Vietnam (Hanoi & Da Nang)",
    location: "Hanoi, Halong Bay & Da Nang",
    stateCountry: "Vietnam",
    category: "foreign",
    isFamous: false,
    rating: 4.8,
    reviews: 350,
    startingPrice: 49900,
    image: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=800&q=80",
    tagline: "Overnight cruise among Halong Bay limestone towers, Ba Na Hills Golden Bridge.",
    bestSeason: "Oct - Apr",
    tourLink: "/tours/international",
    packages: [
      {
        title: "Vietnam Wonders (Hanoi, Halong Bay & Da Nang)",
        duration: "6 Days / 5 Nights",
        price: 49900,
        highlights: ["Overnight Luxury Halong Bay Cruise with Kayaking", "Ba Na Hills Cable Car & Giant Hands Bridge", "Hanoi Old Quarter Street Food Walk"],
      },
    ],
  },
  {
    id: "santorini-foreign",
    name: "Santorini",
    location: "Oia, Fira & Caldera Cliffs",
    stateCountry: "Greece",
    category: "foreign",
    isFamous: false,
    rating: 4.9,
    reviews: 580,
    startingPrice: 79999,
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80",
    tagline: "Iconic cobalt blue domes, whitewashed cliffside villas & legendary Aegean sunsets.",
    bestSeason: "May - Oct",
    tourLink: "/tours/international",
    packages: [
      {
        title: "Santorini Romance & Caldera Catamaran",
        duration: "5 Days / 4 Nights",
        price: 79999,
        highlights: ["Oia Sunset Viewpoint Hotel", "Private Caldera Catamaran Cruise with Dinner", "Red Beach & Volcanic Hot Springs", "Greek Wine Tasting Tour"],
      },
    ],
  },
  {
    id: "japan",
    name: "Tokyo & Kyoto",
    location: "Tokyo, Mount Fuji & Kyoto",
    stateCountry: "Japan",
    category: "foreign",
    isFamous: false,
    rating: 4.9,
    reviews: 340,
    startingPrice: 135000,
    image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80",
    tagline: "Mount Fuji vistas, ancient Kyoto bamboo groves, Shinkansen bullet trains & neon Tokyo.",
    bestSeason: "Mar - May (Cherry Blossoms) & Sep - Nov (Autumn)",
    tourLink: "/tours/international",
    packages: [
      {
        title: "Classic Japan Explorer (Tokyo, Mt. Fuji & Kyoto)",
        duration: "7 Days / 6 Nights",
        price: 135000,
        highlights: ["Shinkansen Bullet Train Experience", "Mt. Fuji 5th Station & Lake Ashi Cruise", "Fushimi Inari 10,000 Torii Gates in Kyoto", "Shibuya Crossing & Sensoji Temple"],
      },
    ],
  },
  {
    id: "italy",
    name: "Rome, Florence & Venice",
    location: "Rome, Florence, Tuscany & Venice",
    stateCountry: "Italy",
    category: "foreign",
    isFamous: false,
    rating: 4.9,
    reviews: 460,
    startingPrice: 119000,
    image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80",
    tagline: "Ancient Colosseum, Vatican museums, Renaissance art & romantic Venice gondolas.",
    bestSeason: "Apr - Jun & Sep - Nov",
    tourLink: "/tours/international",
    packages: [
      {
        title: "Italian Highlights (Rome, Florence & Venice)",
        duration: "6 Days / 5 Nights",
        price: 119000,
        highlights: ["Colosseum & Roman Forum Guided Entry", "Venice Grand Canal Gondola Ride", "Florence Duomo & Michelangelo's David", "Tuscan Vineyard Day Trip"],
      },
    ],
  },
  {
    id: "malaysia",
    name: "Kuala Lumpur & Langkawi",
    location: "Kuala Lumpur, Batu Caves & Langkawi",
    stateCountry: "Malaysia",
    category: "foreign",
    isFamous: false,
    rating: 4.7,
    reviews: 320,
    startingPrice: 38900,
    image: "https://images.unsplash.com/photo-1541417904950-b855846fe074?auto=format&fit=crop&w=800&q=80",
    tagline: "Petronas Twin Towers, giant rainbow Batu Caves stairs & duty-free Langkawi beaches.",
    bestSeason: "Nov - Aug (Year-Round)",
    tourLink: "/tours/international",
    packages: [
      {
        title: "Malaysia City & Tropical Island Combo",
        duration: "5 Days / 4 Nights",
        price: 38900,
        highlights: ["Petronas Twin Towers Skybridge", "Batu Caves Murugan Temple Tour", "Langkawi Cable Car & SkyBridge", "Island Hopping Boat Tour"],
      },
    ],
  },
  {
    id: "new-york",
    name: "New York City",
    location: "Manhattan, Brooklyn & Times Square",
    stateCountry: "United States (USA)",
    category: "foreign",
    isFamous: false,
    rating: 4.8,
    reviews: 410,
    startingPrice: 145000,
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=800&q=80",
    tagline: "The city that never sleeps, Times Square billboards, Central Park & Statue of Liberty.",
    bestSeason: "Apr - Jun & Sep - Nov",
    tourLink: "/tours/international",
    packages: [
      {
        title: "New York City Icon & Manhattan Skyline",
        duration: "5 Days / 4 Nights",
        price: 145000,
        highlights: ["Statue of Liberty & Ellis Island Ferry", "Empire State Building 86th Floor Deck", "Central Park Guided Bike Tour", "Times Square & Broadway Show Access"],
      },
    ],
  },
];

/**
 * Helper to get all destinations sorted: Famous ones first, then alphabetical
 */
export function getAllDestinations() {
  return [...DESTINATIONS_DATA].sort((a, b) => {
    if (a.isFamous && !b.isFamous) return -1;
    if (!a.isFamous && b.isFamous) return 1;
    return a.name.localeCompare(b.name);
  });
}

/**
 * Helper to get all Famous Cities (Top destinations)
 */
export function getFamousDestinations() {
  return DESTINATIONS_DATA.filter((d) => d.isFamous);
}

/**
 * Helper to filter destinations by query and category
 */
export function searchDestinations(query = "", category = "all") {
  const cleanQ = query.trim().toLowerCase();

  return DESTINATIONS_DATA.filter((item) => {
    // Category check
    if (category !== "all" && item.category !== category) {
      return false;
    }

    if (!cleanQ) return true;

    // Search matches city name, location, country/state, tagline, or package titles
    const matchesName = item.name.toLowerCase().includes(cleanQ);
    const matchesLocation = item.location.toLowerCase().includes(cleanQ);
    const matchesCountry = item.stateCountry.toLowerCase().includes(cleanQ);
    const matchesTagline = item.tagline.toLowerCase().includes(cleanQ);
    const matchesPackages = item.packages.some(
      (pkg) =>
        pkg.title.toLowerCase().includes(cleanQ) ||
        pkg.highlights.some((h) => h.toLowerCase().includes(cleanQ))
    );

    return matchesName || matchesLocation || matchesCountry || matchesTagline || matchesPackages;
  }).sort((a, b) => {
    // Exact name matches first
    const aExact = a.name.toLowerCase().startsWith(cleanQ);
    const bExact = b.name.toLowerCase().startsWith(cleanQ);
    if (aExact && !bExact) return -1;
    if (!aExact && bExact) return 1;
    // Famous next
    if (a.isFamous && !b.isFamous) return -1;
    if (!a.isFamous && b.isFamous) return 1;
    return 0;
  });
}

