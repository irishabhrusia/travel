"use client";

import React from "react";
import Link from "next/link";
import { Compass, Home, MapPin, PhoneCall } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-16 bg-slate-50">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="w-24 h-24 mx-auto rounded-3xl bg-amber-500/10 border border-amber-300/40 flex items-center justify-center text-amber-600 shadow-sm">
          <Compass className="w-12 h-12 animate-pulse" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-black uppercase tracking-widest text-amber-600">
            Error 404
          </span>
          <h1 className="text-3xl md:text-4xl font-heading font-black text-slate-900 tracking-tight">
            Lost Your Way?
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            The page or destination you are searching for might have been moved,
            renamed, or is temporarily unavailable. Let&apos;s get you back on track!
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs tracking-tight shadow-md shadow-amber-500/20 transition-all"
          >
            <Home className="w-4 h-4" />
            Back to Home
          </Link>
          <Link
            href="/tours"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 font-bold text-xs tracking-tight transition-all"
          >
            <MapPin className="w-4 h-4 text-amber-500" />
            Explore Tour Packages
          </Link>
        </div>

        <div className="pt-6 border-t border-slate-200/80">
          <p className="text-xs text-slate-500">
            Need urgent assistance?{" "}
            <Link
              href="/contact"
              className="text-amber-600 font-bold hover:underline inline-flex items-center gap-1"
            >
              <PhoneCall className="w-3 h-3" />
              Contact Our Travel Desk
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

