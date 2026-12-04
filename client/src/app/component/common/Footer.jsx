"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Send,
  Plane,
  Heart,
  CheckCircle2,
} from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import { useSettings } from "@/context/SettingsContext";
import { subscribeNewsletter, getDestinations } from "@/lib/api";

const STATIC_FOOTER_DESTINATIONS = [
  { name: "Maldives", query: "Maldives" },
  { name: "Bali", query: "Bali" },
  { name: "Santorini", query: "Santorini" },
  { name: "New York", query: "New York" },
  { name: "Dubai", query: "Dubai" },
  { name: "Nepal", query: "Nepal" },
];

export default function Footer() {
  const { settings, getWhatsAppLink } = useSettings();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [footerDestinations, setFooterDestinations] = useState(STATIC_FOOTER_DESTINATIONS);

  useEffect(() => {
    let mounted = true;
    async function loadFooterDestinations() {
      try {
        const res = await getDestinations({ limit: 6 });
        if (mounted && res?.success && Array.isArray(res?.data?.destinations) && res.data.destinations.length > 0) {
          setFooterDestinations(
            res.data.destinations.slice(0, 6).map((d) => ({
              name: d.name,
              query: d.slug || d.name,
            }))
          );
        }
      } catch {
        // keep fallback
      }
    }
    loadFooterDestinations();
    return () => {
      mounted = false;
    };
  }, []);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    if (!cleanEmail) return;

    try {
      setLoading(true);
      await subscribeNewsletter({ email: cleanEmail, source: "footer" });
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 4000);
      setEmail("");
    } catch (err) {
      // graceful fallback
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 4000);
      setEmail("");
    } finally {
      setLoading(false);
    }
  };

  const socialLinks = settings.socialLinks || {};

  return (
    <footer id="footer" className="bg-[#081420] text-white pt-16 pb-8 border-t border-white/10 relative overflow-hidden">
      {/* Decorative subtle ambient glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Col 1: Brand & Socials (4 cols on lg) */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center group">
              <img
                src="/logo-white.png"
                alt="YTC - YouGo Travel Company"
                className="h-12 sm:h-14 w-auto object-contain transition-transform group-hover:scale-105"
              />
            </Link>

            <p className="text-white/60 text-xs sm:text-sm leading-relaxed max-w-sm">
              <strong className="text-white font-medium">YTC (YouGo Travel Company)</strong> — {settings.footerTagline?.replace(/#/g, "") || "We Create Memories & Build Careers"}. Crafting extraordinary journeys and unforgettable travel experiences across India and around the globe.
            </p>

            {/* Social Icons (SVGs) */}
            <div className="flex items-center gap-3 pt-2">
              {/* Facebook */}
              {socialLinks.facebook && socialLinks.facebook !== "#" && (
                <a
                  href={socialLinks.facebook}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-full bg-white/5 hover:bg-amber-400 hover:text-slate-900 border border-white/10 flex items-center justify-center text-white/80 transition-all hover:scale-110"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
              )}

              {/* Instagram */}
              {socialLinks.instagram && socialLinks.instagram !== "#" && (
                <a
                  href={socialLinks.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-full bg-white/5 hover:bg-amber-400 hover:text-slate-900 border border-white/10 flex items-center justify-center text-white/80 transition-all hover:scale-110"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
              )}

              {/* YouTube */}
              {socialLinks.youtube && socialLinks.youtube !== "#" && (
                <a
                  href={socialLinks.youtube}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="YouTube"
                  className="w-9 h-9 rounded-full bg-white/5 hover:bg-amber-400 hover:text-slate-900 border border-white/10 flex items-center justify-center text-white/80 transition-all hover:scale-110"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
              )}

              {/* LinkedIn */}
              {socialLinks.linkedin && socialLinks.linkedin !== "#" && (
                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="w-9 h-9 rounded-full bg-white/5 hover:bg-amber-400 hover:text-slate-900 border border-white/10 flex items-center justify-center text-white/80 transition-all hover:scale-110"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>
              )}

              {/* WhatsApp direct social link */}
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#25D366] hover:text-white border border-white/10 flex items-center justify-center text-white/80 transition-all hover:scale-110"
              >
                <WhatsAppIcon className="w-4 h-4 fill-current" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-amber-400">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-white/70">
              {[
                { name: "Home", href: "/" },
                { name: "About Us", href: "/about" },
                { name: "Domestic Tours", href: "/tours/domestic" },
                { name: "International Tours", href: "/tours/international" },
                { name: "Hotels & Flights", href: "/hotels-flights" },
                { name: "Cabs Rental", href: "/cabs" },
                { name: "Contact Us", href: "/contact" },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="hover:text-amber-400 transition-colors inline-block hover:translate-x-1 duration-200"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Our Destinations */}
          <div className="lg:col-span-2 space-y-4 relative">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-amber-400">
              Our Destinations
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-white/70">
              {footerDestinations.map((dest) => (
                <li key={dest.name}>
                  <Link
                    href={`/destinations?search=${encodeURIComponent(dest.query || dest.name)}`}
                    className="hover:text-amber-400 transition-colors inline-block hover:translate-x-1 duration-200"
                  >
                    {dest.name}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Flight Route Dotted Graphic with Airplane */}
            <div className="hidden lg:block absolute -right-6 top-12 pointer-events-none opacity-40">
              <svg width="40" height="90" viewBox="0 0 40 90" fill="none">
                <path
                  d="M10 5 C 35 25, 5 60, 25 80"
                  stroke="#f59e0b"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
              </svg>
              <Plane className="w-3.5 h-3.5 text-amber-400 transform rotate-45 absolute bottom-1 right-2" />
            </div>
          </div>

          {/* Col 4: Contact Us */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-amber-400">
              Contact Us
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-white/70">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <a
                  href={`tel:${(settings.phone || "").replace(/[^0-9+]/g, '')}`}
                  className="hover:text-amber-400 transition-colors"
                >
                  {settings.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0 mt-0.5 fill-current" />
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#25D366] transition-colors"
                  aria-label="Chat on WhatsApp"
                >
                  <span className="block font-medium">{settings.whatsappNumber}</span>
                  <span className="block text-[11px] text-[#25D366]">Chat on WhatsApp</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <a
                  href={`mailto:${settings.email}`}
                  className="hover:text-amber-400 transition-colors break-all"
                >
                  {settings.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <a
                  href={
                    settings.mapLink ||
                    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.address || "")}`
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leading-relaxed hover:text-amber-400 transition-colors"
                >
                  {settings.address}
                </a>
              </li>
            </ul>
          </div>

          {/* Col 5: Stay Connected */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-amber-400">
              Stay Connected
            </h3>
            <p className="text-xs text-white/60 leading-relaxed">
              Get travel tips, exclusive offers and more.
            </p>

            <form onSubmit={handleSubscribe} className="relative" suppressHydrationWarning>
              <input
                type="email"
                required
                name="footer_email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                suppressHydrationWarning
                className="w-full bg-white/5 border border-white/15 rounded-full px-4 py-2.5 pr-10 text-xs text-white placeholder-white/40 focus:outline-none focus:border-amber-400"
              />
              <button
                type="submit"
                disabled={loading}
                suppressHydrationWarning
                aria-label="Send email subscription"
                className="absolute right-1 top-1 bottom-1 w-8 h-8 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-900 flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>

            {subscribed && (
              <p className="text-[11px] text-amber-400 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Thank you for subscribing!
              </p>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-white/50 gap-4">
          <p>© 2026 YTC - YouGo Travel Company. Developed with ❤️ by Goatlabs Technologies. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-amber-400 transition-colors">
              Privacy Policy
            </Link>
            <span>|</span>
            <Link href="/terms" className="hover:text-amber-400 transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
