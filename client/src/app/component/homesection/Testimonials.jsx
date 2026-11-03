"use client";

import React, { useState, useEffect } from "react";
import { Sparkles } from "lucide-react";
import ScrollReveal from "../common/ScrollReveal";
import VideoReviewCard from "./VideoReviewCard";
import VideoModal from "./VideoModal";
import { getActiveVideoReviews } from "@/data/videoReviews";
import { parseYouTubeVideo } from "@/lib/youtube";
import { getPublicVideoReviews } from "@/lib/api";

/**
 * Real Stories. Happy Travelers (Video Testimonials Section)
 * Features authentic YouTube video reviews from travelers, dynamically fetched from the API.
 * Responsive: 4-column desktop grid, 2-column tablet, horizontal swipe carousel on mobile.
 */
export default function Testimonials() {
  const [selectedReview, setSelectedReview] = useState(null);
  const [selectedYoutubeInfo, setSelectedYoutubeInfo] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadReviews() {
      try {
        const res = await getPublicVideoReviews();
        if (isMounted) {
          if (res?.success && Array.isArray(res?.data?.reviews)) {
            // Keep only items with valid YouTube URLs
            const valid = res.data.reviews.filter((rev) =>
              Boolean(parseYouTubeVideo(rev.youtubeUrl))
            );
            setReviews(valid);
          } else {
            // Fallback to static data with isVerified: false
            const fallback = getActiveVideoReviews().map((item) => ({
              ...item,
              isVerified: false,
            }));
            setReviews(fallback);
          }
          setLoaded(true);
        }
      } catch (err) {
        // Fallback: if API fails, use existing static data but with isVerified: false
        if (isMounted) {
          const fallback = getActiveVideoReviews().map((item) => ({
            ...item,
            isVerified: false,
          }));
          setReviews(fallback);
          setLoaded(true);
        }
      }
    }

    loadReviews();

    return () => {
      isMounted = false;
    };
  }, []);

  // Hide the whole section if loaded and there are no active reviews
  if (loaded && (!reviews || reviews.length === 0)) {
    return null;
  }

  // Pre-hydration / initial load fallback placeholder
  const displayReviews = reviews.length > 0 ? reviews : getActiveVideoReviews().map((item) => ({
    ...item,
    isVerified: false,
  }));

  const handlePlayVideo = (review, youtubeInfo) => {
    setSelectedReview(review);
    setSelectedYoutubeInfo(youtubeInfo);
  };

  const handleCloseModal = () => {
    setSelectedReview(null);
    setSelectedYoutubeInfo(null);
  };

  return (
    <section id="reviews" className="py-20 bg-[#faf7f2] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <ScrollReveal animation="slide-up">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="text-amber-500 font-heading font-extrabold text-xs sm:text-sm tracking-widest uppercase flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 fill-amber-500" />
                <span>TRUSTED BY TRAVELERS</span>
              </span>

              <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-slate-900 tracking-tight leading-tight">
                REAL STORIES. HAPPY TRAVELERS.
              </h2>

              <p className="text-amber-600 font-semibold text-xs sm:text-sm flex items-center gap-1.5 font-heading">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                <span>Watch what our travelers say</span>
              </p>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Hear from our amazing customers who turned their travel dreams into reality.
              </p>
            </div>

            {/* Traveler Trust Badge on Right */}
            <div className="self-start md:self-end">
              <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm text-xs text-slate-700 font-bold">
                <span className="text-amber-500 text-sm">★ 4.9/5</span>
                <span className="text-slate-300">•</span>
                <span>Verified Traveler Stories</span>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Video Cards: 4 columns on large desktop, 2 on tablet, horizontal swipe carousel on mobile */}
        <div className="relative">
          <div className="flex overflow-x-auto pb-4 pt-1 gap-4 snap-x snap-mandatory sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-6 sm:overflow-visible sm:pb-0">
            {displayReviews.map((review, idx) => (
              <ScrollReveal
                key={review.id || review._id || idx}
                animation="slide-up"
                delay={idx * 100}
                className="h-full"
              >
                <VideoReviewCard
                  review={review}
                  onPlay={handlePlayVideo}
                />
              </ScrollReveal>
            ))}
          </div>

          {/* Mobile Swipe Hint */}
          <p className="sm:hidden text-center text-[11px] text-slate-400 font-medium pt-2 flex items-center justify-center gap-1">
            <span>Swipe to explore more traveler videos →</span>
          </p>
        </div>
      </div>

      {/* Lazy YouTube Video Modal (Mounted ONLY when user clicks play) */}
      <VideoModal
        isOpen={Boolean(selectedReview && selectedYoutubeInfo)}
        review={selectedReview}
        youtubeInfo={selectedYoutubeInfo}
        onClose={handleCloseModal}
      />
    </section>
  );
}
