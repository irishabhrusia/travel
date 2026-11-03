"use client";

import React, { useState, useEffect } from "react";
import {
  Play,
  ArrowRight,
  Plane,
  ShieldCheck,
  Headphones,
  Camera,
  X,
} from "lucide-react";
import ScrollReveal from "../common/ScrollReveal";
import WhatsAppIcon from "../common/WhatsAppIcon";
import { getWhatsAppLink as staticWhatsAppLink } from "@/lib/siteConfig";
import { useSettings } from "@/context/SettingsContext";
import { getPublicHero } from "@/lib/api";
import { parseVideoUrl } from "@/lib/youtube";

function getUniversalVideoEmbedUrl(url) {
  if (!url) return "https://www.youtube-nocookie.com/embed/ScMzIvxBSi4?autoplay=1";
  const parsed = parseVideoUrl(url);
  if (parsed?.embedUrl) return parsed.embedUrl;
  return url;
}

export default function Hero({
  heading: propHeading,
  subheading: propSubheading,
  backgroundImage: propBackgroundImage,
  ctaPrimaryText: propCtaPrimaryText,
  ctaPrimaryLink: propCtaPrimaryLink,
  ctaSecondaryText: propCtaSecondaryText,
  ctaSecondaryLink: propCtaSecondaryLink,
  videoButtonText: propVideoButtonText,
  videoUrl: propVideoUrl,
  card1Image: propCard1Image,
  card1Title: propCard1Title,
  card2Image: propCard2Image,
  card2Title: propCard2Title,
  card3Image: propCard3Image,
  card3Title: propCard3Title,
  isPreview = false,
} = {}) {
  const [videoOpen, setVideoOpen] = useState(false);
  const [dynamicHero, setDynamicHero] = useState(null);
  const { getWhatsAppLink } = useSettings();
  const waLink = getWhatsAppLink || staticWhatsAppLink;

  useEffect(() => {
    if (isPreview || propHeading) return;

    let mounted = true;
    async function loadHero() {
      try {
        const res = await getPublicHero();
        if (mounted && res?.success && res.data?.hero) {
          setDynamicHero(res.data.hero);
        }
      } catch (err) {
        // use default fallback
      }
    }

    loadHero();
    return () => {
      mounted = false;
    };
  }, [isPreview, propHeading]);

  const activeData = dynamicHero || {};

  const heroBg = propBackgroundImage || activeData.backgroundImage || "/hero-beach.jpg?v=3";
  const heroSub =
    propSubheading ||
    activeData.subheading ||
    "Your dream vacation is just a click away. Explore breathtaking destinations, handpicked experiences, and unforgettable moments with YTC - YouGo Travel Company.";
  const heroHeading = propHeading || activeData.heading;
  const primaryText = propCtaPrimaryText || activeData.ctaPrimaryText || "Explore Destinations";
  const primaryLink = propCtaPrimaryLink || activeData.ctaPrimaryLink || "#destinations";
  const secondaryText = propCtaSecondaryText || activeData.ctaSecondaryText || "Chat on WhatsApp";
  const secondaryLink = propCtaSecondaryLink || activeData.ctaSecondaryLink || "whatsapp";
  const videoButtonText = propVideoButtonText || activeData.videoButtonText || "Watch Video";
  const videoUrl = propVideoUrl || activeData.videoUrl || "https://www.youtube.com/watch?v=ScMzIvxBSi4";

  const card1Img = propCard1Image || activeData.card1Image || "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80";
  const card1Txt = propCard1Title || activeData.card1Title || "Bali, Indonesia";
  const card2Img = propCard2Image || activeData.card2Image || "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=600&q=80";
  const card2Txt = propCard2Title || activeData.card2Title || "Switzerland";
  const card3Img = propCard3Image || activeData.card3Image || "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=600&q=80";
  const card3Txt = propCard3Title || activeData.card3Title || "Santorini, Greece";

  const isWhatsApp =
    !secondaryLink ||
    secondaryLink.toLowerCase().trim() === "whatsapp" ||
    secondaryText.toLowerCase().includes("whatsapp");

  const resolvedSecondaryHref = isWhatsApp
    ? waLink()
    : secondaryLink.startsWith("http") ||
      secondaryLink.startsWith("/") ||
      secondaryLink.startsWith("#") ||
      secondaryLink.startsWith("tel:") ||
      secondaryLink.startsWith("mailto:")
    ? secondaryLink
    : `https://${secondaryLink}`;

  return (
    <section id="hero" className={`relative min-h-[820px] lg:min-h-[860px] w-full flex flex-col justify-between pt-24 sm:pt-28 pb-6 sm:pb-8 overflow-hidden ${isPreview ? 'max-w-full' : ''}`}>
      {/* Background Hero Image with Overlays */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src={heroBg}
          alt="Hero travel destination"
          className="w-full h-full object-cover scale-[1.01] transition-transform duration-1000 ease-out"
          style={{ objectPosition: "center 30%", filter: "contrast(1.03) saturate(1.06)" }}
        />
        {/* Soft vignette and readability gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#061524]/90 via-[#061524]/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-[#081524]/90" />
      </div>

      {/* Visual Ambient Sky & Flight Animation (Top Sky Layer) */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        {/* Soft Drifting Clouds */}
        <div className="absolute top-16 left-0 w-[420px] h-32 bg-gradient-to-r from-white/10 via-white/5 to-transparent blur-2xl rounded-full animate-cloud-slow" />
        <div className="absolute top-28 right-0 w-[500px] h-36 bg-gradient-to-l from-white/10 via-white/5 to-transparent blur-3xl rounded-full animate-cloud-reverse" />

        {/* Distant Hot Air Balloon */}
        <div className="absolute top-36 sm:top-30 right-[8%] sm:right-[15%] hidden md:block animate-balloon opacity-80 pointer-events-none">
          <div className="w-9 h-11 rounded-t-full bg-gradient-to-b from-amber-400 via-rose-400 to-amber-500 shadow-lg relative flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 flex justify-between px-1.5 opacity-60">
              <div className="w-1 h-full bg-white/70" />
              <div className="w-1 h-full bg-white/70" />
            </div>
          </div>
          <div className="w-3 h-2 mx-auto border-x border-amber-200/60" />
          <div className="w-3 h-1.5 mx-auto bg-amber-800 rounded-sm shadow-xs" />
        </div>

        {/* Curved Glowing Flight Path across sky */}
        <svg
          className="absolute top-24 sm:top-28 left-0 w-full h-[260px] opacity-75"
          viewBox="0 0 1440 260"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="skyFlightGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0" />
              <stop offset="30%" stopColor="#fbbf24" stopOpacity="0.85" />
              <stop offset="70%" stopColor="#38bdf8" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
            </linearGradient>
            <filter id="trailGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path
            d="M -100,190 C 400,60 880,240 1550,80"
            stroke="url(#skyFlightGrad)"
            strokeWidth="3"
            filter="url(#trailGlow)"
            className="animate-flight-trail"
            strokeLinecap="round"
          />
        </svg>

        {/* Supersonic Passenger Jet with Navigation Lights & Contrail */}
        <div className="absolute top-28 sm:top-32 left-0 animate-flight-plane">
          <div className="relative flex items-center">
            {/* Plane Icon Badge */}
            <div className="relative p-2.5 rounded-full bg-slate-900/85 backdrop-blur-md border border-amber-400/60 shadow-[0_0_16px_rgba(251,191,36,0.5)]">
              <Plane className="w-6 h-6 text-amber-300 transform -rotate-45 drop-shadow-[0_0_8px_rgba(251,191,36,0.9)]" />
              <span className="absolute top-1.5 left-1.5 w-1.5 h-1.5 bg-red-500 rounded-full animate-ping" />
              <span className="absolute bottom-1.5 right-1.5 w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
            </div>

            {/* Glowing Engine Contrail */}
            <div className="hidden sm:flex items-center -ml-1 pl-2">
              <div className="h-[2.5px] w-24 bg-gradient-to-l from-amber-300 via-white/50 to-transparent blur-[0.5px]" />
              <div className="h-1.5 w-1.5 bg-amber-400 rounded-full animate-ping" />
            </div>
          </div>
        </div>
        {/* Ambient Golden Sparkles */}
        <div className="absolute top-1/4 left-[12%] w-2 h-2 rounded-full bg-amber-300/60 blur-[1px] animate-sparkle" />
        <div className="absolute top-1/3 left-[48%] w-1.5 h-1.5 rounded-full bg-amber-400/70 blur-[0.5px] animate-sparkle [animation-delay:1.5s]" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto py-4 sm:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Headings & CTA */}
          <div className="lg:col-span-7 space-y-6 text-white text-left">
            {/* Eyebrow / Script */}
            <ScrollReveal animation="slide-up" delay={100}>
              <div className="inline-block">
                <span className="font-script text-3xl sm:text-4xl text-amber-300 drop-shadow-md">
                  Explore the World
                </span>
              </div>
            </ScrollReveal>

            {/* Main Headline */}
            <ScrollReveal animation="slide-up" delay={200}>
              {heroHeading ? (
                <h1 className="font-heading font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.12] text-white uppercase drop-shadow-lg">
                  {heroHeading}
                </h1>
              ) : (
                <h1 className="font-heading font-black text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.08] text-white uppercase drop-shadow-lg">
                  DISCOVER <br />
                  <span className="text-white">NEW PLACES</span>
                  <br />
                  <span className="font-script lowercase font-normal capitalize text-amber-400 block mt-1 text-5xl sm:text-6xl lg:text-7xl drop-shadow-md">
                    Create Lasting Memories
                  </span>
                </h1>
              )}
            </ScrollReveal>

            {/* Paragraph Description */}
            <ScrollReveal animation="slide-up" delay={300}>
              <p className="text-white/85 text-base sm:text-lg max-w-xl font-normal leading-relaxed drop-shadow">
                {heroSub}
              </p>
            </ScrollReveal>

            {/* CTA Buttons */}
            <ScrollReveal animation="slide-up" delay={400}>
              <div className="flex flex-wrap items-center gap-3.5 pt-3">
                <a
                  href={primaryLink}
                  className="btn-gold px-7 py-3.5 rounded-full text-sm sm:text-base flex items-center gap-2.5 font-bold shadow-xl shadow-amber-500/25 transition-transform hover:scale-105"
                >
                  <span>{primaryText}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href={resolvedSecondaryHref}
                  target={resolvedSecondaryHref.startsWith("http") || isWhatsApp ? "_blank" : "_self"}
                  rel="noopener noreferrer"
                  className={`px-6 py-3.5 rounded-full text-sm sm:text-base font-semibold text-white shadow-lg transition-all flex items-center gap-2.5 hover:scale-105 cursor-pointer ${
                    isWhatsApp
                      ? "bg-[#25D366] hover:bg-[#20bd5a] shadow-emerald-900/30"
                      : "bg-amber-500 hover:bg-amber-600 shadow-amber-900/30"
                  }`}
                  aria-label={secondaryText}
                >
                  {isWhatsApp ? (
                    <WhatsAppIcon className="w-5 h-5 fill-current" />
                  ) : (
                    <ArrowRight className="w-4 h-4" />
                  )}
                  <span>{secondaryText}</span>
                </a>

                <button
                  type="button"
                  onClick={() => setVideoOpen(true)}
                  suppressHydrationWarning
                  className="px-6 py-3.5 rounded-full text-sm sm:text-base font-semibold bg-white/15 hover:bg-white/25 text-white backdrop-blur-md border border-white/20 transition-all flex items-center gap-3 hover:scale-105 cursor-pointer"
                >
                  <div className="w-7 h-7 rounded-full bg-amber-400 text-slate-900 flex items-center justify-center pl-0.5 shadow-sm">
                    <Play className="w-3.5 h-3.5 fill-current" />
                  </div>
                  <span>{videoButtonText}</span>
                </button>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Floating Polaroid Photographs with Clustered Collage Layout */}
          <div className="lg:col-span-5 relative flex items-center justify-center w-full mt-4 lg:mt-0">
            <ScrollReveal animation="fade" delay={300} className="w-full">
              {/* Clustered frame ensures polaroids stay tightly clustered as an artistic collage on ALL screen sizes */}
              <div className="relative w-[330px] sm:w-[400px] lg:w-[450px] h-[340px] sm:h-[400px] lg:h-[430px] mx-auto select-none">
                {/* Polaroid 1: Bali, Indonesia (Top Right) */}
                <div
                  className="polaroid-card polaroid-float-1 absolute top-1 right-2 sm:right-5 w-48 sm:w-56 z-10 cursor-pointer shadow-xl"
                  title={card1Txt}
                >
                  <div className="w-full h-28 sm:h-34 overflow-hidden rounded">
                    <img
                      src={card1Img}
                      alt={card1Txt}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <p className="font-script text-sm sm:text-base text-slate-700 font-bold mt-1.5 text-center">
                    {card1Txt}
                  </p>
                </div>

                {/* Polaroid 2: Switzerland (Middle Left - overlaps Bali) */}
                <div
                  className="polaroid-card polaroid-float-2 absolute top-16 sm:top-20 left-2 sm:left-4 w-48 sm:w-56 z-20 cursor-pointer shadow-2xl"
                  title={card2Txt}
                >
                  <div className="w-full h-28 sm:h-34 overflow-hidden rounded">
                    <img
                      src={card2Img}
                      alt={card2Txt}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <p className="font-script text-sm sm:text-base text-slate-700 font-bold mt-1.5 text-center">
                    {card2Txt}
                  </p>
                </div>

                {/* Polaroid 3: Santorini, Greece (Bottom Right - overlaps Switzerland & Bali) */}
                <div
                  className="polaroid-card polaroid-float-3 absolute bottom-2 right-3 sm:right-6 w-48 sm:w-56 z-30 cursor-pointer shadow-2xl"
                  title={card3Txt}
                >
                  <div className="w-full h-28 sm:h-34 overflow-hidden rounded">
                    <img
                      src={card3Img}
                      alt={card3Txt}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <p className="font-script text-sm sm:text-base text-slate-700 font-bold mt-1.5 text-center">
                    {card3Txt}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>

      {/* Floating Trust Badges Bar Across Bottom of Hero */}
      <ScrollReveal animation="slide-up" delay={500} className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-2 sm:mt-4 mb-2">
        <div className="glass-card-dark rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-2xl backdrop-blur-xl border border-white/15">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            {/* Feature 1 */}
            <div className="flex items-center gap-4 px-3 py-2 group">
              <div className="w-12 h-12 rounded-full bg-amber-400/15 border border-amber-400/30 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-amber-400/25 transition-all">
                <Plane className="w-6 h-6 text-amber-400 transform -rotate-45 group-hover:rotate-0 transition-transform duration-500" />
              </div>
              <div>
                <h2 className="text-white font-heading font-bold text-sm sm:text-base group-hover:text-amber-300 transition-colors">
                  Top Destinations
                </h2>
                <p className="text-white/65 text-xs">
                  Explore the world&apos;s best places with ease.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="flex items-center gap-4 px-3 py-2 pt-4 sm:pt-2 group">
              <div className="w-12 h-12 rounded-full bg-amber-400/15 border border-amber-400/30 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-amber-400/25 transition-all">
                <ShieldCheck className="w-6 h-6 text-amber-400 group-hover:scale-110 transition-transform" />
              </div>
              <div>
                <h2 className="text-white font-heading font-bold text-sm sm:text-base group-hover:text-amber-300 transition-colors">
                  Best Price Guarantee
                </h2>
                <p className="text-white/65 text-xs">
                  Get the most value for your money.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="flex items-center gap-4 px-3 py-2 pt-4 sm:pt-2 group">
              <div className="w-12 h-12 rounded-full bg-amber-400/15 border border-amber-400/30 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-amber-400/25 transition-all">
                <Headphones className="w-6 h-6 text-amber-400 group-hover:rotate-12 transition-transform" />
              </div>
              <div>
                <h2 className="text-white font-heading font-bold text-sm sm:text-base group-hover:text-amber-300 transition-colors">
                  24/7 Support
                </h2>
                <p className="text-white/65 text-xs">
                  We&apos;re always here to help you.
                </p>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="flex items-center gap-4 px-3 py-2 pt-4 sm:pt-2 group">
              <div className="w-12 h-12 rounded-full bg-amber-400/15 border border-amber-400/30 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-amber-400/25 transition-all">
                <Camera className="w-6 h-6 text-amber-400 group-hover:scale-110 transition-transform" />
              </div>
              <div>
                <h2 className="text-white font-heading font-bold text-sm sm:text-base group-hover:text-amber-300 transition-colors">
                  Memories That Last
                </h2>
                <p className="text-white/65 text-xs">
                  Collect moments, not just photos.
                </p>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* Video Modal */}
      {videoOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-in fade-in">
          <div className="relative w-full max-w-4xl bg-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-white/20">
            <button
              type="button"
              onClick={() => setVideoOpen(false)}
              suppressHydrationWarning
              aria-label="Close video"
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/20 hover:bg-white/40 text-white flex items-center justify-center transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="relative pt-[56.25%]">
              {parseVideoUrl(videoUrl)?.platform === "direct" ? (
                <video
                  src={parseVideoUrl(videoUrl)?.embedUrl || videoUrl}
                  controls
                  autoPlay
                  className="absolute inset-0 w-full h-full object-contain bg-black"
                />
              ) : (
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src={getUniversalVideoEmbedUrl(videoUrl)}
                  title={videoButtonText || "Explore the World"}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
