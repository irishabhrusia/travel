"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import { useSettings } from "@/context/SettingsContext";
import { getWhatsAppLink as getFallbackWhatsAppLink } from "@/lib/siteConfig";
import WhatsAppIcon from "./WhatsAppIcon";

export default function FloatingWhatsApp() {
  const pathname = usePathname();
  const [hovered, setHovered] = useState(false);
  const { getWhatsAppLink } = useSettings();
  const whatsappUrl = getWhatsAppLink() || getFallbackWhatsAppLink();

  // Do not show floating customer WhatsApp widget on admin pages
  if (pathname?.startsWith("/ytc-admin") || pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <div
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex items-center select-none"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Tooltip on hover */}
      <div
        className={`pointer-events-none absolute right-full mr-3.5 px-3 py-1.5 rounded-xl bg-slate-900/90 text-white text-xs font-semibold tracking-wide whitespace-nowrap shadow-lg backdrop-blur-sm border border-white/10 transition-all duration-200 hidden sm:block ${
          hovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-2"
        }`}
      >
        Chat with us on WhatsApp
        <div className="absolute top-1/2 -right-1 -translate-y-1/2 w-2 h-2 bg-slate-900/90 rotate-45 border-t border-r border-white/10" />
      </div>

      {/* Subtle pulse radar ring */}
      <span
        className="absolute inset-0 rounded-full bg-[#25D366] opacity-40 animate-ping pointer-events-none"
        style={{ animationDuration: "3s" }}
      />

      {/* 56px circular floating button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="relative w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20bd5a] active:bg-[#1caa51] text-white flex items-center justify-center shadow-lg shadow-emerald-900/25 hover:shadow-2xl hover:shadow-emerald-600/40 hover:scale-110 active:scale-95 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-[#25D366]/40 cursor-pointer"
      >
        <WhatsAppIcon className="w-7 h-7 fill-current drop-shadow-sm" />
      </a>
    </div>
  );
}
