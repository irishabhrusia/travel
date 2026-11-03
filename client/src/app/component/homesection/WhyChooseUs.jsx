"use client";

import React from "react";
import { Globe, Tag, ShieldCheck, SlidersHorizontal } from "lucide-react";
import ScrollReveal from "../common/ScrollReveal";

export default function WhyChooseUs() {
  const features = [
    {
      icon: <Globe className="w-6 h-6 text-amber-500 group-hover:rotate-45 transition-transform duration-500" />,
      title: "Expert Guidance",
      desc: "Local experts, global knowledge.",
    },
    {
      icon: <Tag className="w-6 h-6 text-amber-500 group-hover:scale-110 transition-transform duration-300" />,
      title: "Best Deals",
      desc: "Unbeatable prices & exclusive offers.",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-amber-500 group-hover:scale-110 transition-transform duration-300" />,
      title: "Safe & Secure",
      desc: "Your safety is our top priority.",
    },
    {
      icon: <SlidersHorizontal className="w-6 h-6 text-amber-500 group-hover:rotate-90 transition-transform duration-500" />,
      title: "Customized Trips",
      desc: "Tailored to your preferences.",
    },
  ];

  return (
    <section id="why-us" className="py-20 bg-[#fbf8f3] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Visual: Travel Props & Handwritten Note */}
          <div className="lg:col-span-4 relative flex flex-col items-center">
            <ScrollReveal animation="slide-right" className="relative w-full flex flex-col items-center">
              {/* Handwritten Note Accent with subtle decoupled float */}
              <div className="absolute -top-15 -right-2 sm:right-6 z-20 -rotate-6">
                <div className="animate-float-slow">
                  <span className="font-script text-3xl sm:text-4xl text-slate-700 font-bold block drop-shadow-sm">
                    More than just a trip ♡
                  </span>
                </div>
              </div>

              {/* Travel flatlay photo */}
              <div className="relative w-full max-w-sm h-72 sm:h-80 rounded-3xl overflow-hidden shadow-xl border-4 border-white transform hover:scale-[1.02] transition-transform duration-300">
                <img
                  src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=700&q=80"
                  alt="Yellow suitcase, hat, sunglasses, and camera"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
              </div>
            </ScrollReveal>
          </div>

          {/* Center Content: Headings & 4 Feature Cards */}
          <div className="lg:col-span-5 space-y-6 text-center lg:text-left">
            <ScrollReveal animation="slide-up">
              <div>
                <span className="text-amber-500 font-heading font-extrabold text-xs sm:text-sm tracking-widest uppercase">
                  WHY CHOOSE US
                </span>
                <h2 className="font-heading font-black text-3xl sm:text-4xl text-slate-900 tracking-tight mt-1">
                  YOUR DREAMS, OUR PRIORITY
                </h2>
                <p className="text-slate-600 text-sm sm:text-base mt-2 leading-relaxed">
                  We make travel simple, safe and unforgettable. Here&apos;s why thousands of
                  travelers trust YTC (YouGo Travel Company).
                </p>
              </div>
            </ScrollReveal>

            {/* 2x2 Feature Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {features.map((item, idx) => (
                <ScrollReveal
                  key={idx}
                  animation="slide-up"
                  delay={100 + idx * 80}
                  className="h-full"
                >
                  <div
                    className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl border border-amber-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex items-center gap-3.5 text-left group h-full"
                  >
                    <div className="w-12 h-12 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center shrink-0 group-hover:bg-amber-100 transition-colors">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-sm text-slate-900 group-hover:text-amber-600 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-slate-500 text-xs mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Right Visual: Passport & Vintage Camera on Sand */}
          <div className="lg:col-span-3 hidden lg:flex justify-end relative">
            <ScrollReveal animation="slide-left" delay={200} className="w-full max-w-[260px]">
              <div className="relative w-full h-72 rounded-3xl overflow-hidden shadow-lg border-4 border-white transform rotate-3 hover:rotate-0 transition-transform duration-300">
                <img
                  src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=600&q=80"
                  alt="Passport and camera on beach sand"
                  className="w-full h-full object-cover"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
