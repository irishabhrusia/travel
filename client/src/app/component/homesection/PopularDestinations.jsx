"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { MapPin, ArrowRight, X, Calendar, Star, Compass } from "lucide-react";
import ScrollReveal from "../common/ScrollReveal";
import Price from "../common/Price";
import { DESTINATION_PRICES } from "@/lib/prices";
import { getDestinations } from "@/lib/api";

const STATIC_DESTINATIONS = [
  {
    id: "maldives",
    title: "Maldives",
    subtitle: "Tropical Paradise",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    reviews: 1240,
    price: DESTINATION_PRICES["maldives"],
    bestTime: "Nov - Apr",
    description: "Crystal-clear turquoise waters, private overwater bungalows, and vibrant coral reefs teeming with marine life.",
    highlights: ["Luxury Water Villas", "Private Island Dinners", "Scuba with Manta Rays", "Sunset Dolphin Cruises"],
  },
  {
    id: "bali",
    title: "Bali",
    subtitle: "Culture & Nature",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    reviews: 980,
    price: DESTINATION_PRICES["bali"],
    bestTime: "Apr - Oct",
    description: "Serene sacred temples, lush green terraced rice paddies, spiritual retreats, and world-class surfing beaches.",
    highlights: ["Ubud Sacred Monkey Forest", "Ulun Danu Water Temple", "Mount Batur Sunrise Trek", "Seminyak Beach Sunsets"],
  },
  {
    id: "santorini",
    title: "Santorini",
    subtitle: "Island Romance",
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    reviews: 1420,
    price: DESTINATION_PRICES["santorini"],
    bestTime: "May - Oct",
    description: "Iconic whitewashed cubic houses, cobalt blue domes perched on volcanic cliffs, and legendary caldera sunsets.",
    highlights: ["Oia Sunset Viewpoints", "Red & Black Sand Beaches", "Catamaran Caldera Cruise", "Volcanic Wineries Tasting"],
  },
  {
    id: "new-york",
    title: "New York",
    subtitle: "City Escapes",
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    reviews: 1850,
    price: DESTINATION_PRICES["new-york"],
    bestTime: "Sep - Nov",
    description: "The city that never sleeps. Iconic skyline, Broadway theater, world-class culinary experiences, and Central Park.",
    highlights: ["Empire State Building Deck", "Broadway Musicals", "Central Park Bike Tour", "Fifth Avenue Shopping"],
  },
];

export default function PopularDestinations() {
  const [selectedDest, setSelectedDest] = useState(null);
  const [destinations, setDestinations] = useState(STATIC_DESTINATIONS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    async function loadData() {
      try {
        const res = await getDestinations({ limit: 4, famous: 'true' });
        if (isMounted && res?.success && Array.isArray(res?.data?.destinations) && res.data.destinations.length > 0) {
          const mapped = res.data.destinations.slice(0, 4).map((d) => ({
            id: d.slug || d._id,
            title: d.name,
            subtitle: d.tagline || d.stateOrCountry || "Top Destination",
            image: d.image || d.coverImage || d.gallery?.[0] || STATIC_DESTINATIONS[0].image,
            rating: d.rating || 4.9,
            reviews: 1200,
            price: d.startingPrice || 19999,
            bestTime: d.bestSeason || "Oct - Mar",
            description: d.overview || d.tagline || "Explore this breathtaking travel destination with YTC.",
            highlights: Array.isArray(d.highlights) && d.highlights.length > 0 ? d.highlights : ["Sightseeing Tour", "Hotel Stay", "Private Cab"],
          }));
          setDestinations(mapped);
        }
      } catch (err) {
        // Graceful fallback to static destinations
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    loadData();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section id="destinations" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal animation="slide-up">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-2 max-w-2xl">
              <span className="text-amber-500 font-heading font-extrabold text-xs sm:text-sm tracking-widest uppercase">
                POPULAR DESTINATIONS
              </span>
              <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-slate-900 tracking-tight">
                TOP PLACES TO EXPLORE
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                From tropical beaches to majestic mountains, discover the most loved
                destinations around the world.
              </p>
            </div>

            <div>
              <Link
                href="/destinations"
                className="btn-gold inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-bold shadow-md hover:scale-105 transition-transform"
              >
                <span>View All Destinations</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </ScrollReveal>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((dest, idx) => (
            <ScrollReveal
              key={dest.id}
              animation="slide-up"
              delay={idx * 120}
              className="h-full"
            >
              <div
                onClick={() => setSelectedDest(dest)}
                className="group cursor-pointer bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col hover:-translate-y-1.5 h-full"
              >
                {/* Image Container with Zoom effect */}
                <div className="relative h-56 w-full overflow-hidden bg-slate-100">
                  <img
                    src={dest.image}
                    alt={dest.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute top-3 right-3 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full flex items-center gap-1 text-white text-xs font-semibold">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    <span>{dest.rating}</span>
                  </div>
                </div>

                {/* Card Footer Info */}
                <div className="p-4 flex items-center justify-between bg-white flex-1">
                  <div>
                    <div className="flex items-center gap-1.5 text-slate-900 font-heading font-bold text-lg group-hover:text-amber-600 transition-colors">
                      <MapPin className="w-4 h-4 text-amber-500 shrink-0" />
                      <span>{dest.title}</span>
                    </div>
                    <p className="text-slate-500 text-xs mt-0.5">{dest.subtitle}</p>
                  </div>

                  {/* Yellow circle arrow button */}
                  <div className="w-9 h-9 rounded-full bg-amber-400 group-hover:bg-amber-500 text-slate-900 flex items-center justify-center transition-all group-hover:scale-110 shadow-sm shrink-0">
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Destination Quick Details Modal */}
      {selectedDest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-100">
            {/* Modal Image Header */}
            <div className="relative h-64 w-full">
              <img
                src={selectedDest.image}
                alt={selectedDest.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <button
                onClick={() => setSelectedDest(null)}
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/40 hover:bg-black/70 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-4 left-6 text-white">
                <span className="text-amber-400 text-xs font-bold uppercase tracking-wider">
                  {selectedDest.subtitle}
                </span>
                <h3 className="font-heading font-black text-3xl">{selectedDest.title}</h3>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-4">
              <p className="text-slate-600 text-sm leading-relaxed">
                {selectedDest.description}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex flex-col justify-center">
                  <Price
                    amount={selectedDest.price}
                    label="Starting from"
                    inrClassName="text-lg font-heading font-black text-amber-500"
                  />
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <span className="text-[11px] text-slate-400 block font-medium">Rating</span>
                  <span className="text-lg font-heading font-black text-slate-800 flex items-center gap-1">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    {selectedDest.rating}
                  </span>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 col-span-2 sm:col-span-1">
                  <span className="text-[11px] text-slate-400 block font-medium">Best Season</span>
                  <span className="text-sm font-heading font-bold text-slate-800">
                    {selectedDest.bestTime}
                  </span>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Trip Highlights:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedDest.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-700">
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-100">
                <button
                  onClick={() => setSelectedDest(null)}
                  className="px-5 py-2.5 rounded-full text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  Close
                </button>
                <a
                  href="#plan-trip"
                  onClick={() => setSelectedDest(null)}
                  className="btn-gold px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider"
                >
                  Book This Trip
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
