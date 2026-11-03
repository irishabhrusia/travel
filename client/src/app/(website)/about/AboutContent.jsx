"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Award,
  Heart,
  Users,
  MapPin,
  Globe,
  Compass,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { SlideUp, SlideLeft, SlideRight, StaggerContainer } from "@/app/component/animations";
import WhatsAppIcon from "@/app/component/common/WhatsAppIcon";
import { getPublicAbout } from "@/lib/api";
import { getWhatsAppLink as staticWhatsAppLink } from "@/lib/siteConfig";
import { useSettings } from "@/context/SettingsContext";

const ICON_MAP = {
  Globe,
  ShieldCheck,
  Award,
  Heart,
  Compass,
  Users,
  MapPin,
};

const DEFAULT_ABOUT = {
  headerTagline: "WHO WE ARE",
  headerTitle: "ABOUT YTC TRAVEL",
  headerDescription:
    "We are passionate explorers, destination experts, and storytellers dedicated to creating life-enriching travel experiences across India and around the globe.",
  bannerImage:
    "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=2400&q=80",
  stats: [
    { label: "Happy Travelers", value: "25,000+" },
    { label: "Destinations Covered", value: "150+" },
    { label: "Years of Experience", value: "12+" },
    { label: "Customer Rating", value: "4.9 / 5" },
  ],
  storyBadge: "OUR MISSION & VISION",
  storyHeading: "MAKING EXTRAORDINARY TRAVEL SIMPLE, RELIABLE & ACCESSIBLE",
  storyParagraph1:
    "Founded with a love for discovery, YTC (YouGo Travel Company) has grown into a full-service travel partner offering domestic & international tours, hotel & flight bookings, and reliable cab services with the promise: We Create Memories & Build Careers.",
  storyParagraph2:
    "Whether you're planning a relaxing family vacation in Kerala, a romantic getaway to the Maldives, an adventurous trek in the Himalayas, or a corporate tour in Dubai, we handle every detail with precision and care.",
  storyImages: [
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80",
  ],
  valuesBadge: "WHY TRAVEL WITH US",
  valuesHeading: "COMMITTED TO EXCELLENCE",
  valuesDescription:
    "We go the extra mile so you can enjoy worry-free vacations anywhere in the world.",
  values: [
    {
      icon: "Globe",
      title: "Handcrafted Itineraries",
      desc: "Every journey is customized by our travel specialists to match your budget and preferences.",
    },
    {
      icon: "ShieldCheck",
      title: "100% Safe & Verified",
      desc: "Verified hotels, certified drivers, and round-the-clock ground support wherever you go.",
    },
    {
      icon: "Award",
      title: "Best Price Guarantee",
      desc: "Direct partnerships with airlines and luxury hotels ensure you always get unmatched value.",
    },
    {
      icon: "Heart",
      title: "24/7 Concierge Support",
      desc: "From initial booking to your flight back home, our dedicated support team is just a call away.",
    },
  ],
  ctaBadge: "START YOUR JOURNEY",
  ctaTitle: "READY TO PLAN YOUR DREAM VACATION?",
  ctaDescription:
    "Connect with our destination specialists today and let us craft an unforgettable itinerary tailored to your dreams and budget.",
  ctaPrimaryText: "Plan Your Trip",
  ctaPrimaryLink: "/contact",
  ctaWhatsAppText: "Chat on WhatsApp",
};

export default function AboutContent() {
  const [data, setData] = useState(DEFAULT_ABOUT);
  const { getWhatsAppLink } = useSettings();
  const waLink = getWhatsAppLink || staticWhatsAppLink;

  useEffect(() => {
    let mounted = true;
    async function loadAbout() {
      try {
        const res = await getPublicAbout();
        if (mounted && res?.success && res.data?.about) {
          setData((prev) => ({
            ...prev,
            ...res.data.about,
            stats: Array.isArray(res.data.about.stats) && res.data.about.stats.length ? res.data.about.stats : prev.stats,
            storyImages: Array.isArray(res.data.about.storyImages) && res.data.about.storyImages.length ? res.data.about.storyImages : prev.storyImages,
            values: Array.isArray(res.data.about.values) && res.data.about.values.length ? res.data.about.values : prev.values,
          }));
        }
      } catch (err) {
        // keep fallback data intact
      }
    }
    loadAbout();
    return () => {
      mounted = false;
    };
  }, []);

  const stats = data.stats || DEFAULT_ABOUT.stats;
  const values = data.values || DEFAULT_ABOUT.values;
  const storyImages = data.storyImages || DEFAULT_ABOUT.storyImages;

  return (
    <div className="min-h-screen bg-white">
      {/* 1. Header Banner */}
      <section className="relative pt-36 pb-20 bg-[#07192b] text-white overflow-hidden">
        {data.bannerImage && (
          <div className="absolute inset-0 z-0 opacity-20">
            <img
              src={data.bannerImage}
              alt="About YTC Travel Background"
              className="w-full h-full object-cover"
            />
          </div>
        )}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-4">
          <SlideUp delay={100}>
            <span className="text-amber-400 font-heading font-extrabold text-xs sm:text-sm tracking-widest uppercase inline-block">
              {data.headerTagline || "WHO WE ARE"}
            </span>
          </SlideUp>
          <SlideUp delay={200}>
            <h1 className="font-heading font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight uppercase">
              {data.headerTitle || "ABOUT YTC TRAVEL"}
            </h1>
          </SlideUp>
          <SlideUp delay={300}>
            <p className="text-white/80 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              {data.headerDescription || DEFAULT_ABOUT.headerDescription}
            </p>
          </SlideUp>
        </div>
      </section>

      {/* 2. Stats Bar */}
      <section className="bg-amber-500 py-10 text-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerContainer
            staggerDelay={100}
            className={`grid grid-cols-2 md:grid-cols-${Math.min(stats.length, 4)} gap-6 text-center`}
          >
            {stats.map((s, idx) => (
              <div key={idx} className="space-y-1">
                <div className="font-heading font-black text-3xl sm:text-4xl">{s.value}</div>
                <div className="text-xs sm:text-sm font-bold text-slate-900/80 uppercase tracking-wider">
                  {s.label}
                </div>
              </div>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 3. Our Story Section */}
      <section className="py-20 bg-[#fbf8f3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <SlideLeft delay={150} className="lg:col-span-6 space-y-6">
              <span className="text-amber-500 font-heading font-extrabold text-xs sm:text-sm tracking-widest uppercase inline-block">
                {data.storyBadge || "OUR MISSION & VISION"}
              </span>
              <h2 className="font-heading font-black text-3xl sm:text-4xl text-slate-900 tracking-tight">
                {data.storyHeading || DEFAULT_ABOUT.storyHeading}
              </h2>
              {data.storyParagraph1 && (
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {data.storyParagraph1}
                </p>
              )}
              {data.storyParagraph2 && (
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {data.storyParagraph2}
                </p>
              )}
              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/tours"
                  className="btn-gold px-7 py-3 rounded-full text-xs sm:text-sm font-bold flex items-center gap-2 shadow-md hover:scale-105 transition-transform"
                >
                  <span>Explore Our Tours</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="px-6 py-3 rounded-full text-xs sm:text-sm font-bold bg-white text-slate-800 border border-slate-200 hover:border-amber-400 hover:text-amber-600 transition-colors shadow-sm hover:scale-105"
                >
                  <span>Contact Our Team</span>
                </Link>
              </div>
            </SlideLeft>

            <SlideRight delay={250} className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="space-y-4">
                {storyImages[0] && (
                  <div className="overflow-hidden rounded-3xl shadow-md group">
                    <img
                      src={storyImages[0]}
                      alt="Story Showcase 1"
                      className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                )}
                {storyImages[1] && (
                  <div className="overflow-hidden rounded-3xl shadow-md group">
                    <img
                      src={storyImages[1]}
                      alt="Story Showcase 2"
                      className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                )}
              </div>
              <div className="space-y-4 pt-6">
                {storyImages[2] && (
                  <div className="overflow-hidden rounded-3xl shadow-md group">
                    <img
                      src={storyImages[2]}
                      alt="Story Showcase 3"
                      className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                )}
                {storyImages[3] && (
                  <div className="overflow-hidden rounded-3xl shadow-md group">
                    <img
                      src={storyImages[3]}
                      alt="Story Showcase 4"
                      className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                )}
              </div>
            </SlideRight>
          </div>
        </div>
      </section>

      {/* 4. Core Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SlideUp className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="text-amber-500 font-heading font-extrabold text-xs sm:text-sm tracking-widest uppercase">
              {data.valuesBadge || "WHY TRAVEL WITH US"}
            </span>
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-slate-900 tracking-tight">
              {data.valuesHeading || "COMMITTED TO EXCELLENCE"}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              {data.valuesDescription || DEFAULT_ABOUT.valuesDescription}
            </p>
          </SlideUp>

          <StaggerContainer
            staggerDelay={100}
            className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-${Math.min(values.length, 4)} gap-6`}
          >
            {values.map((v, i) => {
              const IconComp = ICON_MAP[v.icon] || Globe;
              return (
                <div
                  key={i}
                  className="bg-[#faf7f2] p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 space-y-3 h-full flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="w-12 h-12 rounded-2xl bg-amber-100/70 flex items-center justify-center">
                      <IconComp className="w-6 h-6 text-amber-500" />
                    </div>
                    <h3 className="font-heading font-bold text-lg text-slate-900">{v.title}</h3>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">{v.desc}</p>
                  </div>
                </div>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* 5. Dynamic Call to Action (CTA) Banner */}
      <section className="relative py-20 bg-gradient-to-r from-[#061524] via-[#07192b] to-[#0a2744] text-white overflow-hidden">
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-5">
          <SlideUp delay={100}>
            <span className="text-amber-400 font-heading font-extrabold text-xs sm:text-sm tracking-widest uppercase">
              {data.ctaBadge || "START YOUR JOURNEY"}
            </span>
          </SlideUp>

          <SlideUp delay={200}>
            <h2 className="font-heading font-black text-3xl sm:text-5xl uppercase tracking-tight">
              {data.ctaTitle || "READY TO PLAN YOUR DREAM VACATION?"}
            </h2>
          </SlideUp>

          <SlideUp delay={300}>
            <p className="text-white/75 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              {data.ctaDescription || DEFAULT_ABOUT.ctaDescription}
            </p>
          </SlideUp>

          <SlideUp delay={400}>
            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <Link
                href={data.ctaPrimaryLink || "/contact"}
                className="btn-gold px-8 py-3.5 rounded-full text-sm font-bold flex items-center gap-2 shadow-xl hover:scale-105 transition-transform"
              >
                <span>{data.ctaPrimaryText || "Plan Your Trip"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href={waLink("Hi YTC, I was reading your About Us page and would like to plan my upcoming trip.")}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 rounded-full text-sm font-bold bg-[#25D366] hover:bg-[#20bd5a] text-white flex items-center gap-2 shadow-lg shadow-emerald-950/40 hover:scale-105 transition-all cursor-pointer"
              >
                <WhatsAppIcon className="w-4 h-4 fill-current shrink-0" />
                <span>{data.ctaWhatsAppText || "Chat on WhatsApp"}</span>
              </a>
            </div>
          </SlideUp>
        </div>
      </section>
    </div>
  );
}
