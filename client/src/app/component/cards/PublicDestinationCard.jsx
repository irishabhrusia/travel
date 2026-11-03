"use client";

import React from "react";
import { MapPin, ArrowRight, Star, Flame } from "lucide-react";
import { formatINR } from "@/lib/prices";

export default function PublicDestinationCard({
  destination,
  onOpenModal,
  isPreview = false,
}) {
  if (!destination) return null;

  const {
    name = "Destination Name",
    stateOrCountry = "Location, India",
    category = "india",
    startingPrice = 14999,
    tagline = "Experience breathtaking views, luxury stays, and curated itineraries.",
    rating = 4.8,
    isFamous = false,
    image,
    gallery = [],
    packages = [],
  } = destination;

  const displayImage =
    image ||
    gallery[0] ||
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80";

  const packageCount = Array.isArray(packages) ? packages.length : 1;

  const handleClick = (e) => {
    e?.preventDefault();
    if (onOpenModal) onOpenModal(destination);
  };

  return (
    <div
      onClick={handleClick}
      className={`group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col justify-between hover:-translate-y-1.5 h-full cursor-pointer select-none ${
        isPreview ? "pointer-events-auto" : ""
      }`}
    >
      {/* Top Banner Image with Badges */}
      <div className="relative h-56 w-full overflow-hidden bg-slate-100">
        <img
          src={displayImage}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.target.src = "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 flex-wrap">
          {isFamous && (
            <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wide bg-amber-400 text-slate-950 flex items-center gap-1 shadow-md">
              <Flame className="w-3 h-3 fill-slate-950" />
              <span>FAMOUS</span>
            </span>
          )}
          <span className="px-2 py-1 rounded-full text-[10px] font-bold bg-black/50 text-white backdrop-blur-md">
            {category === "india" ? "🇮🇳 India" : "🌍 Foreign"}
          </span>
        </div>

        {/* Rating */}
        <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-md px-2 py-1 rounded-full flex items-center gap-1 text-white text-[11px] font-bold">
          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
          <span>{rating || 4.8}</span>
        </div>

        {/* Title over gradient */}
        <div className="absolute bottom-3 left-4 right-4 text-white">
          <h3 className="font-heading font-black text-xl leading-tight drop-shadow-sm">
            {name}
          </h3>
          <p className="text-white/80 text-xs truncate mt-0.5">
            {stateOrCountry}
          </p>
        </div>
      </div>

      {/* Card Content & Price CTA */}
      <div className="p-4 flex flex-col justify-between flex-1 bg-white">
        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-4">
          {tagline}
        </p>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-400 block font-medium">Starting from</span>
            <span className="text-base font-heading font-black text-amber-500">
              {formatINR(startingPrice)}
            </span>
          </div>

          <button
            type="button"
            className="btn-gold text-xs px-3.5 py-1.5 rounded-full font-bold flex items-center gap-1 shadow-sm hover:scale-105 transition-transform"
          >
            <span>Packages ({packageCount})</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
}

