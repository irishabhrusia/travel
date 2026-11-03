"use client";

import React, { useState, useEffect, useMemo } from "react";
import { Plane, Building, Calendar, Users, MapPin, Send, CheckCircle2, Shield, Sparkles, Phone, ArrowRight, Loader2, AlertCircle } from "lucide-react";
import { SlideUp, SlideLeft, SlideRight, AnimateIn } from "@/app/component/animations";
import { submitInquiry, getPublicHotelDeals } from "@/lib/api";
import PhoneInputWithCountry from "@/app/component/common/PhoneInputWithCountry";
import { validatePhoneNumber } from "@/lib/phoneValidation";
import PublicHotelDealCard from "@/app/component/cards/PublicHotelDealCard";
import PublicFlightDealCard from "@/app/component/cards/PublicFlightDealCard";

const STATIC_HOTEL_DEALS = [
  {
    id: "deal-1",
    dealType: "hotel",
    name: "Taj Lake Palace & City Luxury Stay",
    city: "Udaipur",
    starRating: 5,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
    startingPrice: 12500,
    pricePerNight: 12500,
    amenities: ["Free Wi-Fi", "Breakfast Included", "Heritage Walk", "Lake View"],
    description: "Iconic royal palace stay on Lake Pichola with complimentary breakfast, boat transfers, and heritage walk.",
    isActive: true,
    order: 1,
  },
  {
    id: "deal-2",
    dealType: "hotel",
    name: "Beachfront Villa & Pool Resort",
    city: "Goa (Candolim)",
    starRating: 4,
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
    startingPrice: 5999,
    pricePerNight: 5999,
    amenities: ["Direct Beach Access", "Private Pool", "Complimentary Transfers"],
    description: "Direct beach access with private pool, sunset terrace dining, and complimentary airport transfers.",
    isActive: true,
    order: 2,
  },
  {
    id: "deal-3",
    dealType: "hotel",
    name: "Munnar Misty Tea Garden Resort",
    city: "Kerala",
    starRating: 4,
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80",
    startingPrice: 4200,
    pricePerNight: 4200,
    amenities: ["Tea Garden View", "Spa & Ayurveda", "Campfire"],
    description: "Wake up amidst rolling tea plantations with organic spice garden tours and Ayurvedic spa therapies.",
    isActive: true,
    order: 3,
  },
  {
    id: "deal-4",
    dealType: "hotel",
    name: "Snow Valley Himalayan Retreat",
    city: "Manali",
    starRating: 4,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80",
    startingPrice: 3800,
    pricePerNight: 3800,
    amenities: ["Heated Chalets", "Mountain View", "Apple Orchard Trek"],
    description: "Panoramic mountain valley views, wooden heated chalets, campfire bonfires, and apple orchard treks.",
    isActive: true,
    order: 4,
  },
];

const STATIC_FLIGHT_DEALS = [
  {
    id: "flight-1",
    dealType: "flight",
    name: "Delhi to Goa Non-Stop Special",
    fromCity: "New Delhi (DEL)",
    toCity: "Goa (GOI)",
    airline: "IndiGo",
    tripType: "one-way",
    startingPrice: 3499,
    description: "Daily non-stop morning flight with complimentary snack box and fast-track baggage retrieval.",
    isActive: true,
    order: 1,
  },
  {
    id: "flight-2",
    dealType: "flight",
    name: "Mumbai to Srinagar Valley Express",
    fromCity: "Mumbai (BOM)",
    toCity: "Srinagar (SXR)",
    airline: "Air India",
    tripType: "round-trip",
    startingPrice: 8999,
    description: "Includes 25kg checked luggage, complimentary hot meal, and free rescheduling up to 72 hours before flight.",
    isActive: true,
    order: 2,
  },
  {
    id: "flight-3",
    dealType: "flight",
    name: "Bangalore to Kochi Coastal Flight",
    fromCity: "Bangalore (BLR)",
    toCity: "Kochi (COK)",
    airline: "SpiceJet",
    tripType: "one-way",
    startingPrice: 2299,
    description: "Convenient flight timings with express gate check-in and priority seat assignment.",
    isActive: true,
    order: 3,
  },
  {
    id: "flight-4",
    dealType: "flight",
    name: "Delhi to Dubai International Getaway",
    fromCity: "Delhi (DEL)",
    toCity: "Dubai (DXB)",
    airline: "Emirates",
    tripType: "round-trip",
    startingPrice: 19999,
    description: "World-class inflight entertainment, gourmet international dining & 30kg check-in baggage allowance.",
    isActive: true,
    order: 4,
  },
];

export default function HotelsFlightsPage() {
  const [deals, setDeals] = useState([]);
  const [loadingDeals, setLoadingDeals] = useState(true);
  const [serviceType, setServiceType] = useState("both"); // "flight" | "hotel" | "both"
  const [fromCity, setFromCity] = useState("");
  const [destination, setDestination] = useState("");
  const [departDate, setDepartDate] = useState("");
  const [minDate] = useState(() => {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  });
  const [maxDate] = useState(() => {
    const now = new Date();
    return `${now.getFullYear() + 5}-12-31`;
  });
  const [returnDate, setReturnDate] = useState("");
  const [travelers, setTravelers] = useState("2 Travelers");
  const [hotelCategory, setHotelCategory] = useState("4-Star Premium");
  const [flightClass, setFlightClass] = useState("Economy");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [phoneTouched, setPhoneTouched] = useState(false);
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");



  useEffect(() => {
    let mounted = true;
    async function loadDeals() {
      try {
        const res = await getPublicHotelDeals();
        if (mounted && res?.success && Array.isArray(res.data?.deals)) {
          setDeals(res.data.deals);
        }
      } catch {
        // fallback
      } finally {
        if (mounted) setLoadingDeals(false);
      }
    }
    loadDeals();
    return () => {
      mounted = false;
    };
  }, []);

  const hotelDeals = useMemo(() => {
    const fetched = deals.filter((d) => !d.dealType || d.dealType === "hotel");
    return fetched.length > 0 ? fetched : STATIC_HOTEL_DEALS;
  }, [deals]);

  const flightDeals = useMemo(() => {
    const fetched = deals.filter((d) => d.dealType === "flight");
    return fetched.length > 0 ? fetched : STATIC_FLIGHT_DEALS;
  }, [deals]);

  const handleSelectHotelDeal = (deal) => {
    setServiceType("hotel");
    setDestination(`${deal.name} (${deal.city || "Stay"})`);
    setNotes(`Interested in special stay deal: ${deal.name} in ${deal.city || ""} (Starting at ₹${deal.startingPrice || deal.pricePerNight})`);
    const formElement = document.getElementById("booking-inquiry-form");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSelectFlightDeal = (deal) => {
    setServiceType("flight");
    if (deal.fromCity) setFromCity(deal.fromCity);
    if (deal.toCity) setDestination(deal.toCity);
    setNotes(`Interested in flight offer: ${deal.airline || "Carrier"} from ${deal.fromCity || ""} to ${deal.toCity || ""} (${deal.tripType === "round-trip" ? "Round Trip" : "One Way"} starting at ₹${deal.startingPrice})`);
    const formElement = document.getElementById("booking-inquiry-form");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");
    setPhoneTouched(true);

    const phoneVal = validatePhoneNumber(phone, countryCode);
    if (!phoneVal.isValid) {
      setSubmitError(phoneVal.error || "Please enter a valid phone number.");
      return;
    }

    // Validate departure date
    if (departDate) {
      const today = new Date();
      const currY = today.getFullYear();
      const todayStr = `${currY}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
      const parts = departDate.split("-");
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
        setSubmitError(`Please select a valid departure date (between ${currY} and ${currY + 5}).`);
        return;
      }

      if (departDate < todayStr) {
        setSubmitError("Departure date cannot be in the past. Please select today or a future date.");
        return;
      }

      if (returnDate && returnDate < departDate) {
        setSubmitError("Return date cannot be earlier than departure date.");
        return;
      }
    }

    setIsSubmitting(true);

    try {
      await submitInquiry({
        name: fullName,
        phone: phoneVal.fullPhone,
        email,
        destination: `${serviceType.toUpperCase()}: ${destination} (From: ${fromCity || "Unspecified"})`,
        travelDate: departDate,
        adults: travelers,
        message: `Service: ${serviceType}\nFrom: ${fromCity}\nTo: ${destination}\nDeparture: ${departDate}\nReturn: ${returnDate || "One-way"}\nTravelers: ${travelers}\nHotel Category: ${hotelCategory}\nFlight Class: ${flightClass}\nNotes: ${notes || "None"}`,
        source: "hotels-flights",
        website_url: honeypot,
      });

      // Clear all form fields
      setFullName("");
      setPhone("");
      setCountryCode("+91");
      setPhoneTouched(false);
      setEmail("");
      setFromCity("");
      setDestination("");
      setDepartDate("");
      setReturnDate("");
      setTravelers("2 Adults");
      setNotes("");
      setHoneypot("");

      setSubmitted(true);
    } catch (err) {
      setSubmitError(err.message || "Failed to submit booking inquiry. Please try again or chat with us.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const services = [
    {
      icon: <Plane className="w-8 h-8 text-amber-500" />,
      title: "Flight Bookings",
      desc: "Best deals on all domestic carriers (IndiGo, Air India, SpiceJet) & international airlines (Emirates, Qatar, Singapore Airlines).",
      features: ["Instant E-Ticket Delivery", "Free Seat Selection Assistance", "Special Meal & Baggage Requests", "24/7 Rescheduling & Cancellation"],
    },
    {
      icon: <Building className="w-8 h-8 text-amber-500" />,
      title: "Hotel & Resort Stays",
      desc: "Curated collection of handpicked 3-star, 4-star, and ultra-luxury 5-star properties, heritage palaces, and beach villas.",
      features: ["Complimentary Breakfast", "Early Check-in Subject to Availability", "Direct Negotiated Corporate Rates", "Free Cancellation on Select Stays"],
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* 1. Header Hero */}
      <section className="relative pt-36 pb-20 bg-[#07192b] text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=2400&q=80"
            alt="Airplane flying over clouds"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-4">
          <SlideUp delay={100}>
            <span className="text-amber-400 font-heading font-extrabold text-xs sm:text-sm tracking-widest uppercase inline-block">
              BOOKING ASSISTANCE
            </span>
          </SlideUp>
          <SlideUp delay={200}>
            <h1 className="font-heading font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight uppercase">
              HOTELS &amp; FLIGHTS
            </h1>
          </SlideUp>
          <SlideUp delay={300}>
            <p className="text-white/80 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              Hassle-free airline tickets and comfortable hotel accommodations at competitive rates. Submit your requirements and get a personalized quote within 30 minutes.
            </p>
          </SlideUp>
        </div>
      </section>

      {/* 2. Overview of Services */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <SlideLeft delay={150} className="h-full">
            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-xl transition-all space-y-4 h-full flex flex-col justify-between hover:-translate-y-1">
              <div className="space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-amber-50 flex items-center justify-center">
                  {services[0].icon}
                </div>
                <h2 className="font-heading font-bold text-2xl text-slate-900">{services[0].title}</h2>
                <p className="text-slate-600 text-sm leading-relaxed">{services[0].desc}</p>
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  {services[0].features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-2.5 text-xs text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SlideLeft>

          <SlideRight delay={250} className="h-full">
            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-xl transition-all space-y-4 h-full flex flex-col justify-between hover:-translate-y-1">
              <div className="space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-amber-50 flex items-center justify-center">
                  {services[1].icon}
                </div>
                <h2 className="font-heading font-bold text-2xl text-slate-900">{services[1].title}</h2>
                <p className="text-slate-600 text-sm leading-relaxed">{services[1].desc}</p>
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  {services[1].features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-2.5 text-xs text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SlideRight>
        </div>

        {/* Featured Hotel Deals Showcase */}
        <div className="mb-16">
          <SlideUp className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <span className="text-amber-500 font-heading font-extrabold text-xs uppercase tracking-widest">
              EXCLUSIVE PARTNER RATES
            </span>
            <h2 className="font-heading font-black text-3xl text-slate-900">
              Featured Luxury Stays &amp; Resort Deals
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm">
              Handpicked verified properties with direct discounts, free breakfast, and priority check-in.
            </p>
          </SlideUp>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {loadingDeals ? (
              [...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl overflow-hidden border border-slate-100 p-4 space-y-3 animate-pulse h-[360px] flex flex-col justify-between"
                >
                  <div className="h-44 bg-slate-200 rounded-xl" />
                  <div className="space-y-2">
                    <div className="h-4 bg-slate-200 rounded w-3/4" />
                    <div className="h-3 bg-slate-200 rounded w-1/2" />
                  </div>
                  <div className="h-10 bg-slate-200 rounded-xl" />
                </div>
              ))
            ) : (
              hotelDeals.map((deal, idx) => (
                <AnimateIn
                  key={deal._id || deal.id || idx}
                  type="slide-up"
                  delay={idx * 80}
                  className="h-full"
                >
                  <div
                    onClick={() => handleSelectHotelDeal(deal)}
                    className="cursor-pointer h-full"
                  >
                    <PublicHotelDealCard deal={deal} onSelect={handleSelectHotelDeal} />
                  </div>
                </AnimateIn>
              ))
            )}
          </div>
        </div>

        {/* Special Flight Deals Showcase */}
        <div className="mb-16">
          <SlideUp className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <span className="text-amber-500 font-heading font-extrabold text-xs uppercase tracking-widest">
              POPULAR ROUTE SPECIALS
            </span>
            <h2 className="font-heading font-black text-3xl text-slate-900">
              Special Flight Deals &amp; Airfares
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm">
              Direct and connecting flight offers on IndiGo, Air India, and premium international carriers.
            </p>
          </SlideUp>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {loadingDeals ? (
              [...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl overflow-hidden border border-slate-100 p-4 space-y-3 animate-pulse h-[360px] flex flex-col justify-between"
                >
                  <div className="h-44 bg-slate-200 rounded-xl" />
                  <div className="space-y-2">
                    <div className="h-4 bg-slate-200 rounded w-3/4" />
                    <div className="h-3 bg-slate-200 rounded w-1/2" />
                  </div>
                  <div className="h-10 bg-slate-200 rounded-xl" />
                </div>
              ))
            ) : (
              flightDeals.map((deal, idx) => (
                <AnimateIn
                  key={deal._id || deal.id || idx}
                  type="slide-up"
                  delay={idx * 80}
                  className="h-full"
                >
                  <div
                    onClick={() => handleSelectFlightDeal(deal)}
                    className="cursor-pointer h-full"
                  >
                    <PublicFlightDealCard deal={deal} onSelect={handleSelectFlightDeal} />
                  </div>
                </AnimateIn>
              ))
            )}
          </div>
        </div>

        {/* 3. Inquiry Form Card */}
        <SlideUp delay={200} className="max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-100">
          <div id="booking-inquiry-form" className="text-center space-y-2 mb-8">
            <span className="text-amber-500 font-heading font-extrabold text-xs uppercase tracking-widest">
              CUSTOM QUOTATION
            </span>
            <h3 className="font-heading font-black text-2xl sm:text-3xl text-slate-900">
              Hotels & Flights Inquiry Form
            </h3>
            <p className="text-slate-500 text-xs sm:text-sm">
              Fill in your travel preferences and our booking executive will send you the best available options.
            </p>
          </div>

          {/* Service Selector Tabs */}
          <div className="flex items-center justify-center gap-2 sm:gap-4 mb-8">
            {[
              { id: "both", label: "✈️ + 🏨 Flights & Hotels" },
              { id: "flight", label: "✈️ Flights Only" },
              { id: "hotel", label: "🏨 Hotels Only" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setServiceType(tab.id)}
                className={`px-4 sm:px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  serviceType === tab.id
                    ? "bg-slate-900 text-amber-400 shadow-md scale-105"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-6" suppressHydrationWarning>
            {/* Honeypot field for bot prevention */}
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
            {/* Route Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-amber-500" />
                  <span>Departure City / Origin</span>
                </label>
                <input
                  type="text"
                  required={serviceType !== "hotel"}
                  value={fromCity}
                  onChange={(e) => setFromCity(e.target.value)}
                  placeholder="e.g. New Delhi, Mumbai, London"
                  suppressHydrationWarning
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-amber-500" />
                  <span>Destination / Hotel City</span>
                </label>
                <input
                  type="text"
                  required
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="e.g. Goa, Dubai, Maldives, Paris"
                  suppressHydrationWarning
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            {/* Dates & Travelers */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-amber-500" />
                  <span>Departure / Check-in</span>
                </label>
                <input
                  type="date"
                  required
                  value={departDate}
                  min={minDate || undefined}
                  max={maxDate || undefined}
                  onChange={(e) => {
                    setDepartDate(e.target.value);
                    if (submitError) setSubmitError("");
                  }}
                  onBlur={() => {
                    if (departDate) {
                      const parts = departDate.split("-");
                      if (parts.length === 3) {
                        const y = parseInt(parts[0], 10);
                        const currY = new Date().getFullYear();
                        if (isNaN(y) || y < currY) {
                          parts[0] = String(currY);
                          setDepartDate(parts.join("-"));
                        } else if (y > currY + 5) {
                          parts[0] = String(currY + 5);
                          setDepartDate(parts.join("-"));
                        }
                      }
                    }
                  }}
                  suppressHydrationWarning
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-amber-500" />
                  <span>Return / Check-out</span>
                </label>
                <input
                  type="date"
                  value={returnDate}
                  min={departDate || minDate || undefined}
                  max={maxDate || undefined}
                  onChange={(e) => {
                    setReturnDate(e.target.value);
                    if (submitError) setSubmitError("");
                  }}
                  onBlur={() => {
                    if (returnDate) {
                      const parts = returnDate.split("-");
                      if (parts.length === 3) {
                        const y = parseInt(parts[0], 10);
                        const currY = new Date().getFullYear();
                        if (isNaN(y) || y < currY) {
                          parts[0] = String(currY);
                          setReturnDate(parts.join("-"));
                        } else if (y > currY + 5) {
                          parts[0] = String(currY + 5);
                          setReturnDate(parts.join("-"));
                        }
                      }
                    }
                  }}
                  suppressHydrationWarning
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-amber-500" />
                  <span>Guests / Travelers</span>
                </label>
                <select
                  value={travelers}
                  onChange={(e) => setTravelers(e.target.value)}
                  suppressHydrationWarning
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-amber-500"
                >
                  <option value="1 Adult">1 Adult</option>
                  <option value="2 Travelers">2 Adults (1 Room)</option>
                  <option value="Family (2+1)">2 Adults + 1 Child</option>
                  <option value="Family (2+2)">2 Adults + 2 Children</option>
                  <option value="Group 5+">Group (5+ Travelers)</option>
                </select>
              </div>
            </div>

            {/* Class / Preferences */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {serviceType !== "hotel" && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Flight Class Preference
                  </label>
                  <select
                    value={flightClass}
                    onChange={(e) => setFlightClass(e.target.value)}
                    suppressHydrationWarning
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-amber-500"
                  >
                    <option value="Economy">Economy Class (Best Fare)</option>
                    <option value="Premium Economy">Premium Economy</option>
                    <option value="Business">Business Class</option>
                    <option value="First Class">First Class VIP</option>
                  </select>
                </div>
              )}

              {serviceType !== "flight" && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Hotel Star Rating Preference
                  </label>
                  <select
                    value={hotelCategory}
                    onChange={(e) => setHotelCategory(e.target.value)}
                    suppressHydrationWarning
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-amber-500"
                  >
                    <option value="3-Star Budget">3-Star Comfortable & Budget</option>
                    <option value="4-Star Premium">4-Star Premium</option>
                    <option value="5-Star Luxury">5-Star Luxury Resort / Palace</option>
                    <option value="Boutique Homestay">Boutique Villa / Homestay</option>
                  </select>
                </div>
              )}
            </div>

            {/* Contact Details */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-100">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="John Doe"
                  suppressHydrationWarning
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Phone / WhatsApp Number *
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
                  theme="light"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john@example.com"
                  suppressHydrationWarning
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Special Requests or Specific Hotel/Airlines (Optional)
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Tell us any specific airline preferences, preferred meal type, honeymoon decorations, or budget constraints..."
                suppressHydrationWarning
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-amber-500"
              />
            </div>

            {submitError && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
                <span>{submitError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-gold w-full py-3.5 rounded-full font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg cursor-pointer hover:scale-[1.01] transition-transform disabled:opacity-75 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Submitting Inquiry...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Submit Hotels & Flights Inquiry</span>
                </>
              )}
            </button>
          </form>

          {/* Submission Success Message */}
          {submitted && (
            <div className="mt-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-3 text-emerald-800">
              <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
              <div>
                <h4 className="font-bold text-sm">Inquiry Received Successfully!</h4>
                <p className="text-xs text-emerald-700 mt-0.5">
                  Our booking executive is comparing the best rates and will contact you via WhatsApp / Email shortly.
                </p>
              </div>
            </div>
          )}
        </SlideUp>
      </section>
    </div>
  );
}
