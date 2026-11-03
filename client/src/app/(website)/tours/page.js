import React from "react";
import Link from "next/link";
import { ArrowRight, Compass, MapPin, Globe, Sparkles, ShieldCheck } from "lucide-react";
import { SlideUp, SlideLeft, SlideRight } from "@/app/component/animations";

export const metadata = {
  title: "Tours (Domestic & International) | YTC Travel",
  description: "Explore our domestic tours across India and international holidays across the world with YouGo Travel Company (YTC).",
};

export default function ToursHubPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* 1. Header Banner */}
      <section className="relative pt-36 pb-20 bg-[#07192b] text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2400&q=80"
            alt="Scenic Travel"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-4">
          <SlideUp delay={100}>
            <span className="text-amber-400 font-heading font-extrabold text-xs sm:text-sm tracking-widest uppercase inline-block">
              CHOOSE YOUR ADVENTURE
            </span>
          </SlideUp>
          <SlideUp delay={200}>
            <h1 className="font-heading font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight uppercase">
              TOURS (DOMESTIC &amp; INTERNATIONAL)
            </h1>
          </SlideUp>
          <SlideUp delay={300}>
            <p className="text-white/80 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              Select between our handcrafted holiday packages across incredible Indian destinations or curated luxury escapes around the globe.
            </p>
          </SlideUp>
        </div>
      </section>

      {/* 2. Two Distinct Categories: Domestic vs International */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1: Domestic Tours */}
          <SlideLeft delay={150} className="h-full">
            <div className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border border-slate-100 flex flex-col justify-between hover:-translate-y-1.5 h-full">
              <div className="relative h-72 w-full overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1000&q=80"
                  alt="Domestic Tours India"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="bg-amber-400 text-slate-950 font-heading font-black text-xs uppercase px-3 py-1 rounded-full shadow">
                    🇮🇳 INCREDIBLE INDIA
                  </span>
                </div>
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <h2 className="font-heading font-black text-3xl mb-1">
                    Domestic Tours
                  </h2>
                  <p className="text-white/80 text-xs sm:text-sm line-clamp-2">
                    Kashmir, Kerala Backwaters, Rajasthan Forts, Himachal Snow Peaks, Goa Beaches, Ladakh &amp; Andaman.
                  </p>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="space-y-2 text-xs sm:text-sm text-slate-600">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                    <span>Verified 3-Star &amp; 4-Star hotels with daily breakfast</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                    <span>Dedicated private AC cabs with polite local chauffeurs</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                    <span>24/7 on-ground assistance and transparent pricing</span>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    href="/tours/domestic"
                    className="btn-gold w-full py-3.5 rounded-full font-bold text-sm flex items-center justify-center gap-2 shadow-md hover:scale-[1.01] transition-transform"
                  >
                    <span>Explore Domestic Packages</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </SlideLeft>

          {/* Card 2: International Tours */}
          <SlideRight delay={250} className="h-full">
            <div className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border border-slate-100 flex flex-col justify-between hover:-translate-y-1.5 h-full">
              <div className="relative h-72 w-full overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1000&q=80"
                  alt="International World Tours"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="bg-amber-400 text-slate-950 font-heading font-black text-xs uppercase px-3 py-1 rounded-full shadow">
                    ✈️ WORLDWIDE VACATIONS
                  </span>
                </div>
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <h2 className="font-heading font-black text-3xl mb-1">
                    International Tours
                  </h2>
                  <p className="text-white/80 text-xs sm:text-sm line-clamp-2">
                    Maldives Overwater Villas, Dubai Desert Safaris, Bali Islands, Swiss Alps, Thailand, Singapore &amp; Paris.
                  </p>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="space-y-2 text-xs sm:text-sm text-slate-600">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                    <span>Complimentary tourist visa documentation assistance</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                    <span>Luxury 4-Star &amp; 5-Star resorts with transfers included</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                    <span>Curated sightseeing excursions with tickets pre-booked</span>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    href="/tours/international"
                    className="btn-gold w-full py-3.5 rounded-full font-bold text-sm flex items-center justify-center gap-2 shadow-md hover:scale-[1.01] transition-transform"
                  >
                    <span>Explore International Packages</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </SlideRight>
        </div>
      </section>
    </div>
  );
}
