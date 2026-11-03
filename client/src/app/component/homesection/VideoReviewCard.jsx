"use client";

import React, { useState } from "react";
import { Play, Star, MapPin, ShieldCheck } from "lucide-react";
import { parseYouTubeVideo } from "@/lib/youtube";

/**
 * Reusable Full-Bleed Video Review Card (Stories / Shorts / Reels Format)
 * Every card spans the complete vertical 9:16 aspect ratio with edge-to-edge
 * imagery, centered play button, and bottom-overlaid traveler details.
 *
 * @param {Object} props
 * @param {import('@/data/videoReviews').VideoReview} props.review
 * @param {Function} props.onPlay
 * @param {React.Ref} [props.buttonRef]
 */
export default function VideoReviewCard({ review, onPlay, buttonRef }) {
  const [imgSrc, setImgSrc] = useState(null);
  const info = parseYouTubeVideo(review?.youtubeUrl);

  // If the YouTube URL is invalid, safely skip without breaking the page
  if (!info || !review) return null;

  const currentThumbnail = review.coverImage || review.customThumbnail || imgSrc || info.thumbnailUrl;

  const handleImageError = () => {
    if (imgSrc !== info.fallbackThumbnailUrl) {
      setImgSrc(info.fallbackThumbnailUrl);
    }
  };

  return (
    <div className="h-full snap-center shrink-0 w-[270px] sm:w-auto">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => onPlay(review, info)}
        className="group relative w-full aspect-[9/15] sm:aspect-[9/16] text-left rounded-3xl overflow-hidden bg-slate-900 border border-slate-200/80 hover:border-amber-400 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between cursor-pointer focus:outline-none focus:ring-4 focus:ring-amber-400/50 select-none"
        aria-label={`Play travel video review by ${review.customerName} for ${review.tripName}`}
      >
        {/* Full-Bleed Background Thumbnail */}
        <img
          src={currentThumbnail}
          alt={`${review.customerName}'s trip to ${review.city}`}
          loading="lazy"
          onError={handleImageError}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />

        {/* Full Vertical Dark Gradient Overlay (Readability for text & badges) */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/45 to-black/35 group-hover:via-slate-950/30 transition-colors" />

        {/* Top Badges Bar */}
        <div className="relative p-4 sm:p-5 flex items-center justify-between gap-2 z-10">
          {Boolean(review.isVerified) ? (
            <span className="bg-black/60 backdrop-blur-md text-amber-300 border border-white/15 text-[10px] font-heading font-black tracking-wider uppercase px-2.5 py-1 rounded-full flex items-center gap-1 shadow-md">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
              <span>VERIFIED TRAVELER</span>
            </span>
          ) : <span />}

          {info.platform === "instagram" ? (
            <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 text-white font-heading font-black text-[10px] px-2.5 py-0.5 rounded-full shadow-md tracking-wider uppercase">
              REEL
            </span>
          ) : info.isShort ? (
            <span className="bg-red-600 text-white font-heading font-black text-[10px] px-2.5 py-0.5 rounded-full shadow-md tracking-wider uppercase">
              SHORTS
            </span>
          ) : null}
        </div>

        {/* Centered Circular Play Button */}
        <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-black/55 backdrop-blur-md border border-white/40 flex items-center justify-center text-white shadow-2xl group-hover:scale-115 group-hover:bg-amber-400 group-hover:text-slate-950 group-hover:border-amber-300 transition-all duration-300">
            <Play className="w-6 h-6 fill-current ml-1" />
          </div>
        </div>

        {/* Bottom Overlaid Information */}
        <div className="relative p-4 sm:p-5 text-white z-10 space-y-1.5">
          {/* Star Rating */}
          {typeof review.rating === "number" && review.rating > 0 && (
            <div
              className="flex items-center gap-1 text-amber-400 mb-1"
              aria-label={`Rating: ${review.rating} out of 5 stars`}
            >
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 ${
                    i < review.rating ? "fill-amber-400 text-amber-400" : "text-white/30"
                  }`}
                />
              ))}
            </div>
          )}

          {/* Customer Name */}
          <h3 className="font-heading font-black text-lg sm:text-xl text-white group-hover:text-amber-300 transition-colors drop-shadow leading-tight truncate">
            {review.customerName}
          </h3>

          {/* City • Trip Name */}
          <p className="text-white/90 text-xs truncate flex items-center gap-1 font-semibold">
            <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>
              {review.city} • <strong className="text-amber-300 font-bold">{review.tripName}</strong>
            </span>
          </p>

          {/* Customer Highlight Quote */}
          {(review.quote || review.caption) && (
            <p className="text-white/75 text-xs line-clamp-2 italic pt-1 leading-relaxed font-normal">
              &ldquo;{review.quote || review.caption}&rdquo;
            </p>
          )}
        </div>
      </button>
    </div>
  );
}
