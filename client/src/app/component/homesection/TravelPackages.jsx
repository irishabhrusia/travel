"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Clock, MapPin, CheckCircle, X, Shield, Sparkles } from "lucide-react";
import ScrollReveal from "../common/ScrollReveal";
import Price from "../common/Price";
import { PACKAGE_PRICES } from "@/lib/prices";
import { getPackages } from "@/lib/api";

const STATIC_PACKAGES = [
  {
    id: "beach-escape",
    title: "Beach Escape",
    duration: "5 Days",
    destination: "Maldives",
    price: PACKAGE_PRICES["beach-escape"],
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=700&q=80",
    description: "Soak in the sun in private overwater bungalows with all-inclusive meals, spa sessions, and guided sunset snorkeling.",
    included: [
      "Luxury Overwater Villa",
      "All Gourmet Meals & Drinks",
      "Snorkeling Equipment & Guide",
      "Airport Speedboat Transfers",
    ],
  },
  {
    id: "mountain-adventure",
    title: "Mountain Adventure",
    duration: "7 Days",
    destination: "Nepal",
    price: PACKAGE_PRICES["mountain-adventure"],
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=700&q=80",
    description: "Trek through the majestic Annapurna and Everest regions with certified Sherpa guides, cozy teahouse stays, and breathtaking views.",
    included: [
      "Certified Sherpa Trekking Guide",
      "Teahouse Lodging & Meals",
      "National Park Entry Permits",
      "Kathmandu Boutique Hotel Stay",
    ],
  },
  {
    id: "city-break",
    title: "City Break",
    duration: "4 Days",
    destination: "Dubai",
    price: PACKAGE_PRICES["city-break"],
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=700&q=80",
    description: "Experience the glittering metropolis: ascend Burj Khalifa 148th floor, ride dune buggies in the desert, and cruise the marina at night.",
    included: [
      "5-Star Downtown Hotel",
      "Burj Khalifa At The Top Access",
      "Desert Safari & BBQ Dinner",
      "Luxury Marina Yacht Cruise",
    ],
  },
  {
    id: "cultural-journey",
    title: "Cultural Journey",
    duration: "6 Days",
    destination: "Japan",
    price: PACKAGE_PRICES["cultural-journey"],
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=700&q=80",
    description: "Discover ancient temples, traditional tea ceremonies, and breathtaking cherry blossoms in Tokyo, Kyoto, and Nara.",
    included: [
      "Boutique Traditional Ryokan Stay",
      "Shinkansen Bullet Train Passes",
      "Private Tea Ceremony Experience",
      "Kyoto Geisha District Walking Tour",
    ],
  },
];

export default function TravelPackages() {
  const [activePackage, setActivePackage] = useState(null);
  const [packages, setPackages] = useState(STATIC_PACKAGES);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    async function loadData() {
      try {
        const res = await getPackages({ limit: 4, featured: 'true' });
        if (isMounted && res?.success && Array.isArray(res?.data?.packages) && res.data.packages.length > 0) {
          const mapped = res.data.packages.slice(0, 4).map((p) => ({
            id: p.slug || p._id,
            title: p.title,
            duration: p.duration,
            destination: p.destinationName || "Top Destination",
            price: p.discountedPrice || p.price,
            image: p.coverImage || p.gallery?.[0] || STATIC_PACKAGES[0].image,
            description: p.overview || "Handcrafted getaway curated by YTC travel experts.",
            included: Array.isArray(p.highlights) && p.highlights.length > 0 ? p.highlights : ["Hotel Stay", "Meals Included", "Sightseeing Cab"],
          }));
          setPackages(mapped);
        }
      } catch (err) {
        // Fallback to static packages
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    loadData();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section id="packages" className="relative py-24 w-full overflow-hidden">
      {/* Background with scenic image and dark blue overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2400&q=85"
          alt="Scenic travel background"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#07192b]/90 backdrop-blur-[2px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b1a28] via-transparent to-[#07192b]/80" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal animation="slide-up">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 text-white">
            <div className="space-y-2 max-w-2xl">
              <span className="text-amber-400 font-heading font-extrabold text-xs sm:text-sm tracking-widest uppercase">
                TRAVEL PACKAGES
              </span>
              <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight uppercase">
                CHOOSE YOUR PERFECT GETAWAY
              </h2>
              <p className="text-white/75 text-sm sm:text-base leading-relaxed">
                Handcrafted travel packages for every kind of traveler. Adventure,
                relaxation, culture or all three — we&apos;ve got you covered.
              </p>
            </div>

            <div>
              <Link
                href="/packages"
                className="btn-gold inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-xs sm:text-sm font-bold shadow-lg hover:scale-105 transition-transform"
              >
                <span>Explore Packages</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </ScrollReveal>

        {/* 4 Package Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.map((pkg, idx) => (
            <ScrollReveal
              key={pkg.id}
              animation="slide-up"
              delay={idx * 120}
              className="h-full"
            >
              <div
                className="group bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col hover:-translate-y-2 h-full"
              >
                {/* Card Image */}
                <div className="relative h-48 w-full overflow-hidden">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col justify-between text-left">
                  <div>
                    <h3 className="font-heading font-bold text-lg text-slate-900 group-hover:text-amber-600 transition-colors">
                      {pkg.title}
                    </h3>
                    <p className="text-slate-500 text-xs font-medium mt-1">
                      {pkg.duration} • {pkg.destination}
                    </p>
                  </div>

                  <div className="mt-4 pt-4 border-t border-slate-100 flex items-end justify-between gap-3">
                    <Price
                      amount={pkg.price}
                      label="Starting from"
                    />

                    <button
                      onClick={() => setActivePackage(pkg)}
                      className="btn-gold text-xs px-4 py-2.5 rounded-full font-bold flex items-center gap-1.5 shadow-sm hover:scale-105 transition-transform cursor-pointer shrink-0"
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Package Details Modal */}
      {activePackage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200">
            <div className="relative h-56 w-full">
              <img
                src={activePackage.image}
                alt={activePackage.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <button
                onClick={() => setActivePackage(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-4 left-6 text-white">
                <span className="text-amber-400 text-xs font-bold uppercase tracking-wider">
                  {activePackage.duration} • {activePackage.destination}
                </span>
                <h3 className="font-heading font-black text-2xl sm:text-3xl">
                  {activePackage.title}
                </h3>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <p className="text-slate-600 text-sm leading-relaxed">
                {activePackage.description}
              </p>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  What&apos;s Included:
                </h4>
                <div className="space-y-2">
                  {activePackage.included.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-xs text-slate-700">
                      <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                <Price
                  amount={activePackage.price}
                  label="Total Package Price"
                  inrClassName="text-2xl sm:text-3xl text-amber-500 font-heading font-black"
                />

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setActivePackage(null)}
                    className="px-4 py-2.5 text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
                  >
                    Close
                  </button>
                  <a
                    href="#plan-trip"
                    onClick={() => setActivePackage(null)}
                    className="btn-gold px-6 py-2.5 rounded-full text-xs font-bold flex items-center gap-2"
                  >
                    <span>Reserve Spot</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
