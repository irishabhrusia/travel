"use client";

import React, { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, MessageSquare, Headphones, Loader2, AlertCircle } from "lucide-react";
import WhatsAppIcon from "@/app/component/common/WhatsAppIcon";
import { useSettings } from "@/context/SettingsContext";
import { AnimateIn, SlideUp, SlideLeft, SlideRight, StaggerContainer } from "@/app/component/animations";
import { submitInquiry } from "@/lib/api";
import PhoneInputWithCountry from "@/app/component/common/PhoneInputWithCountry";
import { validatePhoneNumber } from "@/lib/phoneValidation";

export default function ContactPage() {
  const { settings, getWhatsAppLink } = useSettings();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [phoneTouched, setPhoneTouched] = useState(false);
  const [subject, setSubject] = useState("Tour Package Inquiry");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");
    setPhoneTouched(true);

    const phoneVal = validatePhoneNumber(phone, countryCode);
    if (!phoneVal.isValid) {
      setSubmitError(phoneVal.error || "Please enter a valid phone number.");
      return;
    }

    setIsSubmitting(true);

    try {
      await submitInquiry({
        name: fullName,
        phone: phoneVal.fullPhone,
        email,
        message: `${subject}: ${message}`,
        source: "contact",
        website_url: honeypot,
      });

      setSubmittedData({
        fullName,
        phone: phoneVal.fullPhone,
        email,
        subject,
        message,
      });

      // Clear all form fields
      setFullName("");
      setPhone("");
      setCountryCode("+91");
      setPhoneTouched(false);
      setEmail("");
      setSubject("Custom Tour Package");
      setMessage("");
      setHoneypot("");

      setSubmitted(true);
    } catch (err) {
      setSubmitError(err.message || "Failed to send message. Please try again or chat with us on WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactCards = [
    {
      icon: <WhatsAppIcon className="w-6 h-6 text-[#25D366] fill-current" />,
      title: "Chat on WhatsApp",
      content: (
        <a
          href={getWhatsAppLink("Hi YTC, I have an inquiry")}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#25D366] hover:underline font-bold inline-flex items-center gap-1.5"
          aria-label="Chat on WhatsApp"
        >
          <span>{settings.whatsappNumber}</span>
          <span className="text-[10px] font-semibold bg-[#25D366]/15 text-[#1b9a4a] px-2 py-0.5 rounded-full">
            Online
          </span>
        </a>
      ),
      sub: "Instant reply 24/7 on WhatsApp",
      cta: (
        <a
          href={getWhatsAppLink("Hi YTC, I have an inquiry")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#25D366] hover:text-[#1caa51] mt-1"
        >
          <span>Start WhatsApp Chat</span>
          <span>➔</span>
        </a>
      ),
    },
    {
      icon: <Phone className="w-6 h-6 text-amber-500" />,
      title: "Phone Support",
      content: (
        <a
          href={`tel:${(settings.phone || "").replace(/[^0-9+]/g, "")}`}
          className="text-slate-800 hover:text-amber-600 font-bold block"
        >
          {settings.phone}
        </a>
      ),
      sub: "Mon - Sat: 9:00 AM - 9:00 PM",
    },
    {
      icon: <Mail className="w-6 h-6 text-amber-500" />,
      title: "Email Support",
      content: (
        <a
          href={`mailto:${settings.email}`}
          className="text-slate-800 hover:text-amber-600 font-bold block break-all"
        >
          {settings.email}
        </a>
      ),
      sub: "Response within 2-4 hours",
    },
    {
      icon: <MapPin className="w-6 h-6 text-amber-500" />,
      title: "Head Office",
      content: (
        <p className="text-slate-700 font-medium leading-relaxed">
          {settings.address}
        </p>
      ),
      sub: "Mon - Sat: 9:30 AM - 7:30 PM",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* 1. Header Hero */}
      <section className="relative pt-36 pb-20 bg-[#07192b] text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=2400&q=80"
            alt="Travel contact background"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-4">
          <SlideUp delay={100}>
            <span className="text-amber-400 font-heading font-extrabold text-xs sm:text-sm tracking-widest uppercase inline-block">
              WE ARE HERE FOR YOU
            </span>
          </SlideUp>
          <SlideUp delay={200}>
            <h1 className="font-heading font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight uppercase">
              CONTACT US
            </h1>
          </SlideUp>
          <SlideUp delay={300}>
            <p className="text-white/80 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              Have questions about a holiday package, flight booking, or outstation cab? Reach out to our travel specialists anytime.
            </p>
          </SlideUp>
        </div>
      </section>

      {/* 2. Contact Cards Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactCards.map((c, i) => (
            <AnimateIn
              key={i}
              type="slide-up"
              delay={i * 80}
              className="h-full"
            >
              <div
                className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all space-y-3 h-full flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center mb-3">
                    {c.icon}
                  </div>
                  <h3 className="font-heading font-bold text-base text-slate-900 mb-1">{c.title}</h3>
                  <div className="text-xs sm:text-sm text-slate-700 font-medium">
                    {c.content ? (
                      c.content
                    ) : (
                      <>
                        <p>{c.line1}</p>
                        <p>{c.line2}</p>
                      </>
                    )}
                  </div>
                </div>
                <div>
                  <p className="text-[11px] text-slate-400">{c.sub}</p>
                  {c.cta}
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>

        {/* 3. Send Message / Trip Inquiry Form */}
        <SlideUp delay={150}>
          <div className="max-w-3xl mx-auto bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-100">
            <div className="text-center space-y-2 mb-8">
              <span className="text-amber-500 font-heading font-extrabold text-xs uppercase tracking-widest">
                GET IN TOUCH
              </span>
              <h2 className="font-heading font-black text-2xl sm:text-3xl text-slate-900">
                Send Us a Message
              </h2>
              <p className="text-slate-500 text-xs sm:text-sm">
                Our travel specialists will respond within 24 hours with custom quotes and full itinerary details.
              </p>
            </div>

          <form onSubmit={handleSubmit} className="space-y-4" suppressHydrationWarning>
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Subject / Service Needed *
                </label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  suppressHydrationWarning
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-amber-500"
                >
                  <option value="Domestic Tour Package">Domestic Tour Package</option>
                  <option value="International Tour Package">International Tour Package</option>
                  <option value="Flight & Hotel Booking">Flight & Hotel Booking</option>
                  <option value="Outstation Cab Booking">Outstation Cab Booking</option>
                  <option value="Corporate / Group Tour">Corporate / Group Tour</option>
                  <option value="General Query">General Query</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Your Message / Travel Plans *
              </label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Where do you want to travel? What dates are you looking for? How many travelers?"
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
                  <span>Sending Message...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>

          {submitted && (
            <div className="mt-6 p-5 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-3 text-emerald-900">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                <div>
                  <h4 className="font-bold text-sm">Thank You for Reaching Out!</h4>
                  <p className="text-xs text-emerald-700 mt-0.5">
                    Your message has been received. Our team will get back to you at {submittedData?.email || submittedData?.phone || "your contact details"} shortly.
                  </p>
                </div>
              </div>
              <div className="pt-2 border-t border-emerald-200/60 flex flex-col sm:flex-row items-center justify-between gap-3">
                <span className="text-xs font-semibold text-emerald-800">
                  Need a faster response?
                </span>
                <a
                  href={getWhatsAppLink(
                    `Hi YTC, my name is ${submittedData?.fullName || "Traveler"}. I just sent an inquiry for ${submittedData?.subject || "Tour Package"}: ${submittedData?.message || "Please provide details."}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold shadow-sm transition-transform hover:scale-105"
                  aria-label="Chat on WhatsApp"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-current" />
                  <span>Chat on WhatsApp Now</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </SlideUp>
    </section>
  </div>
  );
}
