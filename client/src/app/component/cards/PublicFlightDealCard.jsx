"use client";

import React from "react";
import { Plane, ArrowRight, Clock } from "lucide-react";
import { formatPrice } from "@/lib/prices";

export default function PublicFlightDealCard({ deal, isPreview = false, onSelect }) {
  if (!deal) return null;

  const from = deal.fromCity || "Origin";
  const to = deal.toCity || "Destination";
  const airline = deal.airline || "IndiGo";
  const tripType = deal.tripType === "round-trip" ? "Round Trip" : "One Way";
  const formattedDate = deal.validTill
    ? new Date(deal.validTill).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : null;

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full group">
      {/* Header Banner / Route Graphic */}
      <div className="relative bg-gradient-to-br from-slate-900 via-[#07192b] to-slate-900 text-white p-5 overflow-hidden">
        {deal.image && (
          <img
            src={deal.image}
            alt={`${from} to ${to}`}
            className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:scale-105 transition-transform duration-500"
          />
        )}
        <div className="relative z-10 space-y-3">
          <div className="flex items-center justify-between">
            <span className="bg-amber-500/20 text-amber-400 border border-amber-500/30 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full">
              {airline}
            </span>
            <span className="text-[10px] font-bold text-slate-300 bg-white/10 backdrop-blur-xs px-2 py-0.5 rounded-md">
              {tripType}
            </span>
            {isPreview && (
              <span className="bg-slate-800 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ml-1">
                {deal.isActive ? "Live" : "Draft"}
              </span>
            )}
          </div>

          {/* Route Display */}
          <div className="pt-2 flex items-center justify-between gap-3">
            <div className="flex-1 min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Departure</p>
              <h4 className="font-heading font-black text-base sm:text-lg text-white truncate">{from}</h4>
            </div>
            <div className="flex flex-col items-center px-2 shrink-0">
              <Plane className="w-5 h-5 text-amber-400 transform group-hover:translate-x-1 transition-transform" />
              <div className="w-10 sm:w-14 border-t border-dashed border-slate-500 my-1"></div>
            </div>
            <div className="flex-1 text-right min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Arrival</p>
              <h4 className="font-heading font-black text-base sm:text-lg text-white truncate">{to}</h4>
            </div>
          </div>
        </div>
      </div>

      {/* Body Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          {deal.name && (
            <h3 className="font-heading font-bold text-sm text-slate-900 group-hover:text-amber-600 transition-colors line-clamp-1">
              {deal.name}
            </h3>
          )}

          {deal.description ? (
            <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
              {deal.description}
            </p>
          ) : (
            <p className="text-xs text-slate-400 italic">
              Special negotiated airfare with instant seat confirmation &amp; rescheduling support.
            </p>
          )}

          {formattedDate && (
            <div className="flex items-center gap-1.5 text-[11px] text-amber-700 font-medium pt-1">
              <Clock className="w-3.5 h-3.5 text-amber-600" />
              <span>Valid till {formattedDate}</span>
            </div>
          )}
        </div>

        {/* Price & Action */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 block">
              Starting From
            </span>
            <div className="font-heading font-black text-lg text-slate-900 flex items-baseline gap-1">
              <span>{formatPrice(deal.startingPrice || 2499)}</span>
              <span className="text-xs font-normal text-slate-400">/ pax</span>
            </div>
          </div>

          <div
            onClick={onSelect ? () => onSelect(deal) : undefined}
            className="btn-gold px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm cursor-pointer"
          >
            <span>Book Flight</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>
    </div>
  );
}

