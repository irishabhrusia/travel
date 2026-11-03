"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  X,
  MapPin,
  Flame,
  ArrowRight,
  Sparkles,
  Calendar,
  Star,
  CheckCircle2,
  SlidersHorizontal,
} from "lucide-react";
import Price from "./Price";
import CityDetailModal from "./CityDetailModal";
import { formatINR } from "@/lib/prices";
import {
  DESTINATIONS_DATA,
  getFamousDestinations,
  searchDestinations,
} from "@/lib/destinationsData";

export default function SearchModal({ isOpen, onClose }) {
  const router = useRouter();
  const inputRef = useRef(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all"); // 'all' | 'india' | 'foreign'
  const [selectedCityForPackages, setSelectedCityForPackages] = useState(null);

  // Famous cities for top quick-access pills
  const famousCities = getFamousDestinations();

  // Filtered destinations based on query & active tab
  const results = searchDestinations(searchQuery, activeTab);

  // Auto focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const handleModalClose = useCallback(() => {
    setSelectedCityForPackages(null);
    onClose();
  }, [onClose]);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        if (selectedCityForPackages) {
          setSelectedCityForPackages(null);
        } else {
          handleModalClose();
        }
      }
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, selectedCityForPackages, handleModalClose]);

  if (!isOpen) return null;

  const handleSelectFamous = (cityName) => {
    setSearchQuery(cityName);
    inputRef.current?.focus();
  };

  const handleClear = () => {
    setSearchQuery("");
    inputRef.current?.focus();
  };

  const handleViewAllOnDestinations = () => {
    handleModalClose();
    if (searchQuery.trim()) {
      router.push(`/destinations?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      router.push("/destinations");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-4 sm:pt-16 px-3 sm:px-4">
      {/* Dark Blur Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/75 backdrop-blur-md transition-opacity duration-300"
        onClick={handleModalClose}
      />

      {/* Main Search Container */}
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden z-10 flex flex-col max-h-[90vh] animate-in fade-in zoom-in-95 duration-200">
        {/* Top Header / Search Bar */}
        <div className="p-4 sm:p-5 border-b border-slate-100 bg-slate-50/70">
          <div className="flex items-center gap-3 bg-white px-4 py-3 rounded-2xl border border-slate-200/80 shadow-sm focus-within:border-amber-400 focus-within:ring-2 focus-within:ring-amber-400/20 transition-all">
            <Search className="w-5 h-5 text-amber-500 shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Indian & Foreign cities (e.g. Kashmir, Goa, Dubai, Bali, Paris, Manali)..."
              className="w-full bg-transparent border-none text-slate-800 placeholder-slate-400 focus:outline-none text-sm sm:text-base font-medium"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={handleClear}
                className="w-6 h-6 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-700 transition-colors cursor-pointer shrink-0"
                title="Clear input"
                aria-label="Clear input"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={handleModalClose}
              className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 flex items-center justify-center transition-colors cursor-pointer shrink-0"
              title="Close search"
              aria-label="Close search"
            >
              <X className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
            </button>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 mt-3 pt-1">
            <button
              onClick={() => setActiveTab("all")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeTab === "all"
                  ? "bg-slate-900 text-white shadow-sm"
                  : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
              }`}
            >
              All Cities ({DESTINATIONS_DATA.length})
            </button>
            <button
              onClick={() => setActiveTab("india")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeTab === "india"
                  ? "bg-amber-500 text-slate-950 shadow-sm"
                  : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
              }`}
            >
              🇮🇳 India Cities (14)
            </button>
            <button
              onClick={() => setActiveTab("foreign")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeTab === "foreign"
                  ? "bg-cyan-600 text-white shadow-sm"
                  : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
              }`}
            >
              🌍 Foreign Cities (14)
            </button>
          </div>

          {/* FAMOUS CITIES AT THE TOP */}
          <div className="mt-3.5 pt-3 border-t border-slate-200/60">
            <div className="flex items-center gap-1.5 mb-2">
              <Flame className="w-4 h-4 text-amber-500 fill-amber-500" />
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Top Famous Cities:
              </span>
            </div>
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {famousCities.map((city) => (
                <button
                  key={city.id}
                  onClick={() => handleSelectFamous(city.name)}
                  className={`text-xs px-3 py-1 rounded-full font-medium whitespace-nowrap transition-all cursor-pointer border ${
                    searchQuery.toLowerCase() === city.name.toLowerCase()
                      ? "bg-amber-500 border-amber-500 text-slate-950 font-bold shadow-sm"
                      : "bg-white border-slate-200 text-slate-700 hover:border-amber-400 hover:text-amber-600"
                  }`}
                >
                  {city.category === "india" ? "🇮🇳" : "🌍"} {city.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Scrollable Results Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          <div className="flex items-center justify-between pb-1">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              {searchQuery ? `Search Results for "${searchQuery}"` : "All Cities & Tour Packages"} (
              {results.length})
            </span>
            <button
              onClick={handleViewAllOnDestinations}
              className="text-xs font-bold text-amber-600 hover:text-amber-700 flex items-center gap-1 cursor-pointer"
            >
              <span>View Full Catalog</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {results.length === 0 ? (
            <div className="text-center py-12 px-4 space-y-3">
              <div className="w-12 h-12 rounded-full bg-amber-50 text-amber-500 mx-auto flex items-center justify-center">
                <Search className="w-6 h-6" />
              </div>
              <h4 className="font-heading font-bold text-base text-slate-800">
                No cities found matching &quot;{searchQuery}&quot;
              </h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Try searching for popular destinations like Kashmir, Goa, Manali, Dubai, Bali, Maldives or Paris.
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-2">
                {["Kashmir", "Goa", "Dubai", "Bali", "Paris", "Manali"].map((c) => (
                  <button
                    key={c}
                    onClick={() => handleSelectFamous(c)}
                    className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1 rounded-full font-medium"
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {results.map((dest) => (
                <div
                  key={dest.id}
                  className="group bg-white rounded-2xl border border-slate-200 hover:border-amber-400/80 p-3.5 hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <div className="flex gap-3.5">
                    {/* Thumbnail */}
                    <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden shrink-0 bg-slate-100">
                      <img
                        src={dest.image}
                        alt={dest.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      {dest.isFamous && (
                        <div className="absolute top-1.5 left-1.5 bg-amber-400 text-slate-950 text-[10px] font-black px-1.5 py-0.5 rounded shadow flex items-center gap-0.5">
                          <Flame className="w-2.5 h-2.5 fill-current" />
                          <span>FAMOUS</span>
                        </div>
                      )}
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span
                            className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                              dest.category === "india"
                                ? "bg-orange-100 text-orange-800"
                                : "bg-cyan-100 text-cyan-800"
                            }`}
                          >
                            {dest.category === "india" ? "🇮🇳 India" : "🌍 Foreign"}
                          </span>
                          <span className="text-[11px] text-slate-400 font-medium truncate">
                            {dest.stateCountry}
                          </span>
                        </div>

                        <h4 className="font-heading font-black text-base text-slate-900 group-hover:text-amber-600 transition-colors truncate mt-1">
                          {dest.name}
                        </h4>

                        <p className="text-slate-500 text-xs line-clamp-1 mt-0.5">
                          {dest.tagline}
                        </p>
                      </div>

                      {/* Package pill info */}
                      <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between">
                        <div>
                          <span className="text-[10px] text-slate-400 block font-medium">Starting from</span>
                          <span className="text-sm font-heading font-black text-amber-500">
                            {formatINR(dest.startingPrice)}
                          </span>
                        </div>

                        <button
                          onClick={() => setSelectedCityForPackages(dest)}
                          className="btn-gold text-[11px] px-3 py-1.5 rounded-full font-bold flex items-center gap-1 cursor-pointer hover:scale-105 transition-transform shrink-0"
                        >
                          <span>{dest.packages.length} Packages</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer info bar */}
        <div className="p-3.5 px-6 border-t border-slate-100 bg-slate-50 flex items-center justify-between text-xs text-slate-500">
          <span>
            Showing <strong>{results.length}</strong> destinations across India &amp; Worldwide
          </span>
          <button
            onClick={handleViewAllOnDestinations}
            className="font-bold text-slate-800 hover:text-amber-600 flex items-center gap-1 cursor-pointer"
          >
            <span>Explore All Cities</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Luxury City Packages Detail & Booking Modal (Marvella Travels Style) */}
      <CityDetailModal
        city={selectedCityForPackages}
        isOpen={Boolean(selectedCityForPackages)}
        onClose={() => setSelectedCityForPackages(null)}
      />
    </div>
  );
}
