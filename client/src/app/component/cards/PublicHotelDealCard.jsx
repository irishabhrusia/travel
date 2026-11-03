"use client";

import React, { useState } from "react";
import { Star, MapPin, Sparkles, Building, ArrowRight, Images, CheckCircle2, X } from "lucide-react";
import { formatPrice } from "@/lib/prices";

export default function PublicHotelDealCard({ deal, isPreview = false, onSelect }) {
  const [showGallery, setShowGallery] = useState(false);
  const [activePhoto, setActivePhoto] = useState(0);

  if (!deal) return null;

  const galleryImages = [
    ...(deal.image ? [deal.image] : []),
    ...(Array.isArray(deal.gallery) ? deal.gallery : []),
  ].filter(Boolean);

  return (
    <>
      <div className="bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full group">
        {/* Top Image & Badge */}
        <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
          <img
            src={deal.image || "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80"}
            alt={deal.name || "Hotel Deal"}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />

          {/* Rating Badge */}
          {deal.starRating && (
            <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-md text-amber-400 px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-md">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              <span className="text-white">{deal.starRating}-Star Luxury</span>
            </div>
          )}

          {/* Gallery badge */}
          {galleryImages.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setShowGallery(true);
              }}
              className="absolute bottom-3 right-3 bg-black/60 hover:bg-black/80 backdrop-blur-xs text-white text-[11px] font-bold px-2.5 py-1 rounded-lg flex items-center gap-1 transition-colors"
            >
              <Images className="w-3.5 h-3.5 text-amber-400" />
              <span>{galleryImages.length} Photos</span>
            </button>
          )}

          {/* Status indicator in preview mode */}
          {isPreview && (
            <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
              {deal.isActive ? "Live" : "Draft"}
            </div>
          )}
        </div>

        {/* Body Content */}
        <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            {deal.city && (
              <p className="text-xs font-bold text-amber-600 uppercase tracking-wider flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                <span>{deal.city}</span>
              </p>
            )}

            <h3 className="font-heading font-black text-lg text-slate-900 group-hover:text-amber-600 transition-colors line-clamp-1">
              {deal.name || "Luxury Stay Deal"}
            </h3>

            {deal.description && (
              <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                {deal.description}
              </p>
            )}

            {Array.isArray(deal.amenities) && deal.amenities.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {deal.amenities.slice(0, 3).map((amenity, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1 bg-slate-50 border border-slate-200/60 text-slate-600 text-[10px] font-semibold px-2 py-0.5 rounded-md"
                  >
                    <CheckCircle2 className="w-2.5 h-2.5 text-emerald-500" />
                    <span>{amenity}</span>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Price & Action */}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 block">
                Special Deal From
              </span>
              <div className="font-heading font-black text-lg text-slate-900 flex items-baseline gap-1">
                <span>{formatPrice(deal.startingPrice || deal.pricePerNight || 4999)}</span>
                <span className="text-xs font-normal text-slate-400">/ night</span>
              </div>
            </div>

            <div
              onClick={onSelect ? () => onSelect(deal) : undefined}
              className="btn-gold px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm cursor-pointer"
            >
              <span>Book Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
      </div>

      {/* Gallery Modal */}
      {showGallery && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowGallery(false)}
        >
          <div
            className="bg-slate-950 border border-slate-800 rounded-3xl p-6 max-w-2xl w-full text-white space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-heading font-black text-lg">{deal.name}</h3>
                <p className="text-xs text-slate-400">{deal.city}</p>
              </div>
              <button
                type="button"
                onClick={() => setShowGallery(false)}
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-300"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-black">
              <img
                src={galleryImages[activePhoto]}
                alt="Stay Gallery"
                className="w-full h-full object-cover"
              />
            </div>

            {galleryImages.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {galleryImages.map((src, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActivePhoto(i)}
                    className={`w-16 h-12 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                      activePhoto === i ? "border-amber-400 scale-105" : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img src={src} alt="thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
