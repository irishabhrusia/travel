"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Menu, X, ArrowRight, ChevronDown } from "lucide-react";
import SearchModal from "./SearchModal";
import AnnouncementBar from "./AnnouncementBar";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Destinations", href: "/destinations" },
    {
      name: "Tours",
      href: "/tours",
      submenu: [
        { name: "Domestic Tours", href: "/tours/domestic" },
        { name: "International Tours", href: "/tours/international" },
      ],
    },
    { name: "Hotels & Flights", href: "/hotels-flights" },
    { name: "Cabs", href: "/cabs" },
    { name: "Contact Us", href: "/contact" },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
        {/* Main Navbar Bar */}
        <div
          className={`transition-all duration-300 ${scrolled
            ? "bg-white/95 backdrop-blur-md py-2.5 shadow-md border-b border-slate-200/80"
            : "bg-gradient-to-b from-black/70 via-black/35 to-transparent py-4 border-b border-transparent"
            }`}
        >
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group shrink-0">
              <img
                src={scrolled ? "/logo-dark.png" : "/logo-white.png"}
                alt="YTC - YouGo Travel Company"
                className="h-9 sm:h-10 xl:h-12 w-auto object-contain transition-all duration-300 group-hover:scale-105 shrink-0"
              />
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-2 xl:gap-5 2xl:gap-6 shrink-0">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;

                if (link.submenu) {
                  return (
                    <div key={link.name} className="relative group py-1 shrink-0">
                      <Link
                        href={link.href}
                        className={`relative text-xs xl:text-sm whitespace-nowrap shrink-0 transition-colors flex items-center gap-1 px-1.5 xl:px-2 py-1 ${scrolled
                          ? isActive
                            ? "text-amber-500 font-bold"
                            : "text-slate-700 hover:text-amber-500 font-semibold"
                          : isActive
                            ? "text-white font-bold drop-shadow"
                            : "text-white/90 hover:text-amber-300 font-semibold drop-shadow-sm"
                          }`}
                      >
                        <span className="whitespace-nowrap shrink-0">{link.name}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 shrink-0 group-hover:rotate-180 transition-transform duration-300 ${scrolled
                            ? "text-slate-500 group-hover:text-amber-500"
                            : "text-white/80 group-hover:text-amber-300"
                            }`}
                        />
                        {isActive && (
                          <span
                            className={`absolute bottom-0 left-0 w-full h-[2.5px] rounded-full ${scrolled ? "bg-amber-500" : "bg-amber-400"
                              }`}
                          />
                        )}
                      </Link>

                      {/* Dropdown Menu */}
                      <div className="absolute top-full left-0 pt-2 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-200 z-50">
                        <div className="w-56 bg-white border border-slate-100 rounded-2xl p-2 shadow-2xl space-y-1">
                          {link.submenu.map((sub) => (
                            <Link
                              key={sub.name}
                              href={sub.href}
                              className="block px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-700 hover:text-amber-600 hover:bg-amber-50/70 transition-colors"
                            >
                              {sub.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`relative text-xs xl:text-sm whitespace-nowrap shrink-0 transition-colors px-1.5 xl:px-2 py-1 ${scrolled
                      ? isActive
                        ? "text-amber-500 font-bold"
                        : "text-slate-700 hover:text-amber-500 font-semibold"
                      : isActive
                        ? "text-white font-bold drop-shadow"
                        : "text-white/90 hover:text-amber-300 font-semibold drop-shadow-sm"
                      }`}
                  >
                    <span className="whitespace-nowrap shrink-0">{link.name}</span>
                    {isActive && (
                      <span
                        className={`absolute bottom-0 left-0 w-full h-[2.5px] rounded-full ${scrolled ? "bg-amber-500" : "bg-amber-400"
                          }`}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Actions: Search & CTA on Desktop */}
            <div className="hidden lg:flex items-center gap-2 xl:gap-3 shrink-0">
              {/* Search Trigger */}
              <button
                type="button"
                onClick={() => setSearchOpen(!searchOpen)}
                aria-label="Search destinations" 
                suppressHydrationWarning
                className={`w-9 h-9 xl:w-10 xl:h-10 rounded-full flex items-center justify-center transition-all hover:scale-105 cursor-pointer shrink-0 ${scrolled
                  ? "bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700"
                  : "bg-white/15 hover:bg-white/25 border border-white/25 text-white backdrop-blur-md"
                  }`}
              >
                <Search className="w-4 h-4" />
              </button>

              {/* Plan Your Trip CTA Button */}
              <Link
                href={pathname === "/" ? "#plan-trip" : "/contact"}
                className="btn-gold px-3.5 xl:px-5 py-2 xl:py-2.5 rounded-full text-xs xl:text-sm whitespace-nowrap flex items-center gap-1.5 xl:gap-2 group cursor-pointer hover:scale-105 transition-transform shrink-0 font-bold"
              >
                <span className="hidden xl:inline">Plan Your Trip</span>
                <span className="xl:hidden">Plan Trip</span>
                <ArrowRight className="w-3.5 h-3.5 xl:w-4 xl:h-4 group-hover:translate-x-1 transition-transform shrink-0" />
              </Link>
            </div>

            {/* Mobile & Tablet Action Bar (below lg breakpoint) */}
            <div className="flex items-center gap-2 lg:hidden">
              {/* Search Trigger */}
              <button
                type="button"
                onClick={() => setSearchOpen(!searchOpen)}
                aria-label="Search destinations"
                suppressHydrationWarning
                className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${scrolled
                  ? "bg-slate-100 text-slate-700"
                  : "bg-white/15 text-white backdrop-blur-md"
                  }`}
              >
                <Search className="w-4 h-4" />
              </button>

              {/* Tablet Quick CTA */}
              <Link
                href={pathname === "/" ? "#plan-trip" : "/contact"}
                className="hidden sm:inline-flex btn-gold px-3.5 py-1.5 rounded-full text-xs font-bold items-center gap-1.5 whitespace-nowrap"
              >
                <span>Plan Trip</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              {/* Hamburger Button */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                suppressHydrationWarning
                className={`p-2 rounded-xl focus:outline-none transition-colors ${scrolled
                  ? "text-slate-800 hover:text-amber-500 hover:bg-slate-100"
                  : "text-white hover:text-amber-300 hover:bg-white/10"
                  }`}
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Announcement Banner placed cleanly BELOW Navbar */}
        <AnnouncementBar />

        {/* Search Modal with Live Search & Famous Cities */}
        <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 shadow-2xl px-6 py-6 space-y-4">
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => {
                const isActive = pathname === link.href || (link.submenu && link.submenu.some((s) => s.href === pathname));

                if (link.submenu) {
                  return (
                    <div key={link.name} className="border-b border-slate-100 py-1 space-y-1">
                      <Link
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`text-base font-semibold block py-1.5 transition-colors ${isActive
                          ? "text-amber-500"
                          : "text-slate-800 hover:text-amber-500"
                          }`}
                      >
                        {link.name}
                      </Link>
                      <div className="pl-4 space-y-1 pb-1">
                        {link.submenu.map((sub) => (
                          <Link
                            key={sub.name}
                            href={sub.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className={`text-sm block py-1 transition-colors ${pathname === sub.href
                              ? "text-amber-500 font-semibold"
                              : "text-slate-600 hover:text-amber-500"
                              }`}
                          >
                            • {sub.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-base font-semibold py-2 border-b border-slate-100 transition-colors ${isActive
                      ? "text-amber-500"
                      : "text-slate-800 hover:text-amber-500"
                      }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>

            <div className="pt-2">
              <Link
                href={pathname === "/" ? "#plan-trip" : "/contact"}
                onClick={() => setMobileMenuOpen(false)}
                className="btn-gold w-full py-3 rounded-full flex items-center justify-center gap-2 text-sm"
              >
                <span>Plan Your Trip</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
