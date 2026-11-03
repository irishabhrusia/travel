import React from "react";
import Hero from "../component/homesection/Hero";
import PopularDestinations from "../component/homesection/PopularDestinations";
import TravelPackages from "../component/homesection/TravelPackages";
import WhyChooseUs from "../component/homesection/WhyChooseUs";
import PlanYourTrip from "../component/homesection/PlanYourTrip";
import Testimonials from "../component/homesection/Testimonials";
import Newsletter from "../component/homesection/Newsletter";

export default function Page() {
  return (
    <div className="flex flex-col w-full min-h-screen">
      {/* 1. Hero with Polaroids and Trust Badges */}
      <Hero />

      {/* 2. Popular Destinations (Top Places to Explore) */}
      <PopularDestinations />

      {/* 3. Travel Packages (Choose Your Perfect Getaway) */}
      <TravelPackages />

      {/* 4. Why Choose Us (Your Dreams, Our Priority) */}
      <WhyChooseUs />

      {/* 5. Plan Your Trip (Interactive Booking + Wooden Signpost) */}
      <PlanYourTrip />

      {/* 6. Testimonials (Real Stories. Happy Travelers.) */}
      <Testimonials />

      {/* 7. Newsletter Banner (Get Exclusive Travel Deals) */}
      <Newsletter />
    </div>
  );
}
