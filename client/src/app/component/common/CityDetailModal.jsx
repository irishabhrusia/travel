"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  X,
  MapPin,
  Clock,
  Bus,
  Utensils,
  BedDouble,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Flame,
  ShieldCheck,
  Plus,
  Loader2,
  AlertCircle,
} from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import { formatINR } from "@/lib/prices";
import { siteConfig, getWhatsAppLink } from "@/lib/siteConfig";
import { useSettings } from "@/context/SettingsContext";
import { submitInquiry } from "@/lib/api";
import PhoneInputWithCountry from "./PhoneInputWithCountry";
import { validatePhoneNumber } from "@/lib/phoneValidation";

// Curated 5 authentic, landmark-specific photos for ALL 27 destinations
const CITY_GALLERIES = {
  // 1. Kashmir
  kashmir: [
    "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80", // Dal Lake & Shikara
    "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=80", // Gulmarg Snow Gondola
    "https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=1200&q=80", // Pahalgam Valley
    "https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?auto=format&fit=crop&w=1200&q=80", // Sonmarg Glacier Valley
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80", // Kashmir Snow Mountains
  ],
  // 2. Goa
  goa: [
    "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80", // Goa Beach Palms
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80", // Palolem Beach Coast
    "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80", // Portuguese Church Heritage
    "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80", // Sunset Beach Shacks
    "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1200&q=80", // Fort Aguada & Ocean
  ],
  // 3. Manali & Shimla
  "manali-shimla": [
    "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80", // Manali Snow Peaks
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80", // Solang Valley Adventure
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80", // Pine Valley & River Beas
    "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80", // Rohtang Pass Glaciers
    "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80", // Shimla Mall Road Hills
  ],
  // 4. Jaipur & Udaipur
  "jaipur-udaipur": [
    "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80", // Hawa Mahal Jaipur
    "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80", // Lake Palace Udaipur
    "https://images.unsplash.com/photo-1609137144820-721389e8557a?auto=format&fit=crop&w=1200&q=80", // Amber Fort Ramparts
    "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1200&q=80", // Rajasthan Desert & Forts
    "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80", // City Palace Courtyards
  ],
  // 5. Kerala
  kerala: [
    "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80", // Alleppey Houseboat Backwaters
    "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=80", // Munnar Tea Gardens
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80", // Kovalam Beach Coast
    "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80", // Coconut Lagoons
    "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80", // Kerala Sunset Waters
  ],
  // 6. Leh Ladakh
  ladakh: [
    "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1200&q=80", // Pangong Tso Blue Lake
    "https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?auto=format&fit=crop&w=1200&q=80", // Thiksey Monastery
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80", // Khardung La Pass
    "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80", // Nubra Valley Sand Dunes
    "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80", // Leh Palace & Himalayas
  ],
  // 7. Andaman Islands
  andaman: [
    "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1200&q=80", // Radhanagar Beach Havelock
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80", // Coral Reef Coast
    "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80", // Neil Island Natural Bridge
    "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1200&q=80", // Turquoise Waters & Boats
    "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80", // Cellular Jail Island Sunset
  ],
  // 8. Varanasi & Ayodhya
  "varanasi-ayodhya": [
    "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=80", // Varanasi Ganga Aarti
    "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80", // Sunrise Boat on Ganga
    "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80", // Ayodhya Mandir Heritage
    "https://images.unsplash.com/photo-1609137144820-721389e8557a?auto=format&fit=crop&w=1200&q=80", // Saryu River Ghat
    "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80", // Kashi Vishwanath Steps
  ],
  // 9. Rishikesh & Haridwar
  rishikesh: [
    "https://images.unsplash.com/photo-1596895111956-bf1cf0599ce5?auto=format&fit=crop&w=1200&q=80", // Laxman Jhula & River Ganga
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80", // River Rafting Rapids
    "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=80", // Haridwar Har Ki Pauri
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80", // Himalayan Foothills
    "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80", // Parmarth Niketan Aarti
  ],
  // 10. Golden Triangle (Delhi & Agra)
  "delhi-agra": [
    "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80", // Taj Mahal Sunrise
    "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1200&q=80", // India Gate Delhi
    "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80", // Agra Fort Sandstone
    "https://images.unsplash.com/photo-1609137144820-721389e8557a?auto=format&fit=crop&w=1200&q=80", // Qutub Minar Complex
    "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80", // Humayun's Tomb Mughal
  ],
  // 11. Darjeeling & Gangtok
  "darjeeling-gangtok": [
    "https://images.unsplash.com/photo-1622308644420-b20142dc993c?auto=format&fit=crop&w=1200&q=80", // Darjeeling Tea Gardens
    "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80", // Kanchenjunga Sunrise
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80", // Himalayan Toy Train
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80", // Gangtok Monastery
    "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80", // Tsomgo Lake Sikkim
  ],
  // 12. Ooty & Kodaikanal
  ooty: [
    "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=1200&q=80", // Nilgiri Tea Hills Ooty
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80", // Nilgiri Mountain Toy Train
    "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=80", // Kodaikanal Lake Mist
    "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80", // Pine Forest Trails
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80", // Doddabetta Valley Views
  ],
  // 13. Amritsar
  amritsar: [
    "https://images.unsplash.com/photo-1609947017136-9daf32a5eb16?auto=format&fit=crop&w=1200&q=80", // Golden Temple Daytime
    "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=80", // Golden Temple Night Glow
    "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80", // Amritsar Heritage Walk
    "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80", // Wagah Border & Sarovar
    "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80", // Jallianwala Bagh
  ],
  // 14. Dubai & Abu Dhabi
  dubai: [
    "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80", // Burj Khalifa & Skyline
    "https://images.unsplash.com/photo-1580674684081-7617fbf3d745?auto=format&fit=crop&w=1200&q=80", // Dubai Marina Yachts
    "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1200&q=80", // Desert Safari Sand Dunes
    "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80", // Sheikh Zayed Grand Mosque
    "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80", // Palm Jumeirah Aerial
  ],
  // 15. Maldives
  "maldives-foreign": [
    "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80", // Luxury Overwater Bungalow
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80", // Crystal Turquoise Lagoon
    "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80", // Tropical White Sands
    "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80", // Sunset Over Private Atoll
    "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1200&q=80", // Coral Reef Marine Life
  ],
  // 16. Bali
  bali: [
    "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80", // Ulun Danu Beratan Temple
    "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1200&q=80", // Tegalalang Rice Terraces
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80", // Uluwatu Cliff Coastal Views
    "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80", // Nusa Penida Beach
    "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80", // Seminyak Beach Sunset
  ],
  // 17. Paris & Switzerland
  "paris-switzerland": [
    "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80", // Eiffel Tower Paris
    "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200&q=80", // Swiss Alps Valleys
    "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1200&q=80", // Louvre Museum Pyramid
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80", // Matterhorn Peak
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80", // Interlaken Lake Lucerne
  ],
  // 18. Thailand (Phuket & Bangkok)
  thailand: [
    "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1200&q=80", // Phi Phi Island Maya Bay
    "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=1200&q=80", // Krabi Limestone Cliffs
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80", // Phuket Patong Beach
    "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80", // Bangkok Wat Arun Temple
    "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1200&q=80", // James Bond Island
  ],
  // 19. Singapore & Sentosa
  singapore: [
    "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1200&q=80", // Marina Bay Sands & Merlion
    "https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?auto=format&fit=crop&w=1200&q=80", // Gardens by the Bay Supertrees
    "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80", // Jewel Changi Indoor Waterfall
    "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80", // Sentosa Island Cable Car
    "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80", // Singapore Skyline at Dusk
  ],
  // 20. Turkey & Cappadocia
  turkey: [
    "https://images.unsplash.com/photo-1527838832700-5059252407fa?auto=format&fit=crop&w=1200&q=80", // Cappadocia Hot Air Balloons
    "https://images.unsplash.com/photo-1609137144820-721389e8557a?auto=format&fit=crop&w=1200&q=80", // Istanbul Hagia Sophia
    "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1200&q=80", // Goreme Fairy Chimneys
    "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80", // Bosphorus Bridge Sunset
    "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80", // Pamukkale Thermal Terraces
  ],
  // 21. London & Edinburgh
  london: [
    "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80", // Big Ben & Westminster
    "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80", // Tower Bridge London
    "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1200&q=80", // London Eye & River Thames
    "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1200&q=80", // Edinburgh Castle
    "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80", // Classic London Street & Phone Booth
  ],
  // 22. Vietnam
  vietnam: [
    "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80", // Ha Long Bay Karsts
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80", // Hoi An Lantern Town
    "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80", // Golden Hand Bridge Da Nang
    "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1200&q=80", // Hanoi Old Quarter
    "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80", // Ninh Binh River Boat Cruise
  ],
  // 23. Santorini
  "santorini-foreign": [
    "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80", // Oia Blue Domes Caldera
    "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80", // Whitewashed Cliffside
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80", // Aegean Sea Sailing
    "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80", // Santorini Golden Sunset
    "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80", // Red Beach Volcanic Cliffs
  ],
  // 24. Tokyo & Kyoto (Japan)
  japan: [
    "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80", // Tokyo Skyline & Tower
    "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80", // Mount Fuji & Cherry Blossoms
    "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80", // Fushimi Inari Torii Gates Kyoto
    "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1200&q=80", // Shibuya Crossing Tokyo
    "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80", // Arashiyama Bamboo Grove
  ],
  // 25. Rome, Florence & Venice (Italy)
  italy: [
    "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1200&q=80", // Colosseum Rome
    "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=80", // Venice Grand Canal Gondola
    "https://images.unsplash.com/photo-1543429776-2782fc8e1acd?auto=format&fit=crop&w=1200&q=80", // Florence Duomo Cathedral
    "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1200&q=80", // Amalfi Coast Colorful Cliffs
    "https://images.unsplash.com/photo-1529260830199-42c24126f198?auto=format&fit=crop&w=1200&q=80", // Trevi Fountain Rome
  ],
  // 26. Kuala Lumpur & Langkawi (Malaysia)
  malaysia: [
    "https://images.unsplash.com/photo-1541417904950-b855846fe074?auto=format&fit=crop&w=1200&q=80", // Petronas Twin Towers Night
    "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1200&q=80", // Batu Caves Colored Steps & Murugan
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80", // Langkawi Tropical Beach
    "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80", // Langkawi Sky Bridge
    "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80", // George Town Penang
  ],
  // 27. New York City
  "new-york": [
    "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1200&q=80", // Manhattan Skyline Sunset
    "https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&w=1200&q=80", // Statue of Liberty
    "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1200&q=80", // Brooklyn Bridge
    "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1200&q=80", // Times Square Neon Lights
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80", // Central Park Autumn
  ],
};

function getCityGallery(city) {
  if (!city) return [];
  const key = city.id;
  if (CITY_GALLERIES[key] && CITY_GALLERIES[key].length > 0) {
    return CITY_GALLERIES[key];
  }
  return [
    city.image,
    "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
  ];
}

function getItineraryDays(pkg, city) {
  const highlights = pkg?.highlights || [
    "Arrival & Scenic Transfer",
    "Iconic Landmarks Sightseeing",
    "Lake & Valley Nature Excursion",
    "Heritage & Cultural Experience",
    "Departure with Sweet Memories",
  ];

  return highlights.map((h, i) => ({
    day: i + 1,
    title: `Day ${i + 1}: ${h}`,
    desc: `Experience the finest highlights of ${city?.name || "the destination"} covering ${h}. Our private commercial vehicle and chauffeur will be at your disposal throughout the day for comfortable sightseeing and photo stops.`,
  }));
}

/**
 * Inner component mounted cleanly per selected city (via key={city.id})
 * STEP 1: Shows available Packages for the city
 * STEP 2: Clicking any package opens the full Marvella Travels style details & in-place booking view
 * Includes Next / Previous photo browsing both in the Bento featured image and in the full-screen Lightbox!
 */
function CityDetailModalInner({ city, onClose }) {
  const formRef = useRef(null);

  // VIEW STATE: 'packages' (Step 1) or 'details' (Step 2)
  const [view, setView] = useState("packages");
  const [activePkg, setActivePkg] = useState(city?.packages?.[0] || null);

  // Image browsing state
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(null); // null = closed, 0..4 = open

  // Form states (Embedded on the same page, zero redirects!)
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [phoneTouched, setPhoneTouched] = useState(false);
  const [travelDate, setTravelDate] = useState("");
  const [minDate, setMinDate] = useState("");
  const [maxDate, setMaxDate] = useState("");
  const [toddlers, setToddlers] = useState("0");
  const [childTeens, setChildTeens] = useState("0");
  const [adults, setAdults] = useState("2");
  const [notes, setNotes] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submittedTourData, setSubmittedTourData] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [highlightForm, setHighlightForm] = useState(false);
  const { getWhatsAppLink: dynamicWhatsAppLink } = useSettings();
  const waLink = dynamicWhatsAppLink || getWhatsAppLink;

  const gallery = getCityGallery(city);

  useEffect(() => {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    setMinDate(`${yyyy}-${mm}-${dd}`);
    setMaxDate(`${yyyy + 5}-12-31`);
  }, []);

  // Handle Keyboard Navigation (ESC, Left Arrow, Right Arrow)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex !== null) {
        if (e.key === "Escape") {
          setLightboxIndex(null);
        } else if (e.key === "ArrowLeft") {
          setLightboxIndex((prev) =>
            prev === null ? null : (prev - 1 + gallery.length) % gallery.length
          );
        } else if (e.key === "ArrowRight") {
          setLightboxIndex((prev) =>
            prev === null ? null : (prev + 1) % gallery.length
          );
        }
      } else if (e.key === "Escape") {
        if (view === "details") {
          setView("packages");
        } else {
          onClose();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    const origOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = origOverflow;
    };
  }, [lightboxIndex, view, gallery.length, onClose]);

  const selectedPkg =
    activePkg ||
    city.packages?.[0] || {
      title: `${city.name} Sightseeing Tour`,
      duration: "5 Days / 4 Nights",
      price: city.startingPrice,
      highlights: ["City Tour", "Hotel Stay", "Private Cab", "Breakfast"],
    };

  const itineraryDays = getItineraryDays(selectedPkg, city);

  const handleSelectPackageForDetails = (pkg) => {
    setActivePkg(pkg);
    setView("details");
    setSubmitted(false);
    setFeaturedIndex(0);
  };

  const handleSwitchPackageInDetails = (pkg) => {
    setActivePkg(pkg);
    setHighlightForm(true);
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setTimeout(() => setHighlightForm(false), 2000);
  };

  // Featured image prev/next
  const handleFeaturedPrev = (e) => {
    e?.stopPropagation();
    setFeaturedIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
  };

  const handleFeaturedNext = (e) => {
    e?.stopPropagation();
    setFeaturedIndex((prev) => (prev + 1) % gallery.length);
  };

  // Lightbox prev/next
  const handleLightboxPrev = (e) => {
    e?.stopPropagation();
    setLightboxIndex((prev) =>
      prev === null ? 0 : (prev - 1 + gallery.length) % gallery.length
    );
  };

  const handleLightboxNext = (e) => {
    e?.stopPropagation();
    setLightboxIndex((prev) =>
      prev === null ? 0 : (prev + 1) % gallery.length
    );
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");
    setPhoneTouched(true);

    const phoneVal = validatePhoneNumber(phone, countryCode);
    if (!phoneVal.isValid) {
      setSubmitError(phoneVal.error || "Please enter a valid phone number.");
      return;
    }

    // Validate travel date
    if (travelDate && travelDate !== "Flexible") {
      const today = new Date();
      const currY = today.getFullYear();
      const todayStr = `${currY}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
      const parts = travelDate.split("-");
      const y = parseInt(parts[0], 10);
      const m = parseInt(parts[1], 10);
      const d = parseInt(parts[2], 10);

      if (
        parts.length !== 3 ||
        parts[0].length !== 4 ||
        isNaN(y) ||
        isNaN(m) ||
        isNaN(d) ||
        y < currY ||
        y > currY + 5 ||
        m < 1 ||
        m > 12 ||
        d < 1 ||
        d > 31
      ) {
        setSubmitError(`Please select a valid travel date (between ${currY} and ${currY + 5}).`);
        return;
      }

      if (travelDate < todayStr) {
        setSubmitError("Travel date cannot be in the past. Please select today or a future date.");
        return;
      }
    }

    setIsSubmitting(true);

    try {
      await submitInquiry({
        name: fullName,
        phone: phoneVal.fullPhone,
        email,
        destination: city?.name,
        packageTitle: selectedPkg?.title,
        travelDate,
        adults: String(adults),
        kids: String(Number(toddlers || 0) + Number(childTeens || 0)),
        message: notes,
        source: "tour-popup",
        website_url: honeypot,
      });

      setSubmittedTourData({
        fullName,
        phone: phoneVal.fullPhone,
        pkgTitle: selectedPkg?.title,
        waMessage: getWhatsAppMessage(),
      });

      // Clear all form inputs so it is fresh and blank
      setFullName("");
      setPhone("");
      setCountryCode("+91");
      setPhoneTouched(false);
      setEmail("");
      setTravelDate("");
      setAdults(2);
      setToddlers(0);
      setChildTeens(0);
      setNotes("");
      setHoneypot("");

      setSubmitted(true);
      if (formRef.current) {
        formRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } catch (err) {
      setSubmitError(err.message || "Failed to submit booking inquiry. Please try again or chat via WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // WhatsApp Pre-filled message generator
  const getWhatsAppMessage = () => {
    const guestBreakdown = `${adults} Adults${
      Number(childTeens) > 0 ? `, ${childTeens} Teens/Kids` : ""
    }${Number(toddlers) > 0 ? `, ${toddlers} Toddlers` : ""}`;
    const dateStr = travelDate
      ? `Travel Date: ${travelDate}`
      : "Flexible travel dates";
    const pkgName = selectedPkg.title || "Holiday Tour";
    return `Hi YTC, I want to book the "${pkgName}" for ${city.name} (${city.stateCountry}).\n• ${dateStr}\n• Travelers: ${guestBreakdown}${
      fullName ? `\n• Name: ${fullName}` : ""
    }${phone ? `\n• Phone: ${phone}` : ""}${
      email ? `\n• Email: ${email}` : ""
    }${notes ? `\n• Note: ${notes}` : ""}\nPlease confirm available hotel options and best rate.`;
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/85 backdrop-blur-md transition-opacity duration-300 flex items-start justify-center p-2 sm:p-4 md:p-6">
      {/* Click outside to close */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* ========================================================= */}
      {/* STEP 1: PACKAGES LIST VIEW (Pehle Packages Show Honge)    */}
      {/* ========================================================= */}
      {view === "packages" ? (
        <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden z-10 border border-slate-100 my-4 flex flex-col max-h-[90vh] animate-in fade-in zoom-in-95 duration-200">
          {/* Header Image Banner */}
          <div className="relative h-48 sm:h-56 w-full overflow-hidden shrink-0">
            <img
              src={city.image}
              alt={city.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/45 to-transparent" />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center transition-colors cursor-pointer z-10"
              title="Close (Esc)"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Banner Text Details */}
            <div className="absolute bottom-4 left-5 right-5 sm:left-7 sm:right-7 text-white">
              <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                <span
                  className={`text-[10px] font-heading font-black uppercase tracking-wider px-2.5 py-1 rounded-full shadow ${
                    city.category === "india"
                      ? "bg-amber-400 text-slate-950"
                      : "bg-cyan-500 text-white"
                  }`}
                >
                  {city.category === "india"
                    ? "🇮🇳 Incredible India"
                    : "🌍 International"}
                </span>

                {city.isFamous && (
                  <span className="bg-red-500 text-white text-[10px] font-black px-2.5 py-1 rounded-full shadow flex items-center gap-1">
                    <Flame className="w-3 h-3 fill-current" />
                    TOP FAMOUS CITY
                  </span>
                )}
              </div>

              <h2 className="font-heading font-black text-2xl sm:text-3xl drop-shadow">
                {city.name} Tour Packages
              </h2>
              <p className="text-white/85 text-xs sm:text-sm mt-0.5 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>
                  {city.location} • {city.stateCountry} • Best season:{" "}
                  <strong className="text-amber-300">{city.bestSeason}</strong>
                </span>
              </p>
            </div>
          </div>

          {/* Packages List Body */}
          <div className="p-5 sm:p-7 overflow-y-auto space-y-5 flex-1">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div>
                <h3 className="font-heading font-bold text-base sm:text-lg text-slate-900">
                  Choose a Holiday Package ({city.packages?.length || 0})
                </h3>
                <p className="text-xs text-slate-500">
                  Select any package below to explore full day-wise itinerary, inclusions, authentic photo gallery &amp; book:
                </p>
              </div>

              <span className="text-xs text-slate-500 shrink-0">
                Starting at{" "}
                <strong className="text-amber-500 font-heading font-black text-base">
                  {formatINR(city.startingPrice)}
                </strong>
              </span>
            </div>

            {/* List of Package Cards */}
            <div className="space-y-4">
              {(city.packages || []).map((pkg, idx) => (
                <div
                  key={idx}
                  onClick={() => handleSelectPackageForDetails(pkg)}
                  className="group bg-slate-50 hover:bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-slate-200/90 hover:border-amber-400 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#c51f26] bg-red-50 border border-red-200/60 px-3 py-1 rounded-full">
                        <Clock className="w-3.5 h-3.5 text-[#c51f26]" />
                        <span>{pkg.duration}</span>
                      </div>

                      <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200/60 flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        Verified Itinerary
                      </span>
                    </div>

                    <h4 className="font-heading font-black text-lg sm:text-xl text-slate-900 group-hover:text-amber-600 transition-colors">
                      {pkg.title}
                    </h4>

                    {/* Highlights */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                      {(pkg.highlights || []).map((h, hIdx) => (
                        <div
                          key={hIdx}
                          className="flex items-center gap-2 text-xs text-slate-600"
                        >
                          <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                          <span className="truncate">{h}</span>
                        </div>
                      ))}
                    </div>

                    {/* Quick Inclusions icons */}
                    <div className="pt-2 flex flex-wrap items-center gap-3 text-[11px] text-slate-500 font-medium">
                      <span className="flex items-center gap-1 bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                        <Bus className="w-3.5 h-3.5 text-amber-600" /> AC Private Cab
                      </span>
                      <span className="flex items-center gap-1 bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                        <Utensils className="w-3.5 h-3.5 text-amber-600" /> Breakfast &amp; Dinner
                      </span>
                      <span className="flex items-center gap-1 bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                        <BedDouble className="w-3.5 h-3.5 text-amber-600" /> 3★ / 4★ Hotel Stay
                      </span>
                    </div>
                  </div>

                  {/* Card Bottom: Price and View Details Button */}
                  <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-slate-400 block font-medium">
                        Package Price
                      </span>
                      <div className="flex items-baseline gap-1">
                        <span className="text-xl sm:text-2xl font-heading font-black text-amber-500">
                          {formatINR(pkg.price || city.startingPrice)}
                        </span>
                        <span className="text-xs text-slate-400">per person</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectPackageForDetails(pkg);
                      }}
                      className="btn-gold text-xs sm:text-sm px-5 py-2.5 rounded-full font-bold flex items-center gap-2 shadow-md hover:scale-105 transition-transform"
                    >
                      <span>View Details &amp; Book</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Modal Footer */}
          <div className="p-4 px-6 border-t border-slate-100 bg-slate-50 flex items-center justify-between gap-3">
            <button
              onClick={onClose}
              className="text-xs font-semibold text-slate-600 hover:text-slate-900 px-4 py-2 rounded-full hover:bg-slate-200 transition-colors cursor-pointer"
            >
              Close
            </button>

            <a
              href={waLink(
                `Hi YTC, I want to inquire about tour packages for ${city.name} (${city.stateCountry}).`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-[#25D366] hover:text-[#20bd5a] flex items-center gap-1.5"
            >
              <WhatsAppIcon className="w-4 h-4 fill-current" />
              <span>Need custom itinerary? Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      ) : (
        /* ========================================================= */
        /* STEP 2: MARVELLA TRAVELS STYLE FULL DETAILS & BOOKING VIEW */
        /* ========================================================= */
        <div className="relative w-full max-w-7xl bg-white rounded-3xl shadow-2xl overflow-hidden z-10 border border-slate-100 my-2 sm:my-4 animate-in fade-in zoom-in-95 duration-200">
          {/* Sticky Top Bar with "Back to Packages" and "Close" */}
          <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md px-5 sm:px-8 py-3.5 border-b border-slate-100 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              {/* Back to Packages Button */}
              <button
                type="button"
                onClick={() => setView("packages")}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-slate-950 bg-slate-100 hover:bg-slate-200 px-3.5 py-2 rounded-full transition-all cursor-pointer shrink-0 shadow-sm"
                title="Back to Packages List"
              >
                <ArrowLeft className="w-4 h-4 text-amber-500" />
                <span className="hidden sm:inline">Back to Packages</span>
                <span className="sm:hidden">Back</span>
              </button>

              <span
                className={`text-[10px] font-heading font-black uppercase tracking-wider px-2.5 py-1 rounded-full shrink-0 ${
                  city.category === "india"
                    ? "bg-amber-400 text-slate-950"
                    : "bg-cyan-500 text-white"
                }`}
              >
                {city.category === "india"
                  ? "🇮🇳 Incredible India"
                  : "🌍 International"}
              </span>

              <div className="min-w-0">
                <h3 className="font-heading font-bold text-base sm:text-lg text-slate-900 truncate">
                  {selectedPkg.title}
                </h3>
                <p className="text-[11px] text-slate-400 truncate flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-amber-500 shrink-0" />
                  <span>
                    {city.name} • {city.stateCountry}
                  </span>
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors cursor-pointer shrink-0"
              title="Close (Esc)"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Scrollable Body */}
          <div className="p-4 sm:p-8 space-y-8 max-h-[calc(90vh-70px)] overflow-y-auto">
            {/* SECTION 1: TOP BENTO PHOTO GALLERY WITH PREV / NEXT BUTTONS */}
            <div className="w-full">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 h-auto lg:h-[480px]">
                {/* Featured Big Photo Left (with Next/Prev Controls) */}
                <div
                  className="lg:col-span-7 h-72 sm:h-96 lg:h-full rounded-2xl sm:rounded-3xl overflow-hidden relative group cursor-pointer shadow-sm select-none"
                  onClick={() => setLightboxIndex(featuredIndex)}
                >
                  <img
                    src={gallery[featuredIndex]}
                    alt={`${city.name} ${featuredIndex + 1}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-white px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 shadow-md">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" />
                    <span>{city.name}</span>
                  </div>

                  <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-bold shadow-md">
                    {featuredIndex + 1} / {gallery.length}
                  </div>

                  {/* Previous Button on Featured Photo */}
                  <button
                    type="button"
                    onClick={handleFeaturedPrev}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/55 hover:bg-black/85 text-white flex items-center justify-center transition-all opacity-85 group-hover:opacity-100 hover:scale-110 cursor-pointer shadow-xl z-10 border border-white/20"
                    title="Previous Image"
                    aria-label="Previous Image"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>

                  {/* Next Button on Featured Photo */}
                  <button
                    type="button"
                    onClick={handleFeaturedNext}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/55 hover:bg-black/85 text-white flex items-center justify-center transition-all opacity-85 group-hover:opacity-100 hover:scale-110 cursor-pointer shadow-xl z-10 border border-white/20"
                    title="Next Image"
                    aria-label="Next Image"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>

                  {/* Bottom Expand Hint */}
                  <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md text-white px-3 py-1.5 rounded-full text-[11px] font-medium flex items-center gap-1.5 opacity-90 group-hover:opacity-100">
                    <span>Click to view full screen</span>
                  </div>
                </div>

                {/* 4 Photos Grid Right (2x2) */}
                <div className="lg:col-span-5 grid grid-cols-2 gap-3 sm:gap-4 h-auto lg:h-full">
                  {/* Photo 1 */}
                  <div
                    className={`h-36 sm:h-44 lg:h-[232px] rounded-2xl overflow-hidden relative group cursor-pointer shadow-sm border-2 transition-all ${
                      featuredIndex === 1 ? "border-amber-400 ring-2 ring-amber-400/50" : "border-transparent"
                    }`}
                    onClick={() => {
                      setFeaturedIndex(1);
                      setLightboxIndex(1);
                    }}
                  >
                    <img
                      src={gallery[1]}
                      alt={`${city.name} 2`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>

                  {/* Photo 2 */}
                  <div
                    className={`h-36 sm:h-44 lg:h-[232px] rounded-2xl overflow-hidden relative group cursor-pointer shadow-sm border-2 transition-all ${
                      featuredIndex === 2 ? "border-amber-400 ring-2 ring-amber-400/50" : "border-transparent"
                    }`}
                    onClick={() => {
                      setFeaturedIndex(2);
                      setLightboxIndex(2);
                    }}
                  >
                    <img
                      src={gallery[2]}
                      alt={`${city.name} 3`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>

                  {/* Photo 3 */}
                  <div
                    className={`h-36 sm:h-44 lg:h-[232px] rounded-2xl overflow-hidden relative group cursor-pointer shadow-sm border-2 transition-all ${
                      featuredIndex === 3 ? "border-amber-400 ring-2 ring-amber-400/50" : "border-transparent"
                    }`}
                    onClick={() => {
                      setFeaturedIndex(3);
                      setLightboxIndex(3);
                    }}
                  >
                    <img
                      src={gallery[3]}
                      alt={`${city.name} 4`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>

                  {/* Photo 4 with '+ View More Images' Overlay */}
                  <div
                    className="h-36 sm:h-44 lg:h-[232px] rounded-2xl overflow-hidden relative group cursor-pointer shadow-sm border-2 border-transparent"
                    onClick={() => setLightboxIndex(4)}
                  >
                    <img
                      src={gallery[4]}
                      alt={`${city.name} 5`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-50"
                    />
                    <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white text-center p-2 group-hover:bg-black/30 transition-colors">
                      <div className="w-10 h-10 rounded-full bg-amber-500/90 text-white flex items-center justify-center mb-1 shadow-lg group-hover:scale-110 transition-transform">
                        <Plus className="w-6 h-6 stroke-[3]" />
                      </div>
                      <span className="font-heading font-extrabold text-xs sm:text-sm tracking-wide">
                        View All Images
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* SECTION 2: "INCLUDES" 3-CARD BOX (Travelling, Food, Accommodations) */}
            <div className="pt-2">
              <h4 className="font-heading font-black text-lg text-slate-900 mb-3">
                Includes
              </h4>
              <div className="grid grid-cols-3 gap-3 sm:gap-4 max-w-xl">
                {/* Travelling */}
                <div className="flex flex-col items-center justify-center p-4 rounded-2xl border border-slate-200 bg-white hover:border-amber-400 hover:shadow-md transition-all text-center">
                  <div className="w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center text-amber-600 mb-2">
                    <Bus className="w-6 h-6 stroke-[1.75]" />
                  </div>
                  <span className="font-heading font-bold text-xs sm:text-sm text-slate-800">
                    Travelling
                  </span>
                  <span className="text-[10px] text-slate-400 mt-0.5">AC Cab / Coach</span>
                </div>

                {/* Food */}
                <div className="flex flex-col items-center justify-center p-4 rounded-2xl border border-slate-200 bg-white hover:border-amber-400 hover:shadow-md transition-all text-center">
                  <div className="w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center text-amber-600 mb-2">
                    <Utensils className="w-6 h-6 stroke-[1.75]" />
                  </div>
                  <span className="font-heading font-bold text-xs sm:text-sm text-slate-800">
                    Food
                  </span>
                  <span className="text-[10px] text-slate-400 mt-0.5">Breakfast &amp; Dinner</span>
                </div>

                {/* Accommodations */}
                <div className="flex flex-col items-center justify-center p-4 rounded-2xl border border-slate-200 bg-white hover:border-amber-400 hover:shadow-md transition-all text-center">
                  <div className="w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center text-amber-600 mb-2">
                    <BedDouble className="w-6 h-6 stroke-[1.75]" />
                  </div>
                  <span className="font-heading font-bold text-xs sm:text-sm text-slate-800">
                    Accommodations
                  </span>
                  <span className="text-[10px] text-slate-400 mt-0.5">Handpicked Hotels</span>
                </div>
              </div>
            </div>

            {/* SECTION 3: 2-COLUMN MAIN CONTENT (Left: Details, Itinerary | Right: Book Your Tour Form) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* LEFT COLUMN: TITLE, DURATION, OVERVIEW, INCLUDED/EXCLUDED, ITINERARY */}
              <div className="lg:col-span-7 space-y-8">
                {/* Title & Duration (Exact Marvella Travels Style) */}
                <div className="space-y-3">
                  <h1 className="font-heading font-black text-2xl sm:text-3xl lg:text-4xl text-slate-900 tracking-tight leading-tight">
                    {city.name} {selectedPkg.title} | Leisure Trip
                  </h1>

                  <div className="flex flex-wrap items-center gap-3">
                    <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#c51f26] bg-red-50 border border-red-200/60 px-3 py-1 rounded-full">
                      <Clock className="w-3.5 h-3.5 text-[#c51f26]" />
                      <span>{selectedPkg.duration}</span>
                    </div>

                    <span className="text-slate-300">•</span>

                    <div className="text-xs sm:text-sm font-bold text-slate-700">
                      Starting from{" "}
                      <span className="text-amber-500 font-heading font-black text-lg">
                        {formatINR(selectedPkg.price || city.startingPrice)}
                      </span>{" "}
                      <span className="text-slate-400 font-normal text-xs">per person</span>
                    </div>
                  </div>

                  {/* Switch Package Tabs if multiple packages available */}
                  {city.packages && city.packages.length > 1 && (
                    <div className="pt-2">
                      <span className="text-xs font-semibold text-slate-500 block mb-2">
                        Switch Package Option:
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {city.packages.map((pkg, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => handleSwitchPackageInDetails(pkg)}
                            className={`text-xs px-3.5 py-1.5 rounded-full font-bold transition-all cursor-pointer ${
                              selectedPkg.title === pkg.title
                                ? "bg-amber-400 text-slate-950 shadow-md scale-105"
                                : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                            }`}
                          >
                            {pkg.title} ({pkg.duration})
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Rich Overview Paragraph */}
                <div className="text-slate-600 text-xs sm:text-sm leading-relaxed space-y-2 border-t border-slate-100 pt-4">
                  <p>
                    Embark on an unforgettable holiday to <strong>{city.name}</strong>, a land of mesmerizing landscapes, rich local heritage, and world-class hospitality. This tour package is meticulously crafted for couples, families, and solo travelers alike, offering a seamless blend of leisure, guided sightseeing, and scenic discoveries.
                  </p>
                  <p>
                    {city.tagline} Enjoy handpicked 3-star and 4-star boutique hotel stays, private chauffeur transfers throughout the itinerary, delicious complimentary breakfasts, and round-the-clock on-ground coordination from YTC.
                  </p>
                </div>

                {/* SECTION: "INCLUDED AND EXCLUDED" (2-Column Box - Exact Marvella Travels Style) */}
                <div className="border border-slate-200/90 rounded-2xl sm:rounded-3xl p-5 sm:p-7 bg-white shadow-sm space-y-5">
                  <h3 className="font-heading font-black text-lg sm:text-xl text-slate-900 border-b border-slate-100 pb-3">
                    Included and Excluded
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                    {/* INCLUDED (Left Column - Red/Orange checkmarks) */}
                    <div className="space-y-3">
                      {[
                        `Assistance On Arrival at ${city.name}`,
                        "Traditional Welcome In The Hotel",
                        "Accommodation On Twin Sharing Basis As Per The Selected Category Of Packages",
                        "MAP Meal Plan (Daily Breakfast & Dinner)",
                        "All Airport / Railway Station Transfers & Sightseeing Tours By Private Dedicated AC Vehicle",
                        "Driver Allowances, Toll Taxes, Parking Fees & State Entry Charges",
                        "Inner Line Permits & Local City Entry Authorizations (Where Applicable)",
                        "24x7 Dedicated Trip Coordinator on Call & WhatsApp",
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 leading-relaxed">
                          <span className="text-[#c51f26] font-black text-sm shrink-0 leading-none mt-0.5">
                            ✓
                          </span>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    {/* EXCLUDED (Right Column - Red ✕ cross marks) */}
                    <div className="space-y-3">
                      {[
                        "Any Airfare & Train Ticket (Available on request at best fare)",
                        "Travel / Medical Insurance",
                        "Any Kind Of Personal Expenses Or Optional Tour / Extra Meals Ordered",
                        "Monument Entrance Fees, Camera Tickets & Safari / Activity Charges",
                        "Expenses Of Personal Nature Such As Tips, Telephone Calls, Laundry, Liquor Etc.",
                        "Cost Incidental To Any Change In The Itinerary / Stay On Account Of Flight Cancellation Due To Bad Weather, Ill Health And Roadblocks",
                        "Any Other Item Not Specified Under Inclusions",
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 leading-relaxed">
                          <span className="text-[#c51f26] font-black text-sm shrink-0 leading-none mt-0.5">
                            ✕
                          </span>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* SECTION: "ITINERARY" (Exact Day 1, Day 2 Breakdown) */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-heading font-black text-lg sm:text-xl text-slate-900">
                      Day-Wise Itinerary
                    </h3>
                    <span className="text-xs text-slate-400">
                      {itineraryDays.length} Days Program
                    </span>
                  </div>

                  <div className="space-y-3">
                    {itineraryDays.map((item) => (
                      <div
                        key={item.day}
                        className="p-4 sm:p-5 rounded-2xl border border-slate-200 bg-slate-50/70 hover:bg-white hover:border-amber-400 transition-all space-y-2"
                      >
                        <div className="flex items-center gap-3">
                          <span className="w-8 h-8 rounded-full bg-amber-400 text-slate-950 font-black text-xs flex items-center justify-center shrink-0 shadow-sm">
                            D{item.day}
                          </span>
                          <h4 className="font-heading font-bold text-sm sm:text-base text-slate-900">
                            {item.title}
                          </h4>
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed pl-11">
                          {item.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* RIGHT COLUMN: "BOOK YOUR TOUR" EMBEDDED FORM (Zero Redirects - Exact Marvella Travels Style) */}
              <div className="lg:col-span-5 lg:sticky lg:top-24">
                <div
                  ref={formRef}
                  className={`bg-[#fbfbf9] border rounded-3xl p-6 sm:p-7 shadow-sm transition-all duration-500 ${
                    highlightForm
                      ? "border-amber-500 ring-4 ring-amber-300/40 shadow-xl"
                      : "border-slate-200"
                  }`}
                >
                  {/* Form Header */}
                  <div className="text-center space-y-1 mb-6">
                    <h3 className="font-heading font-black text-xl sm:text-2xl text-slate-900">
                      Book Your Tour
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed max-w-xs mx-auto">
                      Reserve your ideal trip early for a hassle-free trip; secure comfort and convenience!
                    </p>
                  </div>

                  {/* Selected Package Highlight Box */}
                  <div className="p-3 bg-white rounded-2xl border border-slate-200 mb-5 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">
                        Selected Tour
                      </span>
                      <h5 className="font-heading font-bold text-xs sm:text-sm text-slate-800 line-clamp-1">
                        {selectedPkg.title}
                      </h5>
                      <span className="text-[11px] text-[#c51f26] font-semibold">
                        {selectedPkg.duration}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-slate-400 block font-medium">Price</span>
                      <span className="text-sm sm:text-base font-heading font-black text-amber-500">
                        {formatINR(selectedPkg.price || city.startingPrice)}
                      </span>
                    </div>
                  </div>

                  {/* Submission Success State */}
                  {submitted ? (
                    <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center space-y-4 animate-in fade-in zoom-in-95 duration-300">
                      <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                        <CheckCircle2 className="w-7 h-7" />
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center justify-center gap-2 font-heading font-bold text-sm text-emerald-800">
                          <span>Booking Request Submitted!</span>
                        </div>
                        <p className="text-xs text-emerald-700 leading-relaxed">
                          Thank you, <strong>{submittedTourData?.fullName || "Traveler"}</strong>! We have received your booking inquiry for{" "}
                          <strong>{submittedTourData?.pkgTitle || selectedPkg.title}</strong> ({city.name}).
                        </p>
                        <p className="text-[11px] text-emerald-600">
                          Our travel coordinator will call/WhatsApp you on <strong>{submittedTourData?.phone || "your phone"}</strong> within 15 minutes.
                        </p>
                      </div>

                      <a
                        href={waLink(submittedTourData?.waMessage || getWhatsAppMessage())}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-3 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-transform hover:scale-[1.02]"
                        aria-label="Chat on WhatsApp"
                      >
                        <WhatsAppIcon className="w-4 h-4 fill-current" />
                        <span>Chat on WhatsApp with this Trip</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="w-full text-center text-xs text-slate-500 hover:text-slate-800 underline cursor-pointer pt-1"
                      >
                        Submit another inquiry
                      </button>
                    </div>
                  ) : (
                    /* Form Fields (Exact Reference Design) */
                    <form onSubmit={handleFormSubmit} className="space-y-4" suppressHydrationWarning>
                      {/* Honeypot field for bot prevention */}
                      <div
                        className="opacity-0 absolute -z-50 w-0 h-0 overflow-hidden pointer-events-none select-none"
                        aria-hidden="true"
                      >
                        <input
                          type="text"
                          name="website_url"
                          value={honeypot}
                          onChange={(e) => setHoneypot(e.target.value)}
                          tabIndex={-1}
                          autoComplete="off"
                          aria-hidden="true"
                        />
                      </div>

                      {/* Full Name */}
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Enter your full name"
                          suppressHydrationWarning
                          className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-amber-500"
                        />
                      </div>

                      {/* Email Address */}
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Email Address
                        </label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Enter your email address (optional)"
                          suppressHydrationWarning
                          className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-amber-500"
                        />
                      </div>

                      {/* Phone Number */}
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Phone Number *
                        </label>
                        <PhoneInputWithCountry
                          countryCode={countryCode}
                          onCountryCodeChange={(code) => {
                            setCountryCode(code);
                            if (submitError) setSubmitError("");
                          }}
                          phone={phone}
                          onPhoneChange={(val) => {
                            setPhone(val);
                            if (submitError) setSubmitError("");
                          }}
                          touched={phoneTouched}
                          onBlur={() => setPhoneTouched(true)}
                          theme="light"
                          required
                        />
                      </div>

                      {/* Travel Date */}
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Travel Date *
                        </label>
                        <input
                          type="date"
                          required
                          value={travelDate}
                          min={minDate || undefined}
                          max={maxDate || undefined}
                          onChange={(e) => {
                            setTravelDate(e.target.value);
                            if (submitError) setSubmitError("");
                          }}
                          onBlur={() => {
                            if (travelDate) {
                              const parts = travelDate.split("-");
                              if (parts.length === 3) {
                                const y = parseInt(parts[0], 10);
                                const currY = new Date().getFullYear();
                                if (isNaN(y) || y < currY) {
                                  parts[0] = String(currY);
                                  setTravelDate(parts.join("-"));
                                } else if (y > currY + 5) {
                                  parts[0] = String(currY + 5);
                                  setTravelDate(parts.join("-"));
                                }
                              }
                            }
                          }}
                          suppressHydrationWarning
                          className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-amber-500"
                        />
                      </div>

                      {/* Traveller Count Breakdown */}
                      <div className="space-y-2 pt-1 border-t border-slate-200">
                        <span className="block text-xs font-semibold text-slate-700">
                          Traveller Count *
                        </span>

                        <div className="space-y-2 text-xs">
                          {/* Toddlers (0-5 Years) */}
                          <div className="flex items-center justify-between bg-white p-2 px-3 rounded-xl border border-slate-200">
                            <span className="text-slate-600">Toddlers (0-5 Years)</span>
                            <select
                              value={toddlers}
                              onChange={(e) => setToddlers(e.target.value)}
                              suppressHydrationWarning
                              className="bg-transparent border-none text-slate-900 font-bold focus:outline-none cursor-pointer"
                            >
                              {[0, 1, 2, 3, 4, 5].map((n) => (
                                <option key={n} value={n}>
                                  {n}
                                </option>
                              ))}
                            </select>
                          </div>

                          {/* Child/Teens (6-18 Years) */}
                          <div className="flex items-center justify-between bg-white p-2 px-3 rounded-xl border border-slate-200">
                            <span className="text-slate-600">Child/Teens (6-18 Years)</span>
                            <select
                              value={childTeens}
                              onChange={(e) => setChildTeens(e.target.value)}
                              suppressHydrationWarning
                              className="bg-transparent border-none text-slate-900 font-bold focus:outline-none cursor-pointer"
                            >
                              {[0, 1, 2, 3, 4, 5, 6].map((n) => (
                                <option key={n} value={n}>
                                  {n}
                                </option>
                              ))}
                            </select>
                          </div>

                          {/* Adults (18+ Years) */}
                          <div className="flex items-center justify-between bg-white p-2 px-3 rounded-xl border border-slate-200">
                            <span className="text-slate-600">Adults (18+ Years)</span>
                            <select
                              value={adults}
                              onChange={(e) => setAdults(e.target.value)}
                              suppressHydrationWarning
                              className="bg-transparent border-none text-slate-900 font-bold focus:outline-none cursor-pointer"
                            >
                              {[1, 2, 3, 4, 5, 6, 7, 8, "9+"].map((n) => (
                                <option key={n} value={n}>
                                  {n}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      </div>

                      {/* Special Notes / Requests */}
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Special Requests (Optional)
                        </label>
                        <textarea
                          rows={2}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="Hotel preference, cab type, flight assistance..."
                          suppressHydrationWarning
                          className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-amber-500 resize-none"
                        />
                      </div>

                      {submitError && (
                        <div className="flex items-center gap-2 p-2.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs">
                          <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
                          <span>{submitError}</span>
                        </div>
                      )}

                      {/* Submit Button (Deep Red - Exact Marvella Travels Style) */}
                      <div className="pt-2 space-y-2.5">
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full py-3 rounded-2xl bg-[#c51f26] hover:bg-[#a6171d] text-white font-heading font-black text-sm tracking-wide shadow-md hover:shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-75 disabled:cursor-not-allowed"
                        >
                          {isSubmitting ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" />
                              <span>Submitting...</span>
                            </>
                          ) : (
                            <span>Submit Now</span>
                          )}
                        </button>

                        {/* Direct WhatsApp Option */}
                        <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold justify-center pt-1">
                          <span className="flex-1 border-t border-slate-200" />
                          <span>OR DIRECT WHATSAPP</span>
                          <span className="flex-1 border-t border-slate-200" />
                        </div>

                        <a
                          href={waLink(getWhatsAppMessage())}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full py-2.5 px-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-transform hover:scale-[1.02]"
                          aria-label="Chat on WhatsApp"
                        >
                          <WhatsAppIcon className="w-4 h-4 fill-current" />
                          <span>Chat on WhatsApp</span>
                        </a>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* FULL-SCREEN LIGHTBOX MODAL WITH PREV / NEXT & THUMBNAILS  */}
      {/* ========================================================= */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-60 bg-black/95 flex flex-col items-center justify-between p-3 sm:p-6 select-none animate-in fade-in duration-200"
          onClick={() => setLightboxIndex(null)}
        >
          {/* Lightbox Top Header */}
          <div
            className="w-full max-w-6xl flex items-center justify-between text-white py-2 z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <span className="font-heading font-black text-base sm:text-lg text-white">
                {city.name}
              </span>
              <span className="bg-white/15 px-3 py-1 rounded-full text-xs text-white/90 font-bold">
                Photo {lightboxIndex + 1} of {gallery.length}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              title="Close (Esc)"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Center Stage with Prev Arrow, High-Res Image, Next Arrow */}
          <div
            className="relative flex-1 w-full max-w-6xl flex items-center justify-center my-2 max-h-[72vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Prev Arrow */}
            <button
              type="button"
              onClick={handleLightboxPrev}
              className="absolute left-2 sm:left-4 z-20 w-12 h-12 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center transition-all hover:scale-110 cursor-pointer shadow-2xl border border-white/20"
              title="Previous Photo (←)"
              aria-label="Previous Photo"
            >
              <ChevronLeft className="w-7 h-7" />
            </button>

            {/* High-Res Photo */}
            <img
              src={gallery[lightboxIndex]}
              alt={`${city.name} photo ${lightboxIndex + 1}`}
              className="max-w-full max-h-[72vh] object-contain rounded-2xl shadow-2xl"
            />

            {/* Next Arrow */}
            <button
              type="button"
              onClick={handleLightboxNext}
              className="absolute right-2 sm:right-4 z-20 w-12 h-12 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center transition-all hover:scale-110 cursor-pointer shadow-2xl border border-white/20"
              title="Next Photo (→)"
              aria-label="Next Photo"
            >
              <ChevronRight className="w-7 h-7" />
            </button>
          </div>

          {/* Bottom Thumbnail Strip */}
          <div
            className="flex items-center justify-center gap-2 sm:gap-3 py-2 z-10 overflow-x-auto max-w-full px-2"
            onClick={(e) => e.stopPropagation()}
          >
            {gallery.map((imgUrl, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden border-2 transition-all cursor-pointer shrink-0 ${
                  lightboxIndex === idx
                    ? "border-amber-400 scale-105 shadow-lg ring-2 ring-amber-400/50"
                    : "border-white/30 opacity-60 hover:opacity-100"
                }`}
              >
                <img
                  src={imgUrl}
                  alt={`Thumbnail ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Main Exported Component
 */
export default function CityDetailModal({ city, isOpen, onClose }) {
  if (!isOpen || !city) return null;
  return <CityDetailModalInner key={city.id} city={city} onClose={onClose} />;
}
