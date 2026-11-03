"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import ScrollReveal from "../common/ScrollReveal";
import { subscribeNewsletter } from "@/lib/api";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null); // { type: 'success' | 'error', message: string }

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    if (!cleanEmail || loading) return;

    try {
      setLoading(true);
      setFeedback(null);
      const res = await subscribeNewsletter({
        email: cleanEmail,
        source: "homepage-newsletter",
      });

      if (res?.success) {
        setFeedback({
          type: "success",
          message: res.message || "You're in! Welcome to the YTC journey.",
        });
        setEmail("");
      } else {
        setFeedback({
          type: "error",
          message: res?.message || "Could not subscribe. Please check your email and try again.",
        });
      }
    } catch (err) {
      setFeedback({
        type: "error",
        message: err?.message || "Unable to subscribe at this moment. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative py-20 w-full overflow-hidden">
      {/* Background with tropical villas & ocean */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=2400&q=85"
          alt="Overwater bungalows in tropical ocean"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#06182c]/80 backdrop-blur-[1px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Script Accent: Stay Inspired */}
          <div className="lg:col-span-3 text-center lg:text-left hidden lg:block">
            <ScrollReveal animation="slide-right">
              <div className="-rotate-6">
                <div className="animate-float-slow">
                  <span className="font-script text-4xl xl:text-5xl text-amber-300 font-bold block drop-shadow-md">
                    Stay <br /> Inspired ♡
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Center Card: Newsletter Box */}
          <div className="lg:col-span-6">
            <ScrollReveal animation="scale">
              <div className="glass-card-dark rounded-3xl p-6 sm:p-8 text-center shadow-2xl border border-white/20">
                <span className="text-amber-400 font-heading font-extrabold text-xs tracking-widest uppercase">
                  JOIN OUR NEWSLETTER
                </span>
                <h2 className="font-heading font-black text-2xl sm:text-3xl text-white tracking-tight mt-1 mb-2">
                  Get Exclusive Travel Deals
                </h2>
                <p className="text-white/70 text-xs sm:text-sm max-w-md mx-auto mb-6">
                  Be the first to know about new destinations, special offers and travel tips.
                </p>

                <form
                  onSubmit={handleSubmit}
                  suppressHydrationWarning
                  className="flex flex-col sm:flex-row items-center gap-2 max-w-md mx-auto"
                >
                  <input
                    type="email"
                    required
                    name="newsletter_email"
                    autoComplete="email"
                    value={email}
                    disabled={loading}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    suppressHydrationWarning
                    className="w-full bg-white rounded-full px-5 py-3 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none shadow-inner disabled:opacity-75"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    suppressHydrationWarning
                    className="btn-gold w-full sm:w-auto shrink-0 px-6 py-3 rounded-full text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-lg hover:scale-105 transition-transform cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Subscribing...</span>
                      </>
                    ) : (
                      <>
                        <span>Subscribe</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>

                {feedback && (
                  <div
                    className={`mt-3 text-xs flex items-center justify-center gap-1.5 font-medium px-4 py-2 rounded-xl backdrop-blur-sm ${
                      feedback.type === "success"
                        ? "text-emerald-300 bg-emerald-950/40 border border-emerald-500/20"
                        : "text-rose-300 bg-rose-950/40 border border-rose-500/20"
                    }`}
                  >
                    {feedback.type === "success" ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                    )}
                    <span>{feedback.message}</span>
                  </div>
                )}
              </div>
            </ScrollReveal>
          </div>

          {/* Right Script Accent: Travel More, Worry Less */}
          <div className="lg:col-span-3 text-center lg:text-right hidden lg:block">
            <ScrollReveal animation="slide-left">
              <div className="rotate-3">
                <div className="animate-float-reverse">
                  <span className="font-script text-4xl xl:text-5xl text-amber-300 font-bold block drop-shadow-md">
                    Travel More, <br /> Worry Less
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
