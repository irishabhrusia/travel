import React from "react";
import { SlideUp } from "@/app/component/animations";

export const metadata = {
  title: "Customer Reviews | Wild Wonders",
  description: "Read real stories and testimonials from happy travelers.",
};

export default function ReviewsPage() {
  return (
    <div className="pt-32 pb-24 min-h-[70vh] flex flex-col items-center justify-center bg-[#faf7f2] text-center px-4">
      <div className="max-w-2xl mx-auto space-y-3">
        <SlideUp delay={100}>
          <span className="text-amber-500 font-heading font-extrabold text-xs sm:text-sm tracking-widest uppercase inline-block">
            TESTIMONIALS
          </span>
        </SlideUp>
        <SlideUp delay={200}>
          <h1 className="font-heading font-black text-3xl sm:text-5xl text-slate-900 tracking-tight uppercase">
            Customer Reviews
          </h1>
        </SlideUp>
        <SlideUp delay={300}>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Hear from our amazing customers who turned their travel dreams into reality. Content for this page will be added here soon.
          </p>
        </SlideUp>
      </div>
    </div>
  );
}

