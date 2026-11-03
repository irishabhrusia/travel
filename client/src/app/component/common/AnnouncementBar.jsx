"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Megaphone, X, ArrowRight } from "lucide-react";
import { useSettings } from "@/context/SettingsContext";

export default function AnnouncementBar() {
  const { settings } = useSettings();
  const [dismissed, setDismissed] = useState(true); // default true to prevent SSR flash

  const announcement = settings?.announcement;
  const isLive = Boolean(announcement?.isActive && announcement?.text?.trim());

  useEffect(() => {
    try {
      const isDismissed = sessionStorage.getItem("ytc_announcement_dismissed") === "true";
      setDismissed(isDismissed);
    } catch (e) {
      setDismissed(false);
    }
  }, []);

  const handleDismiss = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem("ytc_announcement_dismissed", "true");
    } catch (e) {
      // ignore
    }
  };

  if (!isLive || dismissed) return null;

  return (
    <div className="relative z-50 bg-gradient-to-r from-amber-500 via-amber-600 to-amber-500 text-slate-950 text-xs font-semibold py-2 px-4 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        {announcement.link ? (
          <Link
            href={announcement.link}
            className="flex items-center gap-2 flex-1 justify-center truncate hover:opacity-90 transition-opacity cursor-pointer group"
          >
            <span className="p-1 bg-black/10 rounded-full shrink-0 group-hover:scale-110 transition-transform">
              <Megaphone className="w-3.5 h-3.5 text-slate-950 animate-bounce" />
            </span>
            <span className="truncate tracking-wide font-medium">
              {announcement.text}
            </span>
            <span className="inline-flex items-center gap-1 font-bold underline underline-offset-2 hover:text-white transition-colors shrink-0 ml-1">
              <span className="hidden sm:inline">Explore Offer</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </Link>
        ) : (
          <div className="flex items-center gap-2 flex-1 justify-center truncate">
            <span className="p-1 bg-black/10 rounded-full shrink-0">
              <Megaphone className="w-3.5 h-3.5 text-slate-950 animate-bounce" />
            </span>
            <span className="truncate tracking-wide font-medium">
              {announcement.text}
            </span>
          </div>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleDismiss();
          }}
          suppressHydrationWarning
          className="shrink-0 p-1 hover:bg-black/10 rounded-full transition-colors text-slate-950 hover:text-white cursor-pointer"
          aria-label="Dismiss announcement"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

