"use client";

import React, { useEffect, useRef } from "react";
import { X, Star, MapPin, ShieldCheck } from "lucide-react";
import { getYouTubeEmbedUrl } from "@/lib/youtube";

/**
 * Reusable YouTube Video Review Modal
 *
 * - Lazy iframe initialization: loaded into DOM ONLY when opened
 * - Immediate destruction on close: stops audio/video playback
 * - Privacy-friendly youtube-nocookie.com embed with autoplay
 * - Background scroll lock, focus trap, and Escape key listener
 * - Auto-detects YouTube Shorts for vertical presentation
 */
export default function VideoModal({ isOpen, review, youtubeInfo, onClose }) {
  const modalRef = useRef(null);
  const closeBtnRef = useRef(null);

  // Keyboard navigation & Focus management
  useEffect(() => {
    if (!isOpen) return;

    // Save previous active element to restore focus on close
    const previouslyFocused = document.activeElement;

    // Focus close button initially
    if (closeBtnRef.current) {
      closeBtnRef.current.focus();
    }

    // Scroll Lock
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Escape listener & Focus Trap
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      // Simple focus trap
      if (e.key === "Tab" && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement?.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement?.focus();
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
      // Return focus to the element that was focused before modal opened
      if (previouslyFocused && typeof previouslyFocused.focus === "function") {
        previouslyFocused.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen || !review || !youtubeInfo) return null;

  const isShort = Boolean(youtubeInfo?.isShort);
  const isInstagram = youtubeInfo?.platform === "instagram";
  const embedUrl = youtubeInfo?.embedUrl || getYouTubeEmbedUrl(youtubeInfo?.videoId, true);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      className="fixed inset-0 z-60 bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 md:p-6 select-none animate-in fade-in duration-200"
      onClick={onClose}
    >
      {/* Modal Dialog Card */}
      <div
        ref={modalRef}
        onClick={(e) => e.stopPropagation()}
        className={`relative bg-slate-950 border border-white/15 rounded-3xl shadow-2xl overflow-hidden flex flex-col justify-between ${
          isShort
            ? "w-[90vw] max-w-sm max-h-[90vh]"
            : "w-[92vw] max-w-[900px] max-h-[92vh]"
        }`}
      >
        {/* Top Header Bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-white/10 bg-slate-900/80 backdrop-blur-md">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                isInstagram
                  ? "bg-gradient-to-r from-purple-500 to-pink-500"
                  : "bg-red-500"
              } animate-pulse shrink-0`}
            />
            <span
              id="video-modal-title"
              className="font-heading font-black text-xs sm:text-sm text-white truncate"
            >
              Travel Experience • {review.customerName}
            </span>
            {isInstagram ? (
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ml-1">
                Reel
              </span>
            ) : isShort ? (
              <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ml-1">
                Shorts
              </span>
            ) : null}
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0 ml-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
            title="Close video (Esc)"
            aria-label="Close video"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Canvas Container (16:9 for regular, 9:16 for Shorts/Reels) */}
        <div
          className={`relative w-full bg-black flex items-center justify-center ${
            isShort ? "aspect-[9/16] max-h-[70vh]" : "aspect-video"
          }`}
        >
          {youtubeInfo?.platform === "direct" ? (
            <video
              src={embedUrl}
              controls
              autoPlay
              className="w-full h-full object-contain bg-black"
            />
          ) : (
            <iframe
              src={embedUrl}
              title={`${review.customerName}'s travel video review`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="w-full h-full border-0"
            />
          )}
        </div>

        {/* Customer & Trip Details Footer */}
        <div className="p-4 sm:p-5 bg-slate-900/90 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-white">
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2">
              <h4 className="font-heading font-black text-base sm:text-lg text-white truncate">
                {review.customerName}
              </h4>
              <span className="inline-flex items-center gap-1 bg-amber-400/15 border border-amber-400/30 text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0">
                <ShieldCheck className="w-3 h-3 text-amber-400" />
                Verified
              </span>
            </div>

            <p className="text-xs text-white/80 flex items-center gap-1.5 truncate">
              <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>
                {review.city} • <strong className="text-amber-300 font-semibold">{review.tripName}</strong>
              </span>
            </p>

            {review.caption && (
              <p className="text-white/60 text-[11px] italic pt-0.5 line-clamp-1">
                &ldquo;{review.caption}&rdquo;
              </p>
            )}
          </div>

          {/* Star Rating on right */}
          {typeof review.rating === "number" && review.rating > 0 && (
            <div className="flex items-center gap-1 text-amber-400 shrink-0 self-start sm:self-auto">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < review.rating ? "fill-amber-400 text-amber-400" : "text-white/20"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

