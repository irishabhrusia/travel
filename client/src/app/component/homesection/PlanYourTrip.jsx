"use client";

import React, { useState, useEffect } from "react";
import {
  Calendar,
  Users,
  MapPin,
  IndianRupee,
  ArrowRight, 
  CheckCircle2,
  X,
  User,
  Phone,
  AlertCircle,
  Loader2,
  ChevronDown,
  MessageSquare,
  Mail,
} from "lucide-react";
import ScrollReveal from "../common/ScrollReveal";
import WhatsAppIcon from "../common/WhatsAppIcon";
import PhoneInputWithCountry from "../common/PhoneInputWithCountry";
import { getWhatsAppLink } from "@/lib/siteConfig";
import { BUDGET_RANGES } from "@/lib/prices";
import { submitInquiry, getDestinations } from "@/lib/api";
import { validatePhoneNumber } from "@/lib/phoneValidation";

const FALLBACK_DESTINATIONS = [
  "Maldives", "Bali", "Santorini", "Dubai", "Goa", "Kashmir", "Himachal", "Kerala", "Ladakh", "Switzerland", "Paris"
];

export default function PlanYourTrip() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [phoneTouched, setPhoneTouched] = useState(false);
  const [email, setEmail] = useState("");
  const [destination, setDestination] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [dateFocused, setDateFocused] = useState(false);
  const [minDate, setMinDate] = useState("");
  const [maxDate, setMaxDate] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      const now = new Date();
      const yyyy = now.getFullYear();
      const mm = String(now.getMonth() + 1).padStart(2, "0");
      const dd = String(now.getDate()).padStart(2, "0");
      setMinDate(`${yyyy}-${mm}-${dd}`);
      setMaxDate(`${yyyy + 5}-12-31`);
    }, 0);
    return () => clearTimeout(timer);
  }, []);
  const [travelers, setTravelers] = useState("2 Adults");
  const [budget, setBudget] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submittedTripDetails, setSubmittedTripDetails] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [destinationOptions, setDestinationOptions] = useState(FALLBACK_DESTINATIONS);

  useEffect(() => {
    let mounted = true;
    async function fetchDestinations() {
      try {
        const res = await getDestinations({ limit: 50 });
        if (mounted && res?.success && Array.isArray(res?.data?.destinations) && res.data.destinations.length > 0) {
          const names = res.data.destinations.map((d) => d.name).filter(Boolean);
          if (names.length > 0) {
            setDestinationOptions(names);
          }
        }
      } catch {
        // keep fallback
      }
    }
    fetchDestinations();
    return () => {
      mounted = false;
    };
  }, []);

  const handleSignClick = (type) => {
    if (type === "BEACHES") setDestination("Maldives - Tropical Island");
    if (type === "MOUNTAINS") setDestination("Switzerland Alps & Nepal");
    if (type === "CITIES") setDestination("New York & Dubai");
    if (type === "ADVENTURE") setDestination("Cappadocia & Safari");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");
    setPhoneTouched(true);

    // Validate phone number before proceeding
    const phoneVal = validatePhoneNumber(phone, countryCode);
    if (!phoneVal.isValid) {
      setSubmitError(phoneVal.error || "Please enter a valid phone number.");
      return;
    }

    // Validate email if provided
    if (email && email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.trim())) {
        setSubmitError("Please enter a valid email address.");
        return;
      }
    }

    // Validate travel date
    if (travelDate && travelDate !== "Flexible") {
      const today = new Date();
      const currY = today.getFullYear();
      const todayStr = `${currY}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
      const parts = travelDate.split("-");
      const y = parseInt(parts[0], 10);
      const m = parseInt(parts[1], 10);
      const d = parseInt(parts[2], 10);

      if (
        parts.length !== 3 ||
        parts[0].length !== 4 ||
        isNaN(y) ||
        isNaN(m) ||
        isNaN(d) ||
        y < currY ||
        y > currY + 5 ||
        m < 1 ||
        m > 12 ||
        d < 1 ||
        d > 31
      ) {
        setSubmitError(`Please select a valid travel date (between ${currY} and ${currY + 5}).`);
        return;
      }

      if (travelDate < todayStr) {
        setSubmitError("Travel date cannot be in the past. Please select today or a future date.");
        return;
      }
    }

    setIsSubmitting(true);

    try {
      await submitInquiry({
        name,
        phone: phoneVal.fullPhone,
        email: email.trim(),
        destination,
        travelDate,
        adults: travelers,
        budget,
        message: message.trim(),
        source: "home-plan-trip",
        website_url: honeypot, // Honeypot field for bot defense
      });

      // Save submitted details snapshot for confirmation modal & WhatsApp action
      setSubmittedTripDetails({
        destination: destination || "your dream getaway",
        travelers: travelers || "2 Adults",
        travelDate: travelDate || "Flexible",
        budget: budget || "Not specified",
        email: email.trim(),
        message: message.trim(),
      });

      // Clear all form fields so the form becomes completely blank and ready for new input
      setName("");
      setPhone("");
      setCountryCode("+91");
      setPhoneTouched(false);
      setEmail("");
      setDestination("");
      setTravelDate("");
      setTravelers("2 Adults");
      setBudget("");
      setMessage("");
      setHoneypot("");

      setSubmitted(true);
    } catch (err) {
      setSubmitError(err.message || "Failed to submit your request. Please try again or chat with us on WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="plan-trip" className="relative py-24 w-full overflow-hidden">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2400&q=85"
          alt="Tropical paradise ocean and sky"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#071d33]/85 backdrop-blur-[1px]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#061524]/95 via-[#071d33]/80 to-[#071d33]/70" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Headings & Text */}
          <div className="lg:col-span-5 xl:col-span-4 space-y-4 text-white max-w-xl mx-auto lg:mx-0 w-full">
            <ScrollReveal animation="slide-right">
              <span className="text-amber-400 font-heading font-extrabold text-xs sm:text-sm tracking-widest uppercase">
                PLAN YOUR TRIP
              </span>
              <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight uppercase mt-2">
                YOUR NEXT ADVENTURE STARTS HERE
              </h2>
              <p className="text-white/75 text-sm sm:text-base leading-relaxed mt-3">
                Tell us your travel dreams, and we&apos;ll create the perfect itinerary for you.
              </p>

              <div className="pt-3 flex items-center gap-2">
                <span className="font-script text-3xl sm:text-4xl text-amber-300 font-bold">
                  Let&apos;s Go!
                </span>
                <span className="animate-bounce-x text-amber-300 text-2xl font-bold">
                  ➔
                </span>
              </div>

              {/* Quick Destination Select for Tablet & Mobile (< xl) */}
              <div className="pt-4 flex flex-col gap-2 xl:hidden">
                <span className="text-[11px] uppercase font-extrabold tracking-widest text-amber-300/90 block">
                  Quick Destination Select:
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {[
                    { key: "BEACHES", label: "🏖️ Beaches" },
                    { key: "MOUNTAINS", label: "🏔️ Mountains" },
                    { key: "CITIES", label: "🏙️ Cities" },
                    { key: "ADVENTURE", label: "🧗 Adventure" },
                  ].map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => handleSignClick(item.key)}
                      className="px-3 py-1.5 rounded-full bg-gradient-to-r from-amber-800/90 via-amber-700/90 to-amber-900/90 hover:from-amber-700 hover:to-amber-800 border border-amber-400/40 text-amber-100 font-heading font-black text-[11px] tracking-wider uppercase transition-transform hover:scale-105 active:scale-95 shadow-md cursor-pointer"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Center Column: Interactive Booking Bar Form */}
          <div className="lg:col-span-7 xl:col-span-5 max-w-xl mx-auto lg:mx-0 w-full">
            <ScrollReveal animation="slide-up" delay={150}>
              <form
                onSubmit={handleSubmit}
                suppressHydrationWarning
                className="glass-card-dark rounded-3xl p-6 sm:p-7 shadow-2xl border border-white/20 space-y-4"
              >
                {/* Honeypot field for bot prevention (hidden off-screen safely) */}
                <div
                  className="opacity-0 absolute -z-50 w-0 h-0 overflow-hidden pointer-events-none select-none"
                  aria-hidden="true"
                >
                  <input
                    type="text"
                    name="website_url"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                  />
                </div>

                {/* Row 1: Name & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                  <div className="min-w-0 w-full">
                    <label className="block text-xs font-semibold text-white/80 mb-1.5 flex items-center gap-1.5 min-w-0 truncate">
                      <User className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span className="truncate">Your Name *</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Ayush Prajapati"
                      suppressHydrationWarning
                      className="w-full min-w-0 block bg-white/10 hover:bg-white/15 focus:bg-white/20 border border-white/20 focus:border-amber-400 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-white/50 focus:outline-none transition-all"
                      style={{ minWidth: 0 }}
                    />
                  </div>

                  <div className="min-w-0 w-full">
                    <label className="block text-xs font-semibold text-white/80 mb-1.5 flex items-center gap-1.5 min-w-0 truncate">
                      <Phone className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span className="truncate">Phone Number *</span>
                    </label>
                    <PhoneInputWithCountry
                      countryCode={countryCode}
                      onCountryCodeChange={(code) => {
                        setCountryCode(code);
                        if (submitError) setSubmitError("");
                      }}
                      phone={phone}
                      onPhoneChange={(val) => {
                        setPhone(val);
                        if (submitError) setSubmitError("");
                      }}
                      touched={phoneTouched}
                      onBlur={() => setPhoneTouched(true)}
                      theme="dark"
                      required
                    />
                  </div>
                </div>

                {/* Row 2: Destination & Email Address */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                  <div className="min-w-0 w-full">
                    <label className="block text-xs font-semibold text-white/80 mb-1.5 flex items-center gap-1.5 min-w-0 truncate">
                      <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span className="truncate">Destination *</span>
                    </label>
                    <input
                      type="text"
                      list="plan-trip-destinations"
                      required
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      placeholder="Where do you want to go?"
                      suppressHydrationWarning
                      className="w-full min-w-0 block bg-white/10 hover:bg-white/15 focus:bg-white/20 border border-white/20 focus:border-amber-400 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-white/50 focus:outline-none transition-all"
                      style={{ minWidth: 0 }}
                    />
                    <datalist id="plan-trip-destinations">
                      {destinationOptions.map((destName, i) => (
                        <option key={i} value={destName} />
                      ))}
                    </datalist>
                  </div>

                  <div className="min-w-0 w-full">
                    <label className="block text-xs font-semibold text-white/80 mb-1.5 flex items-center gap-1.5 min-w-0 truncate">
                      <Mail className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span className="truncate">Email Address</span>
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (submitError) setSubmitError("");
                      }}
                      placeholder="e.g. ayush@example.com"
                      suppressHydrationWarning
                      className="w-full min-w-0 block bg-white/10 hover:bg-white/15 focus:bg-white/20 border border-white/20 focus:border-amber-400 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-white/50 focus:outline-none transition-all"
                      style={{ minWidth: 0 }}
                    />
                  </div>
                </div>

                {/* Row 3: Travel Date & Travelers */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                  <div className="min-w-0 w-full">
                    <label className="block text-xs font-semibold text-white/80 mb-1.5 flex items-center gap-1.5 min-w-0 truncate">
                      <Calendar className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span className="truncate">Travel Date</span>
                    </label>
                    <div className="relative w-full min-w-0">
                      <input
                        type="date"
                        value={travelDate}
                        onChange={(e) => {
                          setTravelDate(e.target.value);
                          if (submitError) setSubmitError("");
                        }}
                        onBlur={() => {
                          if (travelDate) {
                            const parts = travelDate.split("-");
                            if (parts.length === 3) {
                              const y = parseInt(parts[0], 10);
                              const currY = new Date().getFullYear();
                              if (isNaN(y) || y < currY) {
                                parts[0] = String(currY);
                                setTravelDate(parts.join("-"));
                              } else if (y > currY + 5) {
                                parts[0] = String(currY + 5);
                                setTravelDate(parts.join("-"));
                              }
                            }
                          }
                        }}
                        min={minDate || undefined}
                        max={maxDate || undefined}
                        suppressHydrationWarning
                        className="w-full min-w-0 block bg-white/10 hover:bg-white/15 focus:bg-white/20 border border-white/20 focus:border-amber-400 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-white/50 focus:outline-none transition-all cursor-pointer [color-scheme:dark]"
                        style={{ minWidth: 0, boxSizing: "border-box" }}
                      />
                    </div>
                  </div>

                  <div className="min-w-0 w-full">
                    <label className="block text-xs font-semibold text-white/80 mb-1.5 flex items-center gap-1.5 min-w-0 truncate">
                      <Users className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span className="truncate">Travelers</span>
                    </label>
                    <div className="relative w-full min-w-0">
                      <select
                        value={travelers}
                        onChange={(e) => setTravelers(e.target.value)}
                        suppressHydrationWarning
                        className="w-full min-w-0 block bg-[#0b1a28] hover:bg-[#0f2336] border border-white/20 focus:border-amber-400 rounded-xl px-3.5 pr-10 py-2.5 text-sm text-white focus:outline-none transition-all cursor-pointer appearance-none"
                        style={{
                          minWidth: 0,
                          WebkitAppearance: "none",
                          MozAppearance: "none",
                          appearance: "none",
                          backgroundImage: "none",
                          boxSizing: "border-box",
                        }}
                      >
                        <option value="1 Adult">1 Adult</option>
                        <option value="2 Adults">2 Adults</option>
                        <option value="2 Adults + 1 Child">2 Adults + 1 Child</option>
                        <option value="Family (4+ People)">Family (4+ People)</option>
                        <option value="Group (6+ People)">Group (6+ People)</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-amber-400 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 shrink-0" />
                    </div>
                  </div>
                </div>

                {/* Row 4: Budget */}
                <div className="min-w-0 w-full">
                  <label className="block text-xs font-semibold text-white/80 mb-1.5 flex items-center gap-1.5 min-w-0 truncate">
                    <IndianRupee className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span className="truncate">Your Budget</span>
                  </label>
                  <div className="relative w-full min-w-0">
                    <select
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      suppressHydrationWarning
                      className="w-full min-w-0 block bg-[#0b1a28] hover:bg-[#0f2336] border border-white/20 focus:border-amber-400 rounded-xl px-4 pr-10 py-2.5 text-sm text-white focus:outline-none transition-all cursor-pointer appearance-none"
                      style={{
                        minWidth: 0,
                        WebkitAppearance: "none",
                        MozAppearance: "none",
                        appearance: "none",
                        backgroundImage: "none",
                        boxSizing: "border-box",
                      }}
                    >
                      <option value="">Select budget range (Optional)</option>
                      {BUDGET_RANGES.map((b) => (
                        <option key={b.id} value={b.label}>
                          {b.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-amber-400 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 shrink-0" />
                  </div>
                </div>

                {/* Row 5: Message / Special Requests (Optional) */}
                <div className="min-w-0 w-full">
                  <label className="block text-xs font-semibold text-white/80 mb-1.5 flex items-center gap-1.5 min-w-0 truncate">
                    <MessageSquare className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span className="truncate">Message / Special Requests (Optional)</span>
                  </label>
                  <textarea
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Any special requests, hotel preferences, or places you want to visit?"
                    suppressHydrationWarning
                    className="w-full min-w-0 block bg-white/10 hover:bg-white/15 focus:bg-white/20 border border-white/20 focus:border-amber-400 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-white/40 focus:outline-none transition-all resize-none"
                    style={{ minWidth: 0, boxSizing: "border-box" }}
                  />
                </div>

                {submitError && (
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-red-500/20 border border-red-400/40 text-red-200 text-xs">
                    <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                    <span>{submitError}</span>
                  </div>
                )}

                {/* Submit CTA */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  suppressHydrationWarning
                  className="btn-gold w-full py-3.5 rounded-full font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-xl shadow-amber-500/20 mt-2 hover:scale-[1.02] transition-transform cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting Request...</span>
                    </>
                  ) : (
                    <>
                      <span>Plan My Trip</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </ScrollReveal>
          </div>

          {/* Right Column: Rustic Wooden Beach Directional Signpost (Large Desktop xl+) */}
          <div className="hidden xl:flex xl:col-span-3 flex-col items-center justify-center">
            <ScrollReveal animation="slide-left" delay={250}>
              <div className="relative flex flex-col items-center">
                {/* Wooden pole */}
                <div className="w-4 h-80 bg-gradient-to-r from-amber-900 via-amber-800 to-amber-950 rounded shadow-2xl relative z-0" />

                {/* Wooden Signs */}
                <div className="absolute top-6 flex flex-col items-center space-y-4 z-10 w-48">
                  {/* Sign 1: BEACHES */}
                  <button
                    type="button"
                    onClick={() => handleSignClick("BEACHES")}
                    title="Click to select beaches"
                    suppressHydrationWarning
                    className="w-44 py-2 px-3 text-center bg-gradient-to-r from-amber-700 via-amber-600 to-amber-800 text-amber-100 font-heading font-black text-xs tracking-widest uppercase rounded shadow-lg border border-amber-900/60 transform -rotate-3 hover:scale-105 hover:rotate-0 transition-transform cursor-pointer relative animate-wood-sway"
                    style={{
                      clipPath: "polygon(0% 0%, 85% 0%, 100% 50%, 85% 100%, 0% 100%)",
                    }}
                  >
                    BEACHES
                  </button>

                  {/* Sign 2: MOUNTAINS */}
                  <button
                    type="button"
                    onClick={() => handleSignClick("MOUNTAINS")}
                    title="Click to select mountains"
                    suppressHydrationWarning
                    className="w-44 py-2 px-3 text-center bg-gradient-to-r from-amber-800 via-amber-700 to-amber-900 text-amber-100 font-heading font-black text-xs tracking-widest uppercase rounded shadow-lg border border-amber-950/60 transform rotate-2 hover:scale-105 hover:rotate-0 transition-transform cursor-pointer relative animate-wood-sway-alt"
                    style={{
                      clipPath: "polygon(15% 0%, 100% 0%, 100% 100%, 15% 100%, 0% 50%)",
                    }}
                  >
                    MOUNTAINS
                  </button>

                  {/* Sign 3: CITIES */}
                  <button
                    type="button"
                    onClick={() => handleSignClick("CITIES")}
                    title="Click to select cities"
                    suppressHydrationWarning
                    className="w-44 py-2 px-3 text-center bg-gradient-to-r from-amber-700 via-amber-600 to-amber-800 text-amber-100 font-heading font-black text-xs tracking-widest uppercase rounded shadow-lg border border-amber-900/60 transform -rotate-2 hover:scale-105 hover:rotate-0 transition-transform cursor-pointer relative animate-wood-sway"
                    style={{
                      clipPath: "polygon(0% 0%, 85% 0%, 100% 50%, 85% 100%, 0% 100%)",
                    }}
                  >
                    CITIES
                  </button>

                  {/* Sign 4: ADVENTURE */}
                  <button
                    type="button"
                    onClick={() => handleSignClick("ADVENTURE")}
                    title="Click to select adventure"
                    suppressHydrationWarning
                    className="w-44 py-2 px-3 text-center bg-gradient-to-r from-amber-800 via-amber-700 to-amber-900 text-amber-100 font-heading font-black text-xs tracking-widest uppercase rounded shadow-lg border border-amber-950/60 transform rotate-3 hover:scale-105 hover:rotate-0 transition-transform cursor-pointer relative animate-wood-sway-alt"
                    style={{
                      clipPath: "polygon(0% 0%, 85% 0%, 100% 50%, 85% 100%, 0% 100%)",
                    }}
                  >
                    ADVENTURE
                  </button>
                </div>

                {/* Sand mound at base */}
                <div className="w-24 h-5 bg-gradient-to-r from-amber-200 via-amber-300 to-amber-200 rounded-full blur-[1px] -mt-2 opacity-80" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>

      {/* Booking Confirmation Modal */}
      {submitted && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4">
          <div className="relative w-full max-w-md bg-white rounded-3xl p-6 sm:p-8 text-center space-y-4 shadow-2xl">
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              suppressHydrationWarning
              aria-label="Close confirmation"
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="w-16 h-16 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <h3 className="font-heading font-black text-2xl text-slate-900">
              Trip Itinerary Request Sent!
            </h3>

            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              We&apos;ve received your request for{" "}
              <strong className="text-slate-900">{submittedTripDetails?.destination || "your dream getaway"}</strong>{" "}
              for <strong className="text-slate-900">{submittedTripDetails?.travelers || "2 Adults"}</strong>. A dedicated travel specialist will craft your custom itinerary within 2 hours.
            </p>

            <div className="pt-2 space-y-2.5">
              <a
                href={getWhatsAppLink(
                  `Hi YTC, I want to plan a trip to ${submittedTripDetails?.destination || "my dream destination"}.\nTravel Date: ${submittedTripDetails?.travelDate || "Flexible"}\nTravelers: ${submittedTripDetails?.travelers || "2 Adults"}\nBudget: ${submittedTripDetails?.budget || "Not specified"}${submittedTripDetails?.email ? `\nEmail: ${submittedTripDetails.email}` : ""}${submittedTripDetails?.message ? `\nSpecial Request: ${submittedTripDetails.message}` : ""}`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-full text-sm font-bold bg-[#25D366] hover:bg-[#20bd5a] text-white flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20 transition-all hover:scale-[1.02] cursor-pointer"
                aria-label="Chat with us on WhatsApp"
              >
                <WhatsAppIcon className="w-4 h-4 fill-current shrink-0" />
                <span>Or chat with us on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => setSubmitted(false)}
                suppressHydrationWarning
                className="btn-gold w-full py-2.5 rounded-full text-sm font-bold cursor-pointer"
              >
                Awesome, thank you!
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
