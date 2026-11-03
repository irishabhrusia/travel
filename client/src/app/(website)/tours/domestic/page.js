"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { MapPin, Clock, Star, ArrowRight, CheckCircle2, X, Phone, ShieldCheck, Sparkles, Filter } from "lucide-react";
import Price from "@/app/component/common/Price";
import { SlideUp, AnimateIn } from "@/app/component/animations";
import { DOMESTIC_TOUR_PRICES } from "@/lib/prices";
import { getPackages } from "@/lib/api";

export default function DomesticToursPage() {
  const [selectedTour, setSelectedTour] = useState(null);
  const [selectedRegion, setSelectedRegion] = useState("all");

  const domesticTours = [
    {
      id: "kashmir-paradise",
      title: "Kashmir Paradise & Valley Tour",
      region: "north",
      location: "Srinagar, Gulmarg & Pahalgam",
      duration: "6 Days / 5 Nights",
      price: DOMESTIC_TOUR_PRICES["kashmir-paradise"],
      rating: 4.9,
      reviews: 420,
      image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80",
      description: "Experience the Heaven on Earth with iconic Dal Lake Shikara ride, luxury houseboat stay, Gulmarg Gondola snow ride, and Pahalgam Betaab Valley.",
      highlights: ["Dal Lake Houseboat Stay", "Gulmarg Gondola Ride (Phase 1 & 2)", "Pahalgam Betaab & Aru Valley", "Shikara Ride at Sunset", "All Transfers in Private Cab"],
    },
    {
      id: "kerala-backwaters",
      title: "Kerala Backwaters & Munnar Hills",
      region: "south",
      location: "Cochin, Munnar, Thekkady & Alleppey",
      duration: "5 Days / 4 Nights",
      price: DOMESTIC_TOUR_PRICES["kerala-backwaters"],
      rating: 4.8,
      reviews: 380,
      image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80",
      description: "Cruise the emerald backwaters in a private luxury houseboat, breathe in aromatic tea gardens of Munnar, and watch spice plantations in Thekkady.",
      highlights: ["Alleppey Houseboat with All Meals", "Munnar Tea Gardens & Mattupetty Dam", "Periyar Wildlife Sanctuary", "Traditional Kathakali Show", "Private AC Cab for Sightseeing"],
    },
    {
      id: "rajasthan-royal",
      title: "Royal Rajasthan Heritage Tour",
      region: "west",
      location: "Jaipur, Udaipur, Jodhpur & Jaisalmer",
      duration: "7 Days / 6 Nights",
      price: DOMESTIC_TOUR_PRICES["rajasthan-royal"],
      rating: 4.9,
      reviews: 510,
      image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=800&q=80",
      description: "Relive royalty with majestic fort tours, royal palace stays, Udaipur romantic lake boat cruises, and Jaisalmer desert camel safari under the stars.",
      highlights: ["Amer Fort & Hawa Mahal", "Lake Pichola Sunset Boat Ride", "Sam Sand Dunes Camel Safari", "Rajasthani Cultural Dance & Gala Dinner", "Heritage Hotel Stays"],
    },
    {
      id: "himachal-shimla-manali",
      title: "Himachal Wonders (Shimla & Manali)",
      region: "north",
      location: "Shimla, Kufri, Manali & Solang",
      duration: "6 Days / 5 Nights",
      price: DOMESTIC_TOUR_PRICES["himachal-shimla-manali"],
      rating: 4.7,
      reviews: 460,
      image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
      description: "Towering pine forests, snow-clad mountain peaks, Solang Valley adventure sports, Atal Tunnel, and serene Himalayan apple orchards.",
      highlights: ["Solang Valley Adventure Sports", "Atal Tunnel & Sissu Valley Day Trip", "Kufri Snow Viewpoint", "Mall Road Evening Walks", "Daily Breakfast & Dinner Included"],
    },
    {
      id: "goa-beach-bliss",
      title: "Goa Beach, Cruise & Party Escape",
      region: "west",
      location: "North Goa & South Goa",
      duration: "4 Days / 3 Nights",
      price: DOMESTIC_TOUR_PRICES["goa-beach-bliss"],
      rating: 4.8,
      reviews: 620,
      image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80",
      description: "Sun, sand, and ocean breezes. Relax on pristine beaches, enjoy watersports at Baga/Calangute, explore Portuguese churches, and take a sunset river cruise.",
      highlights: ["Mandovi River Sunset Cruise", "Calangute & Baga Beach Watersports", "Old Goa Heritage Basilicas", "Resort Stay with Swimming Pool", "Airport / Railway Station Transfers"],
    },
    {
      id: "ladakh-expedition",
      title: "Leh Ladakh Himalayan Expedition",
      region: "north",
      location: "Leh, Nubra Valley & Pangong Lake",
      duration: "7 Days / 6 Nights",
      price: DOMESTIC_TOUR_PRICES["ladakh-expedition"],
      rating: 4.9,
      reviews: 290,
      image: "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=800&q=80",
      description: "The ultimate road adventure. Cross Khardung La (world highest motorable pass), camp beside the surreal blue waters of Pangong Lake, and ride double-humped camels.",
      highlights: ["Pangong Lake Luxury Camp Stay", "Khardung La Pass (17,582 ft)", "Nubra Valley Hunder Sand Dunes", "Magnetic Hill & Hall of Fame", "Oxygen Cylinder & First Aid Support"],
    },
    {
      id: "andaman-islands",
      title: "Andaman Emerald Islands & Beaches",
      region: "south",
      location: "Port Blair, Havelock & Neil Island",
      duration: "6 Days / 5 Nights",
      price: DOMESTIC_TOUR_PRICES["andaman-islands"],
      rating: 4.9,
      reviews: 340,
      image: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=800&q=80",
      description: "Turquoise waters and white powdery beaches. Visit Asia's best Radhanagar Beach, witness Cellular Jail Light & Sound show, and cruise on luxury Catamaran.",
      highlights: ["Radhanagar Beach Sunset", "Cellular Jail Historical Tour", "Luxury Cruise (Makruzz/Green Ocean)", "Elephant Beach Snorkeling Trip", "Beachside Resort Accommodations"],
    },
    {
      id: "golden-triangle",
      title: "Golden Triangle Heritage Circuit",
      region: "north",
      location: "Delhi, Agra Taj Mahal & Jaipur",
      duration: "5 Days / 4 Nights",
      price: DOMESTIC_TOUR_PRICES["golden-triangle"],
      rating: 4.8,
      reviews: 480,
      image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80",
      description: "India's most iconic cultural tour: Red Fort & Qutub Minar in Delhi, sunrise at the Wonder of the World Taj Mahal in Agra, and Pink City palaces in Jaipur.",
      highlights: ["Taj Mahal Sunrise Guided Tour", "Agra Fort & Fatehpur Sikri", "Jaipur Amber Fort & City Palace", "Delhi City Highlights Sightseeing", "Comfortable AC Chauffeur Cab"],
    },
    {
      id: "darjeeling-gangtok",
      title: "Sikkim & Darjeeling Himalayan Enchantment",
      region: "east",
      location: "Darjeeling, Gangtok & Tsomgo Lake",
      duration: "6 Days / 5 Nights",
      price: DOMESTIC_TOUR_PRICES["darjeeling-gangtok"],
      rating: 4.8,
      reviews: 260,
      image: "https://images.unsplash.com/photo-1622308644420-b20142dc993c?auto=format&fit=crop&w=800&q=80",
      description: "Mt. Kanchenjunga sunrise from Tiger Hill, heritage Himalayan Toy Train, serene high-altitude Tsomgo Lake, and sacred Buddhist monasteries in Gangtok.",
      highlights: ["Tiger Hill Sunrise over Kanchenjunga", "Tsomgo Glacial Lake & Baba Mandir", "Darjeeling Himalayan Toy Train Ride", "Rumtek Monastery & Tea Gardens", "Private Cab for All Transfers"],
    },
    {
      id: "amritsar-golden-temple",
      title: "Amritsar Golden Temple & Wagah Heritage",
      region: "north",
      location: "Amritsar & Wagah Border",
      duration: "3 Days / 2 Nights",
      price: DOMESTIC_TOUR_PRICES["amritsar-golden-temple"],
      rating: 4.9,
      reviews: 310,
      image: "https://images.unsplash.com/photo-1609947017136-9daf32a5eb16?auto=format&fit=crop&w=800&q=80",
      description: "Witness the spiritual glow of the Golden Temple and sacred Sarovar, feel patriotic fervour at Wagah Border retreat, and taste authentic Punjabi delicacies.",
      highlights: ["Golden Temple Palki Sahib Ceremony", "Wagah Border Beating Retreat VIP Seats", "Jallianwala Bagh Historic Memorial", "Authentic Amritsari Food Tour"],
    },
    {
      id: "varanasi-ayodhya",
      title: "Spiritual Varanasi & Ayodhya Ram Mandir",
      region: "north",
      location: "Varanasi Ghats & Ayodhya",
      duration: "4 Days / 3 Nights",
      price: DOMESTIC_TOUR_PRICES["varanasi-ayodhya"],
      rating: 4.9,
      reviews: 460,
      image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80",
      description: "Timeless Ghats of Varanasi with evening Ganga Aarti boat ride, Kashi Vishwanath temple corridor, and sacred Ayodhya Shri Ram Janmabhoomi Darshan.",
      highlights: ["Dashashwamedh Ghat Evening Ganga Aarti", "Morning Sunrise Boat Ride on Ganges", "Kashi Vishwanath Corridor Darshan", "Ayodhya Ram Mandir Guided Visit"],
    },
  ];

  const [tours, setTours] = useState(domesticTours);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    async function loadData() {
      try {
        const res = await getPackages({ category: "domestic" });
        if (isMounted && res?.success && Array.isArray(res?.data?.packages) && res.data.packages.length > 0) {
          const mapped = res.data.packages.map((p) => {
            const staticMatch = domesticTours.find((st) => st.id === p.slug);
            return {
              id: p.slug || p._id,
              title: p.title,
              region: staticMatch?.region || "north",
              location: p.destinationName || "India",
              duration: p.duration,
              price: p.discountedPrice || p.price,
              rating: p.rating || 4.8,
              reviews: 350,
              image: p.coverImage || p.gallery?.[0] || domesticTours[0].image,
              description: p.overview || "Curated domestic holiday package by YTC.",
              highlights: Array.isArray(p.highlights) && p.highlights.length > 0 ? p.highlights : ["Hotel Stay", "Sightseeing Cab"],
            };
          });
          setTours(mapped);
        }
      } catch (err) {
        // Fallback to static domesticTours
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    loadData();
    return () => {
      isMounted = false;
    };
  }, []);

  const filteredTours = selectedRegion === "all"
    ? tours
    : tours.filter((t) => t.region === selectedRegion);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* 1. Header Hero */}
      <section className="relative pt-36 pb-20 bg-[#07192b] text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-25">
          <img
            src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=2400&q=80"
            alt="Scenic Kashmir Mountains"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-4">
          <SlideUp delay={100}>
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider">
              <span>🇮🇳</span>
              <span>Incredible India Holidays</span>
            </div>
          </SlideUp>
          <SlideUp delay={200}>
            <h1 className="font-heading font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight uppercase">
              DOMESTIC TOUR PACKAGES
            </h1>
          </SlideUp>
          <SlideUp delay={300}>
            <p className="text-white/80 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              From the snow-covered peaks of Kashmir and Himachal to the tranquil backwaters of Kerala and royal palaces of Rajasthan — discover India&apos;s wonders with verified hotels, transport &amp; guides.
            </p>
          </SlideUp>

          {/* Quick link to International Tours */}
          <SlideUp delay={400}>
            <div className="pt-2">
              <Link
                href="/tours/international"
                className="inline-flex items-center gap-2 text-xs sm:text-sm text-amber-300 hover:text-white underline underline-offset-4 font-semibold transition-colors"
              >
                <span>Looking for world holidays abroad? Explore International Tours</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </SlideUp>
        </div>
      </section>

      {/* 2. Region Filters & Tours List */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="font-heading font-black text-2xl sm:text-3xl text-slate-900 uppercase">
              Handpicked Domestic Holidays ({filteredTours.length})
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm mt-1">
              All packages include verified hotel stays, daily breakfast, private sightseeing transfers, and 24/7 helpline.
            </p>
          </div>

          {/* Region Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {[
              { id: "all", label: "All Regions" },
              { id: "north", label: "North India" },
              { id: "south", label: "South India" },
              { id: "west", label: "West & Desert" },
              { id: "east", label: "East & Sikkim" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedRegion(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedRegion === tab.id
                    ? "bg-slate-900 text-amber-400 shadow-md scale-105"
                    : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Domestic Tour Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredTours.map((tour, idx) => (
            <AnimateIn
              key={tour.id}
              type="slide-up"
              delay={(idx % 4) * 90}
              className="h-full"
            >
              <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 border border-slate-100 flex flex-col justify-between hover:-translate-y-1.5 h-full">
                <div>
                  <div className="relative h-52 w-full overflow-hidden bg-slate-100">
                    <img
                      src={tour.image}
                      alt={tour.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-md px-2 py-0.5 rounded-full flex items-center gap-1 text-white text-xs font-semibold">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      <span>{tour.rating}</span>
                    </div>
                  </div>

                  <div className="p-4 space-y-2">
                    <div className="flex items-center gap-1 text-slate-400 text-xs">
                      <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      <span className="line-clamp-1">{tour.location}</span>
                    </div>
                    <h3 className="font-heading font-bold text-base text-slate-900 group-hover:text-amber-600 transition-colors line-clamp-1">
                      {tour.title}
                    </h3>
                    <div className="flex items-center gap-1 text-slate-500 text-xs">
                      <Clock className="w-3 h-3" />
                      <span>{tour.duration}</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 pt-0">
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <Price
                      amount={tour.price}
                      label="Starting from"
                      inrClassName="font-heading font-black text-lg text-amber-500"
                    />

                    <button
                      onClick={() => setSelectedTour(tour)}
                      className="btn-gold text-xs px-3.5 py-1.5 rounded-full font-bold flex items-center gap-1 cursor-pointer hover:scale-105 transition-transform"
                    >
                      <span>View Plan</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>
      </section>

      {/* 3. Detail & Booking Modal */}
      {selectedTour && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200">
            <div className="relative h-56 w-full">
              <img
                src={selectedTour.image}
                alt={selectedTour.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <button
                onClick={() => setSelectedTour(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/90 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-4 left-6 right-6 text-white">
                <span className="text-amber-400 text-xs font-bold uppercase tracking-wider">
                  Domestic Tour • {selectedTour.duration}
                </span>
                <h3 className="font-heading font-black text-2xl sm:text-3xl">
                  {selectedTour.title}
                </h3>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <p className="text-slate-600 text-sm leading-relaxed">
                {selectedTour.description}
              </p>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Tour Inclusions:
                </h4>
                <div className="space-y-1.5">
                  {selectedTour.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <Price
                  amount={selectedTour.price}
                  label="Package cost"
                  inrClassName="font-heading font-black text-2xl text-amber-500"
                />

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setSelectedTour(null)}
                    className="px-4 py-2 text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
                  >
                    Close
                  </button>
                  <Link
                    href={`/contact?tour=${encodeURIComponent(selectedTour.title)}`}
                    onClick={() => setSelectedTour(null)}
                    className="btn-gold px-5 py-2.5 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-md"
                  >
                    <span>Book / Inquire</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

