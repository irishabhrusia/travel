"use client";

import React from "react";
import { Check, Star, Flame, ShieldCheck, Clock, CheckCircle2, XCircle } from "lucide-react";

export default function StatusBadge({ status, type = "status", label = null, className = "" }) {
  const normalized = String(status || "").toLowerCase();

  // Active / Inactive
  if (type === "active" || normalized === "active" || normalized === "true") {
    const isActive = status === true || normalized === "active" || normalized === "published";
    return (
      <span
        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold border transition-colors ${
          isActive
            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
            : "bg-slate-100 text-slate-500 border-slate-200"
        } ${className}`}
      >
        <span
          className={`w-1.5 h-1.5 rounded-full ${
            isActive ? "bg-emerald-500 animate-pulse" : "bg-slate-400"
          }`}
        />
        <span>{label || (isActive ? "Active" : "Draft / Inactive")}</span>
      </span>
    );
  }

  // Featured
  if (type === "featured" || normalized === "featured") {
    return (
      <span
        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-800 border border-amber-200 ${className}`}
      >
        <Star className="w-3 h-3 fill-amber-400 text-amber-500" />
        <span>{label || "Featured"}</span>
      </span>
    );
  }

  // Famous
  if (type === "famous" || normalized === "famous") {
    return (
      <span
        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-orange-50 text-orange-800 border border-orange-200 ${className}`}
      >
        <Flame className="w-3 h-3 fill-orange-400 text-orange-500" />
        <span>{label || "Famous"}</span>
      </span>
    );
  }

  // Verified
  if (type === "verified" || normalized === "verified") {
    return (
      <span
        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 text-blue-800 border border-blue-200 ${className}`}
      >
        <ShieldCheck className="w-3 h-3 text-blue-600" />
        <span>{label || "Verified"}</span>
      </span>
    );
  }

  // Inquiry statuses
  switch (normalized) {
    case "new":
      return (
        <span
          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-800 border border-amber-200 ${className}`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
          <span>{label || "New Lead"}</span>
        </span>
      );
    case "contacted":
      return (
        <span
          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-sky-50 text-sky-800 border border-sky-200 ${className}`}
        >
          <Clock className="w-3 h-3 text-sky-600" />
          <span>{label || "Contacted"}</span>
        </span>
      );
    case "booked":
      return (
        <span
          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 ${className}`}
        >
          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
          <span>{label || "Booked"}</span>
        </span>
      );
    case "cancelled":
      return (
        <span
          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-50 text-rose-800 border border-rose-200 ${className}`}
        >
          <XCircle className="w-3 h-3 text-rose-600" />
          <span>{label || "Cancelled"}</span>
        </span>
      );
    default:
      return (
        <span
          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 text-slate-700 border border-slate-200 capitalize ${className}`}
        >
          <span>{label || normalized}</span>
        </span>
      );
  }
}

