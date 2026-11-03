"use client";

import React, { useState, useEffect, useMemo } from "react";
import { Car, Users, Briefcase, Fuel, ShieldCheck, CheckCircle2, MapPin, Calendar, Clock, Send, Phone, ArrowRight, Loader2, AlertCircle } from "lucide-react";
import { SlideUp, AnimateIn } from "@/app/component/animations";
import { submitInquiry, getPublicCabs, getPublicCabTypes } from "@/lib/api";
import { formatINR } from "@/lib/prices";
import PhoneInputWithCountry from "@/app/component/common/PhoneInputWithCountry";
import { validatePhoneNumber } from "@/lib/phoneValidation";
import { Images, X } from "lucide-react";

const STATIC_CAR_FLEET = [
  {
    id: "sedan",
    name: "Sedan (Dzire / Etios / Aura)",
    tag: "Most Popular",
    image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=600&q=80",
    seats: "4 Passengers",
    bags: "2-3 Large Bags",
    ac: "Chilled AC",
    pricePerKm: "₹12 - ₹14 / km",
    dayRate: "₹2,400 / 8 hrs",
    ideal: "Ideal for small families, couples & business travelers.",
  },
  {
    id: "suv",
    name: "SUV (Innova Crysta / Ertiga)",
    tag: "Best for Hills & Families",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=600&q=80",
    seats: "6 - 7 Passengers",
    bags: "4-5 Large Bags",
    ac: "Dual AC Blower",
    pricePerKm: "₹18 - ₹22 / km",
    dayRate: "₹3,800 / 8 hrs",
    ideal: "Spacious legroom, great for family hill stations & long road trips.",
  },
  {
    id: "luxury",
    name: "Luxury (Mercedes / BMW / Audi)",
    tag: "VIP & Weddings",
    image: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=600&q=80",
    seats: "4 Passengers",
    bags: "3 Large Bags",
    ac: "Climate Control",
    pricePerKm: "₹45 - ₹60 / km",
    dayRate: "₹8,500 / 8 hrs",
    ideal: "Luxury executive chauffeur service for VIP delegations & weddings.",
  },
  {
    id: "tempo",
    name: "Tempo Traveller (12 / 17 / 26 Seater)",
    tag: "Group Tours",
    image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=600&q=80",
    seats: "12 to 26 Seats",
    bags: "Ample Luggage Carrier",
    ac: "Roof Mounted AC",
    pricePerKm: "₹25 - ₹32 / km",
    dayRate: "₹5,500 / day",
    ideal: "Pushback reclining seats, perfect for corporate groups, pilgrimages & friends.",
  },
];

export default function CabsPage() {
  const [cabs, setCabs] = useState([]);
  const [cabTypes, setCabTypes] = useState([]);
  const [selectedTypeFilter, setSelectedTypeFilter] = useState("all");
  const [activeGalleryCar, setActiveGalleryCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tripType, setTripType] = useState("outstation-round");
  const [selectedCar, setSelectedCar] = useState("Sedan (Dzire / Etios / Aura)");
  const [pickupCity, setPickupCity] = useState("");
  const [dropCity, setDropCity] = useState("");
  const [pickupDate, setPickupDate] = useState("");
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
  const [pickupTime, setPickupTime] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [phoneTouched, setPhoneTouched] = useState(false);
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submittedCabData, setSubmittedCabData] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");



  useEffect(() => {
    let mounted = true;
    async function loadCabsData() {
      try {
        const [cabsRes, typesRes] = await Promise.all([
          getPublicCabs(),
          getPublicCabTypes().catch(() => null),
        ]);

        if (mounted) {
          if (cabsRes?.success && Array.isArray(cabsRes.data?.cabs) && cabsRes.data.cabs.length > 0) {
            setCabs(cabsRes.data.cabs);
            setSelectedCar(cabsRes.data.cabs[0].name);
          }
          if (typesRes?.success && Array.isArray(typesRes.data?.types)) {
            setCabTypes(typesRes.data.types);
          }
        }
      } catch (err) {
        // fallback to STATIC_CAR_FLEET
      } finally {
        if (mounted) setLoading(false);
      }
    }
    loadCabsData();
    return () => {
      mounted = false;
    };
  }, []);

  const displayFleet = useMemo(() => {
    let list = cabs.length > 0
      ? cabs.map((c) => ({
          id: c._id || c.id,
          name: c.name,
          type: c.type || "Sedan",
          tag: c.type || "Available",
          image: c.image,
          gallery: c.gallery || [],
          seats: c.seats || "4 Passengers",
          bags: c.luggageCapacity || "2 Bags",
          ac: c.features?.[0] || "Chilled AC",
          ratePerKm: c.ratePerKm,
          pricePerKm: `₹${c.ratePerKm} / km`,
          nightHaltCharge: c.nightHaltCharge || 0,
          extraKmRate: c.extraKmRate || 0,
          tollParkingNote: c.tollParkingNote,
          dayRate: c.airportPickupRate ? `₹${formatINR(c.airportPickupRate)} Airport` : `₹${formatINR(c.ratePerKm * 100)} / day`,
          ideal: c.features?.slice(1).join(" • ") || "Well-maintained chauffeur-driven vehicle.",
          isAvailable: c.isAvailable !== false,
        }))
      : STATIC_CAR_FLEET.map((s) => ({ ...s, isAvailable: true }));

    if (selectedTypeFilter !== "all") {
      list = list.filter((c) => c.type?.toLowerCase() === selectedTypeFilter.toLowerCase());
    }

    return list;
  }, [cabs, selectedTypeFilter]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");
    setPhoneTouched(true);

    const phoneVal = validatePhoneNumber(phone, countryCode);
    if (!phoneVal.isValid) {
      setSubmitError(phoneVal.error || "Please enter a valid phone number.");
      return;
    }

    // Validate pickup date
    if (pickupDate) {
      const today = new Date();
      const currY = today.getFullYear();
      const todayStr = `${currY}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
      const parts = pickupDate.split("-");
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
        setSubmitError(`Please select a valid pickup date (between ${currY} and ${currY + 5}).`);
        return;
      }

      if (pickupDate < todayStr) {
        setSubmitError("Pickup date cannot be in the past. Please select today or a future date.");
        return;
      }
    }

    setIsSubmitting(true);

    try {
      await submitInquiry({
        name: fullName,
        phone: phoneVal.fullPhone,
        email,
        destination: `Cab (${selectedCar}): ${pickupCity} to ${dropCity || "Local"} (${tripType})`,
        travelDate: pickupDate,
        message: `Trip Type: ${tripType}\nCar: ${selectedCar}\nPickup City: ${pickupCity} at ${pickupTime || "Anytime"}\nDrop City: ${dropCity || "Local"}\nReturn Date: ${returnDate || "N/A"}\nSpecial Requests: ${message || "None"}`,
        source: "cab",
        website_url: honeypot,
      });

      setSubmittedCabData({
        selectedCar,
        phone: phoneVal.fullPhone,
      });

      // Clear all form inputs
      setFullName("");
      setPhone("");
      setCountryCode("+91");
      setPhoneTouched(false);
      setEmail("");
      setPickupCity("");
      setDropCity("");
      setPickupDate("");
      setPickupTime("");
      setReturnDate("");
      setMessage("");
      setHoneypot("");

      setSubmitted(true);
    } catch (err) {
      setSubmitError(err.message || "Failed to submit cab booking request. Please try again or call us.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* 1. Header Hero */}
      <section className="relative pt-36 pb-20 bg-[#07192b] text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=2400&q=80"
            alt="Scenic Road Drive"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-4">
          <SlideUp delay={100}>
            <span className="text-amber-400 font-heading font-extrabold text-xs sm:text-sm tracking-widest uppercase inline-block">
              SAFE &amp; RELIABLE CHAUFFEURS
            </span>
          </SlideUp>
          <SlideUp delay={200}>
            <h1 className="font-heading font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight uppercase">
              CAB RENTALS &amp; TRANSFERS
            </h1>
          </SlideUp>
          <SlideUp delay={300}>
            <p className="text-white/80 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              Verified commercial drivers, sanitized vehicles, transparent per-kilometer billing, and on-time doorstep pickup for outstation, local, and airport rides.
            </p>
          </SlideUp>
        </div>
      </section>

      {/* 2. Car Fleet Showcase */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SlideUp className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-amber-500 font-heading font-extrabold text-xs uppercase tracking-widest">
            OUR VEHICLE FLEET
          </span>
          <h2 className="font-heading font-black text-3xl text-slate-900">
            Choose the Perfect Ride for Your Journey
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm">
            All vehicles are equipped with commercial yellow plates, GPS tracking, and experienced highway drivers.
          </p>
        </SlideUp>

        {/* Category Filter Pills (Dynamic from CabTypes) */}
        {cabTypes.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            <button
              type="button"
              onClick={() => setSelectedTypeFilter("all")}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                selectedTypeFilter === "all"
                  ? "bg-slate-900 text-amber-400 shadow-md"
                  : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
              }`}
            >
              All Vehicles
            </button>
            {cabTypes.map((t) => (
              <button
                key={t._id || t.id || t.name}
                type="button"
                onClick={() => setSelectedTypeFilter(t.name)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  selectedTypeFilter.toLowerCase() === t.name.toLowerCase()
                    ? "bg-slate-900 text-amber-400 shadow-md"
                    : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                {t.name}
              </button>
            ))}
          </div>
        )}

        {/* Car Fleet Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {loading ? (
            [...Array(4)].map((_, i) => (
              <div
                key={i}
                className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 p-4 space-y-4 animate-pulse h-[420px] flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="h-44 w-full bg-slate-200 rounded-2xl" />
                  <div className="h-5 w-3/4 bg-slate-200 rounded" />
                  <div className="space-y-2 pt-2">
                    <div className="h-3 w-1/2 bg-slate-200 rounded" />
                    <div className="h-3 w-2/3 bg-slate-200 rounded" />
                  </div>
                </div>
                <div className="h-10 w-full bg-slate-200 rounded-full" />
              </div>
            ))
          ) : (
            displayFleet.map((car, idx) => (
              <AnimateIn
                key={car.id}
                type="slide-up"
                delay={idx * 90}
                className="h-full"
              >
                <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-100 flex flex-col justify-between hover:-translate-y-1.5 h-full">
                  <div>
                    <div className="relative h-44 w-full overflow-hidden bg-slate-100">
                      <img
                        src={car.image}
                        alt={car.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 bg-amber-400 text-slate-950 text-[10px] font-heading font-black uppercase tracking-wider px-2.5 py-1 rounded-full shadow">
                        {car.tag}
                      </span>

                      {car.isAvailable === false && (
                        <span className="absolute top-3 right-3 bg-rose-600 text-white font-bold text-[10px] px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-sm">
                          Unavailable
                        </span>
                      )}

                      {car.gallery?.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setActiveGalleryCar(car)}
                          className="absolute bottom-3 right-3 bg-black/60 hover:bg-black/80 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 cursor-pointer transition-colors"
                        >
                          <Images className="w-3 h-3 text-amber-400" />
                          <span>+{car.gallery.length}</span>
                        </button>
                      )}
                    </div>

                    <div className="p-5 space-y-3">
                      <h3 className="font-heading font-bold text-lg text-slate-900">{car.name}</h3>
                      <div className="space-y-1.5 text-xs text-slate-600">
                        <div className="flex items-center gap-2">
                          <Users className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                          <span>{car.seats}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Briefcase className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                          <span>{car.bags}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Fuel className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                          <span>{car.ac}</span>
                        </div>
                      </div>
                      <p className="text-[11px] text-slate-500 pt-1 leading-relaxed border-t border-slate-100">
                        {car.ideal}
                      </p>
                    </div>
                  </div>

                  <div className="p-5 pt-0">
                    <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 mb-3 space-y-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-[10px] text-slate-400 block font-medium">Outstation Rate</span>
                          <span className="font-heading font-bold text-sm text-slate-900">{car.pricePerKm}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] text-slate-400 block font-medium">Driver Allowance</span>
                          <span className="font-heading font-bold text-xs text-amber-600">{car.dayRate}</span>
                        </div>
                      </div>

                      {(car.nightHaltCharge > 0 || car.extraKmRate > 0) && (
                        <div className="pt-1.5 border-t border-slate-200/60 flex items-center justify-between text-[10px] text-slate-500 font-medium">
                          {car.nightHaltCharge > 0 && <span>Halt: ₹{car.nightHaltCharge}/night</span>}
                          {car.extraKmRate > 0 && <span>Extra: ₹{car.extraKmRate}/km</span>}
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      disabled={car.isAvailable === false}
                      onClick={() => {
                        if (car.isAvailable === false) return;
                        setSelectedCar(car.name);
                        const formElement = document.getElementById("cab-booking-form");
                        if (formElement) formElement.scrollIntoView({ behavior: "smooth" });
                      }}
                      className={`btn-gold w-full py-2.5 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition-transform ${
                        car.isAvailable === false
                          ? "opacity-50 cursor-not-allowed bg-slate-300 text-slate-600"
                          : "cursor-pointer hover:scale-105"
                      }`}
                    >
                      <span>{car.isAvailable === false ? "Currently Unavailable" : "Book This Vehicle"}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </AnimateIn>
            ))
          )}
        </div>

        {/* 3. Cab Inquiry Form */}
        <SlideUp delay={150}>
          <div id="cab-booking-form" className="max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-100">
            <div className="text-center space-y-2 mb-8">
              <span className="text-amber-500 font-heading font-extrabold text-xs uppercase tracking-widest">
                INSTANT FARE ESTIMATE
              </span>
              <h3 className="font-heading font-black text-2xl sm:text-3xl text-slate-900">
                Cab Inquiry & Booking Form
              </h3>
              <p className="text-slate-500 text-xs sm:text-sm">
                Tell us your route and vehicle choice to receive confirmed driver details and fixed quotes.
              </p>
            </div>

          {/* Trip Type Selector */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-8">
            {[
              { id: "outstation-round", label: "Outstation Round-Trip" },
              { id: "outstation-oneway", label: "One-Way Drop" },
              { id: "local", label: "Local Hourly Rental" },
              { id: "airport", label: "Airport Transfer" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTripType(t.id)}
                className={`py-2 px-3 rounded-full text-xs font-bold transition-all cursor-pointer text-center ${
                  tripType === t.id
                    ? "bg-slate-900 text-amber-400 shadow-md"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {t.label}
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
            {/* Route Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-amber-500" />
                  <span>Pickup Location / City *</span>
                </label>
                <input
                  type="text"
                  required
                  value={pickupCity}
                  onChange={(e) => setPickupCity(e.target.value)}
                  placeholder="e.g. Delhi Airport, Terminal 3"
                  suppressHydrationWarning
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-amber-500" />
                  <span>Destination / Drop City *</span>
                </label>
                <input
                  type="text"
                  required
                  value={dropCity}
                  onChange={(e) => setDropCity(e.target.value)}
                  placeholder="e.g. Agra / Jaipur / Manali"
                  suppressHydrationWarning
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            {/* Date, Time & Car Selection */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-amber-500" />
                  <span>Pickup Date *</span>
                </label>
                <input
                  type="date"
                  required
                  value={pickupDate}
                  min={minDate || undefined}
                  max={maxDate || undefined}
                  onChange={(e) => {
                    setPickupDate(e.target.value);
                    if (submitError) setSubmitError("");
                  }}
                  onBlur={() => {
                    if (pickupDate) {
                      const parts = pickupDate.split("-");
                      if (parts.length === 3) {
                        const y = parseInt(parts[0], 10);
                        const currY = new Date().getFullYear();
                        if (isNaN(y) || y < currY) {
                          parts[0] = String(currY);
                          setPickupDate(parts.join("-"));
                        } else if (y > currY + 5) {
                          parts[0] = String(currY + 5);
                          setPickupDate(parts.join("-"));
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
                  <Clock className="w-3.5 h-3.5 text-amber-500" />
                  <span>Pickup Time *</span>
                </label>
                <input
                  type="time"
                  required
                  value={pickupTime}
                  onChange={(e) => setPickupTime(e.target.value)}
                  suppressHydrationWarning
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                  <Car className="w-3.5 h-3.5 text-amber-500" />
                  <span>Select Car Type *</span>
                </label>
                <select
                  value={selectedCar}
                  onChange={(e) => setSelectedCar(e.target.value)}
                  suppressHydrationWarning
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-amber-500"
                >
                  {displayFleet.map((car) => (
                    <option key={car.id} value={car.name}>
                      {car.name} ({car.seats})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Passenger Info */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-100">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Full Name *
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
                  Mobile / WhatsApp Number *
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
                  Email Address
                </label>
                <input
                  type="email"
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
                Special Instructions (Sightseeing stops, extra luggage, pet friendly, etc.)
              </label>
              <textarea
                rows={2}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Optional notes or stops along the highway..."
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
                  <span>Submitting Cab Request...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Confirm & Send Cab Booking Inquiry</span>
                </>
              )}
            </button>
          </form>

          {submitted && (
            <div className="mt-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-3 text-emerald-800">
              <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
              <div>
                <h4 className="font-bold text-sm">Cab Booking Request Sent!</h4>
                <p className="text-xs text-emerald-700 mt-0.5">
                  We have received your cab request for {submittedCabData?.selectedCar || "selected cab"}. Driver assignment details will be shared on {submittedCabData?.phone || "your phone"} shortly.
                </p>
              </div>
            </div>
          )}
        </div>
      </SlideUp>
    </section>

    {/* Gallery Photos Modal */}
    {activeGalleryCar && (
      <div
        onClick={() => setActiveGalleryCar(null)}
        className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-3xl max-w-2xl w-full p-6 space-y-4 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h4 className="font-heading font-black text-slate-900 text-base">
                {activeGalleryCar.name} Photos
              </h4>
              <p className="text-xs text-slate-500">{activeGalleryCar.tag} Vehicle Gallery</p>
            </div>
            <button
              type="button"
              onClick={() => setActiveGalleryCar(null)}
              className="p-1 rounded-full text-slate-400 hover:text-slate-800 hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[60vh] overflow-y-auto p-1">
            {[activeGalleryCar.image, ...(activeGalleryCar.gallery || [])].filter(Boolean).map((imgUrl, idx) => (
              <div
                key={idx}
                className="aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200"
              >
                <img
                  src={imgUrl}
                  alt={`${activeGalleryCar.name} view ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    )}
    </div>
  );
}

