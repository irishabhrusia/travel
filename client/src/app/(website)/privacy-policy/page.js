import React from "react";
import Link from "next/link";
import { ShieldCheck, ArrowLeft, Mail, Phone } from "lucide-react";

export const metadata = {
  title: "Privacy Policy | YTC - YouGo Travel Company",
  description:
    "Learn about how YTC (YouGo Travel Company) collects, protects, and handles your personal information when booking travel packages.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-slate-50 min-h-screen py-12 md:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Breadcrumb / Back button */}
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>

        {/* Page Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-700 text-xs font-bold border border-amber-300/40">
            <ShieldCheck className="w-3.5 h-3.5" />
            Official Policy
          </div>
          <h1 className="text-3xl md:text-4xl font-heading font-black text-slate-900 tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-xs text-slate-500">
            Last Updated: January 2026 • Effective Date: January 1, 2026
          </p>
        </div>

        {/* Policy Content Card */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs space-y-8 text-slate-700 text-sm leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-lg font-heading font-bold text-slate-900">
              1. Information We Collect
            </h2>
            <p>
              At <strong>YTC (YouGo Travel Company)</strong>, we collect information
              that you provide directly to us when you submit an inquiry, request a
              custom itinerary, book a cab, or subscribe to our newsletter. This may
              include:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-slate-600">
              <li>Full Name and contact details (phone number, email address).</li>
              <li>Travel preferences, destination interests, dates, and group size.</li>
              <li>Pick-up locations and flight details for airport cab bookings.</li>
              <li>Any special requests or notes you share for your journey.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-heading font-bold text-slate-900">
              2. How We Use Your Information
            </h2>
            <p>
              Your personal information is used strictly to provide you with the best
              travel experience possible:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-slate-600">
              <li>To prepare personalized holiday quotations and itinerary plans.</li>
              <li>To confirm cab bookings, hotel stays, and tour arrangements.</li>
              <li>
                To communicate with you via WhatsApp, phone, or email regarding your
                trip.
              </li>
              <li>To send promotional updates only if you have opted in to our newsletter.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-heading font-bold text-slate-900">
              3. Data Protection &amp; Confidentiality
            </h2>
            <p>
              We implement industry-standard administrative and technical safeguards to
              protect your personal data against unauthorized access, loss, or misuse.
              We <strong>never</strong> sell, rent, or trade your personal information
              to third-party marketing companies.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-heading font-bold text-slate-900">
              4. Cookies &amp; Tracking
            </h2>
            <p>
              Our website uses essential session cookies to remember user preferences and
              ensure secure administrative logins. We do not use intrusive tracking
              cookies.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-heading font-bold text-slate-900">
              5. Contact Us Regarding Your Privacy
            </h2>
            <p>
              If you have any questions, concerns, or requests regarding this Privacy
              Policy or your personal data, feel free to reach out to our team:
            </p>
            <div className="pt-2 flex flex-col sm:flex-row gap-4 text-xs font-semibold">
              <a
                href="mailto:contact@yougotravel.com"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors"
              >
                <Mail className="w-4 h-4 text-amber-500" />
                contact@yougotravel.com
              </a>
              <a
                href="tel:+919876543210"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors"
              >
                <Phone className="w-4 h-4 text-amber-500" />
                +91 98765 43210
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

