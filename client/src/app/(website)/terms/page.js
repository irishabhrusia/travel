import React from "react";
import Link from "next/link";
import { FileText, ArrowLeft, Mail, Phone } from "lucide-react";

export const metadata = {
  title: "Terms & Conditions | YTC - YouGo Travel Company",
  description:
    "Review the Terms and Conditions for booking tours, cabs, and holiday packages with YTC (YouGo Travel Company).",
};

export default function TermsAndConditionsPage() {
  return (
    <div className="bg-slate-50 min-h-screen py-12 md:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Breadcrumb */}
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
            <FileText className="w-3.5 h-3.5" />
            Booking Agreement
          </div>
          <h1 className="text-3xl md:text-4xl font-heading font-black text-slate-900 tracking-tight">
            Terms &amp; Conditions
          </h1>
          <p className="text-xs text-slate-500">
            Last Updated: January 2026 • Effective Date: January 1, 2026
          </p>
        </div>

        {/* Policy Content Card */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs space-y-8 text-slate-700 text-sm leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-lg font-heading font-bold text-slate-900">
              1. Introduction &amp; Acceptance
            </h2>
            <p>
              Welcome to <strong>YTC (YouGo Travel Company)</strong>. By using our
              website, submitting travel inquiries, or booking any domestic tours,
              international holidays, or cab rentals through YTC, you agree to comply
              with and be bound by the following Terms and Conditions.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-heading font-bold text-slate-900">
              2. Booking &amp; Payment Terms
            </h2>
            <ul className="list-disc pl-5 space-y-1 text-slate-600">
              <li>
                All prices quoted on the website and brochures are in Indian Rupees (INR
                ₹) and are subject to availability at the time of final confirmation.
              </li>
              <li>
                An advance deposit is required to confirm hotel reservations, flight
                tickets, and private cab allocations.
              </li>
              <li>
                Balance payments must be cleared before commencement of the trip or as
                agreed in your itinerary contract.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-heading font-bold text-slate-900">
              3. Cancellation &amp; Refund Policy
            </h2>
            <p>
              We understand that plans can change. Cancellations are subject to the
              following standard schedule:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-slate-600">
              <li>
                <strong>30+ days before travel:</strong> Full refund minus minimal
                administrative processing charges.
              </li>
              <li>
                <strong>15–29 days before travel:</strong> 50% refund of the total package
                value (subject to hotel/airline retention policies).
              </li>
              <li>
                <strong>Under 14 days before travel:</strong> Non-refundable due to
                strict non-cancellable partner hotel bookings.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-heading font-bold text-slate-900">
              4. Cabs &amp; Fleet Rentals
            </h2>
            <p>
              Cab rates are calculated based on agreed roundtrip kilometers, state
              permits, and toll charges. Night driver allowances and parking charges
              apply as indicated in your booking confirmation.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-heading font-bold text-slate-900">
              5. Force Majeure
            </h2>
            <p>
              YTC shall not be held liable for any failure or delay in performance
              resulting from acts of God, adverse weather conditions, landslides, road
              closures, airline rescheduling, government advisories, or other unforeseen
              events beyond our reasonable control.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-heading font-bold text-slate-900">
              6. Get in Touch
            </h2>
            <p>
              For any clarification regarding our terms or package agreements, please
              contact our support desk:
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

