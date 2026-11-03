"use client";

import React, { useState } from "react";
import {
  Users,
  Briefcase,
  Fuel,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Moon,
  Info,
  Images,
  X,
} from "lucide-react";
import { formatINR } from "@/lib/prices";

export default function PublicCabCard({ cab, isPreview = false, onSelect = null }) {
  const [activeGalleryModal, setActiveGalleryModal] = useState(false);

  if (!cab) return null;

  const allImages = [cab.image, ...(cab.gallery || [])].filter(Boolean);

  return (
    <>
      <div className="bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group h-full">
        <div>
          {/* Cab Vehicle Image */}
          <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
            <img
              src={
                cab.image ||
                "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=600&q=80"
              }
              alt={cab.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <span className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-md text-amber-300 font-heading font-extrabold text-[10px] px-2.5 py-1 rounded-full uppercase tracking-wider">
              {cab.type || "Vehicle"}
            </span>

            {cab.isAvailable === false && (
              <span className="absolute top-3 right-3 bg-rose-600 text-white font-bold text-[10px] px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-sm">
                Currently Unavailable
              </span>
            )}

            {/* Gallery Button if multiple photos */}
            {allImages.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveGalleryModal(true);
                }}
                className="absolute bottom-3 right-3 bg-black/60 hover:bg-black/80 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm transition-colors cursor-pointer"
              >
                <Images className="w-3 h-3 text-amber-400" />
                <span>{allImages.length} Photos</span>
              </button>
            )}
          </div>

          {/* Details & Specs */}
          <div className="p-5 space-y-3">
            <h3 className="font-heading font-black text-lg text-slate-900 leading-tight">
              {cab.name}
            </h3>

            <div className="grid grid-cols-2 gap-2 text-xs text-slate-600">
              <div className="flex items-center gap-1.5 font-medium">
                <Users className="w-4 h-4 text-amber-500 shrink-0" />
                <span>{cab.seats || "4 Passengers"}</span>
              </div>
              <div className="flex items-center gap-1.5 font-medium">
                <Briefcase className="w-4 h-4 text-amber-500 shrink-0" />
                <span>{cab.luggageCapacity || "2 Bags"}</span>
              </div>
            </div>

            {/* Features / Amenities */}
            {cab.features?.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {cab.features.map((feat, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-semibold flex items-center gap-1"
                  >
                    <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                    <span>{feat}</span>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Pricing Rates & CTA */}
        <div className="p-5 pt-0 space-y-3">
          <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100 space-y-2">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 block font-medium">
                  Outstation Rate
                </span>
                <span className="font-heading font-bold text-sm text-slate-900">
                  ₹{cab.ratePerKm || 12} / km
                </span>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-slate-400 block font-medium">
                  Driver Allowance
                </span>
                <span className="font-heading font-bold text-xs text-amber-600">
                  ₹{cab.driverCharge || 400} / day
                </span>
              </div>
            </div>

            {/* Optional Extra Charges (Only rendered if present) */}
            {(cab.nightHaltCharge > 0 || cab.extraKmRate > 0) && (
              <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-[11px] text-slate-500 font-medium">
                {cab.nightHaltCharge > 0 && (
                  <span className="flex items-center gap-1">
                    <Moon className="w-3 h-3 text-slate-400" />
                    <span>Halt: ₹{cab.nightHaltCharge}/night</span>
                  </span>
                )}
                {cab.extraKmRate > 0 && (
                  <span>Extra KM: ₹{cab.extraKmRate}/km</span>
                )}
              </div>
            )}

            {cab.tollParkingNote && (
              <p className="text-[10px] text-slate-400 leading-tight pt-1">
                ℹ️ {cab.tollParkingNote}
              </p>
            )}
          </div>

          <button
            type="button"
            disabled={isPreview || cab.isAvailable === false}
            onClick={() => !isPreview && cab.isAvailable !== false && onSelect?.(cab)}
            className={`btn-gold w-full py-2.5 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition-transform ${
              isPreview
                ? "opacity-90 cursor-default"
                : cab.isAvailable === false
                ? "opacity-40 cursor-not-allowed bg-slate-300 text-slate-600"
                : "cursor-pointer hover:scale-102"
            }`}
          >
            <span>
              {isPreview
                ? "Vehicle Preview"
                : cab.isAvailable === false
                ? "Unavailable"
                : "Book This Vehicle"}
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Gallery Modal */}
      {activeGalleryModal && (
        <div
          onClick={() => setActiveGalleryModal(false)}
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-2xl w-full p-6 space-y-4 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h4 className="font-heading font-black text-slate-900 text-base">
                  {cab.name} Photos
                </h4>
                <p className="text-xs text-slate-500">{cab.type} Vehicle Gallery</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveGalleryModal(false)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-800 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[60vh] overflow-y-auto p-1">
              {allImages.map((imgUrl, idx) => (
                <div
                  key={idx}
                  className="aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200"
                >
                  <img
                    src={imgUrl}
                    alt={`${cab.name} view ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
