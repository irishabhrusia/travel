"use client";

import React from "react";
import { Clock, MapPin, CheckCircle2, ArrowRight, Star, Sparkles } from "lucide-react";
import { formatINR } from "@/lib/prices";

export default function PublicPackageCard({
  pkg,
  onOpenDetails,
  isPreview = false,
}) {
  if (!pkg) return null;

  const {
    title = "Signature Holiday Tour",
    destinationName = "Scenic Destination",
    duration = "5 Days / 4 Nights",
    category = "domestic",
    price = 19999,
    discountedPrice,
    rating = 4.8,
    overview = "Enjoy a luxury getaway with handpicked boutique stays, private cab transfers, and complete guided sightseeing.",
    highlights = ["4-Star Hotel Stay", "Daily Breakfast & Dinner", "Private AC Cab", "All Sightseeing"],
    coverImage,
    gallery = [],
    isFeatured = false,
  } = pkg;

  const displayImage =
    coverImage ||
    gallery[0] ||
    "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80";

  const discountPercent =
    discountedPrice && price > discountedPrice
      ? Math.round(((price - discountedPrice) / price) * 100)
      : 0;

  const handleClick = (e) => {
    e?.preventDefault();
    if (onOpenDetails) onOpenDetails(pkg);
  };

  return (
    <div
      onClick={handleClick}
      className={`group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col justify-between hover:-translate-y-1.5 h-full cursor-pointer select-none ${
        isPreview ? "pointer-events-auto" : ""
      }`}
    >
      {/* Top Cover Image with Badges */}
      <div className="relative h-60 w-full overflow-hidden bg-slate-100">
        <img
          src={displayImage}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.target.src = "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 flex-wrap">
          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-black/60 text-white backdrop-blur-md">
            {category === "domestic" ? "🇮🇳 Domestic" : "🌍 International"}
          </span>
          {isFeatured && (
            <span className="px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider bg-amber-400 text-slate-950 flex items-center gap-1 shadow">
              <Sparkles className="w-2.5 h-2.5 fill-slate-950" />
              <span>FEATURED</span>
            </span>
          )}
        </div>

        {/* Rating & Discount Pill */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5">
          {discountPercent > 0 && (
            <span className="px-2 py-0.5 rounded-full bg-emerald-500 text-white font-extrabold text-[10px] shadow">
              {discountPercent}% OFF
            </span>
          )}
          <div className="bg-black/60 backdrop-blur-md px-2 py-1 rounded-full flex items-center gap-1 text-white text-[11px] font-bold">
            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
            <span>{rating || 4.8}</span>
          </div>
        </div>

        {/* Title and Destination over gradient */}
        <div className="absolute bottom-3 left-4 right-4 text-white">
          <div className="flex items-center gap-1 text-[11px] text-amber-300 font-semibold mb-0.5">
            <MapPin className="w-3 h-3 text-amber-400 shrink-0" />
            <span className="truncate">{destinationName}</span>
          </div>
          <h3 className="font-heading font-black text-lg sm:text-xl leading-tight drop-shadow-sm">
            {title}
          </h3>
        </div>
      </div>

      {/* Package Content */}
      <div className="p-5 flex flex-col justify-between flex-1 bg-white space-y-4">
        {/* Duration & Overview */}
        <div>
          <div className="flex items-center gap-1.5 text-slate-500 text-xs font-semibold mb-2">
            <Clock className="w-3.5 h-3.5 text-amber-500" />
            <span>{duration}</span>
          </div>
          <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
            {overview}
          </p>
        </div>

        {/* Highlights List */}
        {highlights && highlights.length > 0 && (
          <div className="space-y-1.5 pt-1">
            {highlights.slice(0, 3).map((hl, i) => (
              <div key={i} className="flex items-start gap-1.5 text-[11px] text-slate-700">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                <span className="line-clamp-1">{hl}</span>
              </div>
            ))}
          </div>
        )}

        {/* Price & Booking Button */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-400 block font-medium">Package Price</span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-heading font-black text-amber-500">
                {formatINR(discountedPrice || price)}
              </span>
              {discountedPrice && discountedPrice < price && (
                <span className="text-xs text-slate-400 line-through font-semibold">
                  {formatINR(price)}
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            className="btn-gold text-xs px-4 py-2 rounded-full font-bold flex items-center gap-1 shadow-sm hover:scale-105 transition-transform"
          >
            <span>Book Tour</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
}

