"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { MapPin, Clock, Star, ArrowRight, CheckCircle2, X, Plane, Globe, ShieldCheck, Passport } from "lucide-react";
import Price from "@/app/component/common/Price";
import { SlideUp, AnimateIn } from "@/app/component/animations";
import { INTERNATIONAL_TOUR_PRICES } from "@/lib/prices";
import { getPackages } from "@/lib/api";

export default function InternationalToursPage() {
  const [selectedTour, setSelectedTour] = useState(null);
  const [selectedContinent, setSelectedContinent] = useState("all");

  const internationalTours = [
    {
      id: "maldives-luxury",
      title: "Maldives Luxury Overwater Villa Escape",
      continent: "asia",
      location: "Maldives Atolls",
      duration: "5 Days / 4 Nights",
      price: INTERNATIONAL_TOUR_PRICES["maldives-luxury"],
      rating: 4.9,
      reviews: 580,
      image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80",
      description: "Step into paradise with private lagoon overwater villas, all-inclusive gourmet dining, coral reef snorkeling, and romantic sunset dolphin cruises.",
      highlights: ["Private Water Villa Stay", "Airport Speedboat Transfer Included", "All Meals & Alcoholic/Non-Alcoholic Beverages", "Complimentary Snorkeling Gear & Guide", "Visa on Arrival Assistance"],
    },
    {
      id: "dubai-abu-dhabi",
      title: "Dubai & Abu Dhabi Grand Extravaganza",
      continent: "middle-east",
      location: "Dubai & Abu Dhabi, UAE",
      duration: "6 Days / 5 Nights",
      price: INTERNATIONAL_TOUR_PRICES["dubai-abu-dhabi"],
      rating: 4.8,
      reviews: 640,
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80",
      description: "Ascend Burj Khalifa 124th floor, race through the desert sands on 4x4 dune safari with BBQ dinner, cruise Dubai Marina on a luxury yacht, and visit Sheikh Zayed Grand Mosque.",
      highlights: ["Burj Khalifa 124th Floor Ticket", "Desert Safari with Dune Bashing & BBQ", "Marina Luxury Yacht Cruise with Dinner", "Abu Dhabi City Tour & Grand Mosque", "UAE Tourist Visa Assistance Included"],
    },
    {
      id: "bali-indonesia",
      title: "Bali Tropical Island, Temples & Culture",
      continent: "asia",
      location: "Ubud, Kuta, Seminyak & Nusa Penida",
      duration: "6 Days / 5 Nights",
      price: INTERNATIONAL_TOUR_PRICES["bali-indonesia"],
      rating: 4.8,
      reviews: 490,
      image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80",
      description: "Lush green terraced rice fields in Ubud, Mount Batur sunrise trek, sacred Ulun Danu water temple, iconic Nusa Penida Kelingking beach, and vibrant Seminyak beach clubs.",
      highlights: ["Ubud Sacred Monkey Forest & Rice Terraces", "Nusa Penida Island Speedboat Day Tour", "Mount Batur Sunrise Jeep / Trek", "Balinese Traditional Massage Session", "All Private Airport & Hotel Shuttles"],
    },
    {
      id: "swiss-paris",
      title: "Swiss Alps & Paris Romantic Holidays",
      continent: "europe",
      location: "Zurich, Lucerne, Interlaken & Paris",
      duration: "7 Days / 6 Nights",
      price: INTERNATIONAL_TOUR_PRICES["swiss-paris"],
      rating: 4.9,
      reviews: 380,
      image: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80",
      description: "Europe dream journey: Mount Titlis cable car in Switzerland, Lake Lucerne cruise, high-speed TGV train to Paris, Seine River cruise, and Eiffel Tower summit views.",
      highlights: ["Mount Titlis Rotair Cable Car Ticket", "Lake Lucerne Scenic Cruise", "Paris Eiffel Tower 2nd Level Access", "Seine River Cruise with Audio Guide", "Schengen Visa Documentation Support"],
    },
    {
      id: "thailand-phuket-krabi",
      title: "Thailand Island Hopping (Phuket & Krabi)",
      continent: "asia",
      location: "Phuket, Phi Phi Islands & Krabi",
      duration: "5 Days / 4 Nights",
      price: INTERNATIONAL_TOUR_PRICES["thailand-phuket-krabi"],
      rating: 4.7,
      reviews: 710,
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
      description: "Golden limestone karsts rising from crystal waters. Speedboat through Maya Bay (The Beach), snorkel with exotic fish in Phi Phi, and enjoy 4-Island tour in Krabi.",
      highlights: ["Phi Phi Islands Speedboat Tour with Lunch", "Krabi 4-Islands Sunset Boat Tour", "Phuket Big Buddha & Old Town Tour", "4-Star Beachside Resort Accommodations", "Visa on Arrival Guidance"],
    },
    {
      id: "singapore-sentosa",
      title: "Singapore City & Sentosa Island Fun",
      continent: "asia",
      location: "Marina Bay & Sentosa Island",
      duration: "5 Days / 4 Nights",
      price: INTERNATIONAL_TOUR_PRICES["singapore-sentosa"],
      rating: 4.8,
      reviews: 430,
      image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=800&q=80",
      description: "The futuristic Garden City: Gardens by the Bay Cloud Forest & Supertree Grove, Universal Studios Singapore thrills, Sentosa Cable Car, and Marina Bay Sands SkyPark.",
      highlights: ["Universal Studios Singapore Day Pass", "Gardens by the Bay Flower Dome & Cloud Forest", "Sentosa Cable Car Round Trip", "Night Safari Adventure with Tram Ride", "Singapore E-Visa Assistance Included"],
    },
    {
      id: "turkey-cappadocia",
      title: "Turkey Magic (Istanbul & Cappadocia)",
      continent: "europe",
      location: "Istanbul & Cappadocia",
      duration: "7 Days / 6 Nights",
      price: INTERNATIONAL_TOUR_PRICES["turkey-cappadocia"],
      rating: 4.9,
      reviews: 320,
      image: "https://images.unsplash.com/photo-1527838832700-5059252407fa?auto=format&fit=crop&w=800&q=80",
      description: "Sunrise hot air balloon ride over Cappadocia fairy chimneys, cave hotel stays, historic Istanbul Grand Bazaar, Hagia Sophia, and Bosphorus private sunset cruise.",
      highlights: ["Hot Air Balloon Flight in Cappadocia", "Boutique Cave Hotel Accommodation", "Bosphorus Strait Dinner Cruise", "Blue Mosque & Hagia Sophia Guided Tour", "Domestic Turkey Flights Included"],
    },
    {
      id: "vietnam-halong-bay",
      title: "Vietnam Wonders & Halong Bay Luxury Cruise",
      continent: "asia",
      location: "Hanoi, Halong Bay & Da Nang",
      duration: "6 Days / 5 Nights",
      price: INTERNATIONAL_TOUR_PRICES["vietnam-halong-bay"],
      rating: 4.8,
      reviews: 390,
      image: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=800&q=80",
      description: "Overnight luxury 5-star cruise through the emerald waters of UNESCO Halong Bay, Golden Hands Bridge at Ba Na Hills in Da Nang, and lanterns of Hoi An Ancient Town.",
      highlights: ["Overnight 5-Star Halong Bay Cruise with All Meals", "Ba Na Hills Golden Bridge Cable Car", "Hoi An Ancient Lantern Town Tour", "Hanoi Old Quarter Food Tour", "Vietnam E-Visa Assistance"],
    },
  ];

  const [tours, setTours] = useState(internationalTours);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    async function loadData() {
      try {
        const res = await getPackages({ category: "international" });
        if (isMounted && res?.success && Array.isArray(res?.data?.packages) && res.data.packages.length > 0) {
          const mapped = res.data.packages.map((p) => {
            const staticMatch = internationalTours.find((st) => st.id === p.slug);
            return {
              id: p.slug || p._id,
              title: p.title,
              continent: staticMatch?.continent || "asia",
              location: p.destinationName || "International",
              duration: p.duration,
              price: p.discountedPrice || p.price,
              rating: p.rating || 4.9,
              reviews: 420,
              image: p.coverImage || p.gallery?.[0] || internationalTours[0].image,
              description: p.overview || "Curated international holiday package by YTC.",
              highlights: Array.isArray(p.highlights) && p.highlights.length > 0 ? p.highlights : ["Luxury Stay", "Transfers Included"],
            };
          });
          setTours(mapped);
        }
      } catch (err) {
        // Fallback to static internationalTours
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    loadData();
    return () => {
      isMounted = false;
    };
  }, []);

  const filteredTours = selectedContinent === "all"
    ? tours
    : tours.filter((t) => t.continent === selectedContinent);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* 1. Header Hero */}
      <section className="relative pt-36 pb-20 bg-[#07192b] text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-25">
          <img
            src="https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=2400&q=80"
            alt="International Travel"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-4">
          <SlideUp delay={100}>
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider">
              <span>✈️</span>
              <span>Worldwide Holiday Escapes</span>
            </div>
          </SlideUp>
          <SlideUp delay={200}>
            <h1 className="font-heading font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight uppercase">
              INTERNATIONAL TOUR PACKAGES
            </h1>
          </SlideUp>
          <SlideUp delay={300}>
            <p className="text-white/80 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              From the romantic Swiss Alps and crystal waters of the Maldives to the dazzling desert skyline of Dubai — world-class vacations with full visa, flight, and hotel assistance.
            </p>
          </SlideUp>

          {/* Quick link to Domestic Tours */}
          <SlideUp delay={400}>
            <div className="pt-2">
              <Link
                href="/tours/domestic"
                className="inline-flex items-center gap-2 text-xs sm:text-sm text-amber-300 hover:text-white underline underline-offset-4 font-semibold transition-colors"
              >
                <span>Looking for holidays in India? Explore Domestic Tours</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </SlideUp>
        </div>
      </section>

      {/* 2. Continent Filters & Tours List */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="font-heading font-black text-2xl sm:text-3xl text-slate-900 uppercase">
              Global Destinations ({filteredTours.length})
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm mt-1">
              Includes 4 & 5-Star accommodations, airport transfers, curated sightseeing, and complimentary visa assistance.
            </p>
          </div>

          {/* Continent Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {[
              { id: "all", label: "All World Tours" },
              { id: "asia", label: "Southeast Asia & Maldives" },
              { id: "middle-east", label: "Middle East / Dubai" },
              { id: "europe", label: "Europe & Turkey" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedContinent(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedContinent === tab.id
                    ? "bg-slate-900 text-amber-400 shadow-md scale-105"
                    : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 8 International Tour Cards */}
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
                  International Tour • {selectedTour.duration}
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
                  Package Inclusions:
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

