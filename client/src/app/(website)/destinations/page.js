"use client";

import React, { useState, useMemo, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Search,
  MapPin,
  Flame,
  ArrowRight,
  Sparkles,
  Calendar,
  Star,
  CheckCircle2,
  X,
  Compass,
  Filter,
} from "lucide-react";
import { formatINR } from "@/lib/prices";
import { AnimateIn, SlideUp } from "@/app/component/animations";
import CityDetailModal from "@/app/component/common/CityDetailModal";
import {
  DESTINATIONS_DATA,
  getFamousDestinations,
  searchDestinations,
} from "@/lib/destinationsData";
import { getDestinations } from "@/lib/api";

function DestinationsContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("search") || searchParams.get("q") || "";
  const initialCategory = searchParams.get("category") || "all";

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory); // 'all' | 'famous' | 'india' | 'foreign'
  const [selectedCity, setSelectedCity] = useState(null);
  const [destinations, setDestinations] = useState(DESTINATIONS_DATA);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    async function loadData() {
      try {
        const res = await getDestinations();
        if (isMounted && res?.success && Array.isArray(res?.data?.destinations) && res.data.destinations.length > 0) {
          const mapped = res.data.destinations.map((d) => {
            const staticMatch = DESTINATIONS_DATA.find((sd) => sd.id === d.slug);
            return {
              id: d.slug || d._id,
              name: d.name,
              category: d.category || "india",
              location: d.stateOrCountry || "India",
              stateCountry: d.stateOrCountry || "India",
              tagline: d.tagline || d.overview || "Explore this breathtaking destination.",
              image: d.image || d.gallery?.[0] || (staticMatch ? staticMatch.image : ""),
              gallery: d.gallery || [],
              rating: d.rating || 4.8,
              bestTime: d.bestSeason || "Oct - Mar",
              startingPrice: d.startingPrice || 19999,
              isFamous: Boolean(d.isFamous),
              overview: d.overview,
              highlights: d.highlights || [],
              packages: staticMatch?.packages || [
                {
                  id: `${d.slug}-pkg-1`,
                  title: `${d.name} Signature Holiday`,
                  duration: "5 Days / 4 Nights",
                  price: d.startingPrice || 19999,
                  highlights: d.highlights || ["Hotel Stay", "Daily Breakfast", "Sightseeing Cab"],
                  inclusions: ["AC Hotel", "Breakfast & Dinner", "Sightseeing"],
                  itinerary: [
                    { day: 1, title: `Arrival in ${d.name}`, description: `Welcome and transfer to hotel.` },
                    { day: 2, title: `Explore ${d.name}`, description: `Full day sightseeing and local culture.` },
                    { day: 3, title: `Departure`, description: `Transfer to airport/station.` },
                  ],
                },
              ],
            };
          });
          setDestinations(mapped);
        }
      } catch (err) {
        // Fallback to DESTINATIONS_DATA
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    loadData();
    return () => {
      isMounted = false;
    };
  }, []);

  // Famous cities for top section
  const famousCities = useMemo(() => {
    return destinations.filter((d) => d.isFamous);
  }, [destinations]);

  // Filtered cities list
  const filteredCities = useMemo(() => {
    let list = destinations;

    if (selectedCategory === "famous") {
      list = list.filter((d) => d.isFamous);
    } else if (selectedCategory === "india") {
      list = list.filter((d) => d.category === "india");
    } else if (selectedCategory === "foreign") {
      list = list.filter((d) => d.category === "foreign");
    }

    if (!searchQuery.trim()) return list;

    const q = searchQuery.toLowerCase().trim();
    return list.filter((d) => {
      const matchName = d.name?.toLowerCase().includes(q);
      const matchLocation = d.location?.toLowerCase().includes(q);
      const matchCountry = d.stateCountry?.toLowerCase().includes(q);
      const matchTagline = d.tagline?.toLowerCase().includes(q);
      const matchPackages = Array.isArray(d.packages) && d.packages.some(
        (p) =>
          p.title?.toLowerCase().includes(q) ||
          (Array.isArray(p.highlights) && p.highlights.some((h) => h.toLowerCase().includes(q)))
      );
      return matchName || matchLocation || matchCountry || matchTagline || matchPackages;
    });
  }, [destinations, searchQuery, selectedCategory]);

  const handleClear = () => {
    setSearchQuery("");
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* 1. Hero Header Banner */}
      <section className="relative pt-36 pb-20 bg-[#07192b] text-white overflow-hidden">
        {/* Subtle Ambient Background */}
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=2400&q=80"
            alt="World Travel Destinations"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-4">
          <SlideUp delay={100}>
            <span className="text-amber-400 font-heading font-extrabold text-xs sm:text-sm tracking-widest uppercase inline-flex items-center gap-1.5 bg-amber-400/10 border border-amber-400/30 px-3 py-1 rounded-full">
              <Compass className="w-4 h-4" />
              <span>DISCOVER CITIES &amp; HOLIDAY PACKAGES</span>
            </span>
          </SlideUp>

          <SlideUp delay={200}>
            <h1 className="font-heading font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight uppercase">
              All Cities &amp; Destinations
            </h1>
          </SlideUp>

          <SlideUp delay={300}>
            <p className="text-white/80 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              Search all incredible Indian destinations and exotic foreign cities. Discover verified tour packages, starting prices in INR, and custom itineraries.
            </p>
          </SlideUp>

          {/* Search Box inside Hero */}
          <SlideUp delay={400}>
            <div className="max-w-2xl mx-auto pt-4">
              <div className="bg-white rounded-2xl p-2 shadow-2xl flex items-center gap-2 border border-white/20">
                <Search className="w-5 h-5 text-amber-500 ml-3 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search any city (e.g. Kashmir, Goa, Dubai, Bali, Paris, Manali)..."
                  className="w-full bg-transparent border-none text-slate-800 placeholder-slate-400 text-sm sm:text-base px-2 py-2 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    onClick={handleClear}
                    className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors mr-1 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Quick Filter Tabs */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
              {[
                { id: "all", label: `All Cities (${DESTINATIONS_DATA.length})` },
                { id: "famous", label: `🔥 Famous Cities (${famousCities.length})` },
                { id: "india", label: "🇮🇳 Indian Cities (14)" },
                { id: "foreign", label: "🌍 Foreign Cities (14)" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`text-xs px-4 py-2 rounded-full font-bold transition-all cursor-pointer ${
                    selectedCategory === tab.id
                      ? "bg-amber-400 text-slate-950 shadow-md scale-105"
                      : "bg-white/10 hover:bg-white/20 text-white border border-white/15"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </SlideUp>
        </div>
      </section>

      {/* 2. Top Famous Cities Highlight Carousel/Row (Only when no search or all/famous tab) */}
      {(!searchQuery || selectedCategory === "famous") && (
        <section className="py-12 bg-white border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <SlideUp className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <span className="text-amber-500 font-heading font-extrabold text-xs tracking-widest uppercase flex items-center gap-1.5">
                  <Flame className="w-4 h-4 fill-amber-500" />
                  <span>TOP PICKS &amp; TRENDING</span>
                </span>
                <h2 className="font-heading font-black text-2xl sm:text-3xl text-slate-900 tracking-tight">
                  Famous Cities You Must Visit
                </h2>
              </div>
              <p className="text-slate-500 text-xs sm:text-sm max-w-md">
                Our most sought-after Indian &amp; international getaways with handpicked luxury stays and complete sightseeing.
              </p>
            </SlideUp>

            {/* Horizontal Scrollable Famous Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {famousCities.slice(0, 8).map((city, idx) => (
                <AnimateIn
                  key={city.id}
                  type="slide-up"
                  delay={idx * 70}
                  className="h-full"
                >
                  <div
                    onClick={() => setSelectedCity(city)}
                    className="group bg-slate-50 hover:bg-white rounded-3xl overflow-hidden border border-slate-200/90 hover:border-amber-400 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer flex flex-col justify-between h-full"
                  >
                    <div className="relative h-48 w-full overflow-hidden">
                      <img
                        src={city.image}
                        alt={city.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      <div className="absolute top-3 left-3 flex items-center gap-1.5">
                        <span className="bg-amber-400 text-slate-950 font-black text-[10px] px-2.5 py-1 rounded-full shadow flex items-center gap-1">
                          <Flame className="w-3 h-3 fill-current" />
                          FAMOUS
                        </span>
                        <span className="bg-black/60 backdrop-blur-sm text-white font-bold text-[10px] px-2 py-1 rounded-full">
                          {city.category === "india" ? "🇮🇳 India" : "🌍 Foreign"}
                        </span>
                      </div>

                      <div className="absolute bottom-3 left-4 right-4 text-white">
                        <h3 className="font-heading font-black text-xl leading-tight drop-shadow">
                          {city.name}
                        </h3>
                        <p className="text-white/80 text-xs truncate">
                          {city.stateCountry}
                        </p>
                      </div>
                    </div>

                    <div className="p-4 flex flex-col justify-between flex-1">
                      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-3">
                        {city.tagline}
                      </p>

                      <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
                        <div>
                          <span className="text-[10px] text-slate-400 block font-medium">Starting from</span>
                          <span className="text-base font-heading font-black text-amber-500">
                            {formatINR(city.startingPrice)}
                          </span>
                        </div>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedCity(city);
                          }}
                          className="btn-gold text-xs px-3.5 py-1.5 rounded-full font-bold flex items-center gap-1 hover:scale-105 transition-transform"
                        >
                          <span>Packages ({city.packages.length})</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </AnimateIn>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3. Full Search & Catalog Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <h2 className="font-heading font-black text-2xl sm:text-3xl text-slate-900 tracking-tight">
              {searchQuery ? `Search Results for "${searchQuery}"` : "All Cities & Tour Packages"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Showing <strong>{filteredCities.length}</strong> destinations available with YTC
            </p>
          </div>

          {searchQuery && (
            <button
              onClick={handleClear}
              className="self-start sm:self-auto text-xs font-semibold text-amber-600 hover:text-amber-700 bg-amber-50 hover:bg-amber-100 px-3 py-1.5 rounded-full transition-colors flex items-center gap-1 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>Clear Search Filter</span>
            </button>
          )}
        </div>

        {/* Results Grid */}
        {filteredCities.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm max-w-md mx-auto space-y-4">
            <div className="w-14 h-14 rounded-full bg-amber-50 text-amber-500 mx-auto flex items-center justify-center">
              <Search className="w-7 h-7" />
            </div>
            <h3 className="font-heading font-bold text-lg text-slate-800">
              No cities match &quot;{searchQuery}&quot;
            </h3>
            <p className="text-xs text-slate-500">
              We couldn&apos;t find any destination matching that term. Try searching for other cities like Goa, Kashmir, Manali, Dubai, Bali, Paris or Switzerland.
            </p>
            <button
              onClick={handleClear}
              className="btn-gold text-xs px-5 py-2.5 rounded-full font-bold inline-block"
            >
              Show All Destinations
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCities.map((dest, idx) => (
              <AnimateIn
                key={dest.id}
                type="slide-up"
                delay={(idx % 6) * 50}
                className="h-full"
              >
                <div
                  onClick={() => setSelectedCity(dest)}
                  className="group bg-white rounded-3xl overflow-hidden border border-slate-200/90 hover:border-amber-400 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between hover:-translate-y-1.5 h-full"
                >
                  {/* Image */}
                  <div className="relative h-56 w-full overflow-hidden">
                    <img
                      src={dest.image}
                      alt={dest.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span
                        className={`text-[10px] font-bold uppercase px-2.5 py-1 rounded-full shadow ${
                          dest.category === "india"
                            ? "bg-amber-400 text-slate-950 font-black"
                            : "bg-cyan-500 text-white font-black"
                        }`}
                      >
                        {dest.category === "india" ? "🇮🇳 India" : "🌍 Foreign"}
                      </span>
                      {dest.isFamous && (
                        <span className="bg-red-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow flex items-center gap-1">
                          <Flame className="w-3 h-3 fill-current" />
                          FAMOUS
                        </span>
                      )}
                    </div>

                    <div className="absolute bottom-3 left-4 right-4 text-white">
                      <span className="text-[11px] text-amber-300 font-semibold block uppercase tracking-wider">
                        {dest.location}
                      </span>
                      <h3 className="font-heading font-black text-2xl drop-shadow">
                        {dest.name}
                      </h3>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5 flex flex-col justify-between flex-1 space-y-4">
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {dest.tagline}
                    </p>

                    <div className="space-y-1 text-xs text-slate-500 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-slate-400">Best Season:</span>
                        <span className="font-semibold text-slate-700">{dest.bestSeason}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-slate-400">Available Packages:</span>
                        <span className="font-bold text-amber-600">{dest.packages.length} Packages</span>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-slate-400 block font-medium">Starting from</span>
                        <span className="text-lg font-heading font-black text-amber-500">
                          {formatINR(dest.startingPrice)}
                        </span>
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedCity(dest);
                        }}
                        className="btn-gold text-xs px-4 py-2 rounded-full font-bold flex items-center gap-1.5 shadow-sm hover:scale-105 transition-transform"
                      >
                        <span>View Packages</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
        )}
      </section>

      {/* 4. Luxury City Packages Detail & Booking Modal (Marvella Travels Style) */}
      <CityDetailModal
        city={selectedCity}
        isOpen={Boolean(selectedCity)}
        onClose={() => setSelectedCity(null)}
      />
    </div>
  );
}

export default function DestinationsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen pt-36 pb-20 flex items-center justify-center bg-[#07192b] text-white">
          <div className="text-center space-y-2">
            <Compass className="w-8 h-8 text-amber-400 animate-spin mx-auto" />
            <p className="text-sm text-white/70">Loading Destinations &amp; Cities...</p>
          </div>
        </div>
      }
    >
      <DestinationsContent />
    </Suspense>
  );
}
