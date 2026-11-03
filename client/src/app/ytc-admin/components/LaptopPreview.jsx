"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import {
  Maximize2,
  Minimize2,
  X,
  Lock,
  Eye,
  Sparkles,
  Monitor,
  RefreshCw,
} from "lucide-react";

/**
 * LaptopPreview Component
 * - Pure CSS laptop chassis (bezel, webcam, browser chrome bar with 3 dots & URL, aluminum base)
 * - Renders content on a fixed 1440px virtual desktop canvas
 * - Scales down smoothly using CSS transform: scale() via ResizeObserver
 * - Native vertical scrolling inside the laptop screen with styled thin scrollbar
 * - Safe: intercepts and blocks any link navigation or form submissions
 * - Full Screen modal preview with ESC key support
 */
export default function LaptopPreview({
  children,
  title = "Desktop Website Preview",
  url = "https://yougotravel.com",
  hasChanges = false,
  statusBadge = null,
  viewMode = null,
  onViewModeChange = null,
  viewModeOptions = [],
  className = "",
  aspectRatio = "16/10",
}) {
  const frameRef = useRef(null);
  const contentRef = useRef(null);
  const scrollContainerRef = useRef(null);

  const fullscreenFrameRef = useRef(null);
  const fullscreenContentRef = useRef(null);

  const [scale, setScale] = useState(0.5);
  const [contentHeight, setContentHeight] = useState(900);

  const [mounted, setMounted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fullscreenScale, setFullscreenScale] = useState(0.85);
  const [fullscreenContentHeight, setFullscreenContentHeight] = useState(900);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Prevent background scroll when fullscreen preview is active
  useEffect(() => {
    if (isFullscreen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [isFullscreen]);

  // Measure and update scale for the embedded laptop screen
  const updateScale = useCallback(() => {
    if (frameRef.current) {
      const width = frameRef.current.clientWidth;
      if (width > 0) {
        setScale(width / 1440);
      }
    }
  }, []);

  // Measure content height inside 1440px canvas
  const updateContentHeight = useCallback(() => {
    if (contentRef.current) {
      const h = contentRef.current.scrollHeight || contentRef.current.offsetHeight || 900;
      if (h > 0) {
        setContentHeight(h);
      }
    }
  }, []);

  // Frame ResizeObserver (laptop width)
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    updateScale();
    const observer = new ResizeObserver(() => {
      updateScale();
    });
    observer.observe(frame);
    return () => observer.disconnect();
  }, [updateScale]);

  // Content ResizeObserver (content height changes as user types)
  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;

    updateContentHeight();
    const observer = new ResizeObserver(() => {
      updateContentHeight();
    });
    observer.observe(content);
    return () => observer.disconnect();
  }, [updateContentHeight, children]);

  // Measure and update scale for Fullscreen modal
  const updateFullscreenScale = useCallback(() => {
    if (fullscreenFrameRef.current) {
      const width = fullscreenFrameRef.current.clientWidth;
      if (width > 0) {
        setFullscreenScale(Math.min(width / 1440, 1));
      }
    }
  }, []);

  const updateFullscreenContentHeight = useCallback(() => {
    if (fullscreenContentRef.current) {
      const h = fullscreenContentRef.current.scrollHeight || fullscreenContentRef.current.offsetHeight || 900;
      if (h > 0) {
        setFullscreenContentHeight(h);
      }
    }
  }, []);

  useEffect(() => {
    if (!isFullscreen) return;

    const frame = fullscreenFrameRef.current;
    const content = fullscreenContentRef.current;

    updateFullscreenScale();
    updateFullscreenContentHeight();

    const frameObs = frame ? new ResizeObserver(updateFullscreenScale) : null;
    const contentObs = content ? new ResizeObserver(updateFullscreenContentHeight) : null;

    if (frame && frameObs) frameObs.observe(frame);
    if (content && contentObs) contentObs.observe(content);

    return () => {
      if (frameObs) frameObs.disconnect();
      if (contentObs) contentObs.disconnect();
    };
  }, [isFullscreen, updateFullscreenScale, updateFullscreenContentHeight, children]);

  // Close fullscreen on ESC key
  useEffect(() => {
    if (!isFullscreen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsFullscreen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isFullscreen]);

  // Safety: Prevent link clicks, form submissions, and external navigation
  const handleBlockActions = (e) => {
    const interactive = e.target.closest("a, button, form, input, select, textarea");
    if (interactive) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  return (
    <div className={`flex flex-col space-y-3 ${className}`}>
      {/* Top Header & Action Bar above the Laptop */}
      <div className="bg-white px-4 py-2.5 rounded-2xl border border-slate-200/90 shadow-2xs flex items-center justify-between gap-3 flex-wrap">
        {/* Title & Live Status */}
        <div className="flex items-center gap-2.5">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
          <span className="text-xs font-bold text-slate-800 tracking-tight flex items-center gap-1.5">
            <Eye className="w-3.5 h-3.5 text-slate-500" />
            <span>{title}</span>
          </span>

          {statusBadge ? (
            statusBadge
          ) : hasChanges ? (
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-300 flex items-center gap-1 shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
              <span>Unsaved changes</span>
            </span>
          ) : (
            <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 font-extrabold text-[9px] uppercase tracking-wider border border-emerald-200">
              Live Sync
            </span>
          )}
        </div>

        {/* View Switcher & Full Screen Action */}
        <div className="flex items-center gap-2">
          {/* Optional View Mode Options (e.g. Card vs Laptop) */}
          {viewModeOptions.length > 0 && onViewModeChange && (
            <div className="inline-flex items-center p-0.5 bg-slate-100 rounded-xl border border-slate-200">
              {viewModeOptions.map((opt) => {
                const isSelected = viewMode === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => onViewModeChange(opt.value)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                      isSelected
                        ? "bg-white text-slate-900 shadow-xs"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          )}

          {/* Full Screen Preview Button */}
          <button
            type="button"
            onClick={() => setIsFullscreen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-xs hover:scale-102 transition-all cursor-pointer"
            title="Open large full-screen preview (ESC to close)"
          >
            <Maximize2 className="w-3.5 h-3.5 text-amber-400" />
            <span>Full screen preview</span>
          </button>
        </div>
      </div>

      {/* Pure CSS Landscape Laptop Chassis */}
      <div className="relative mx-auto w-full select-none">
        {/* Laptop Lid / Screen Bezel */}
        <div className="bg-[#0f172a] p-2.5 sm:p-3 rounded-t-[20px] rounded-b-[4px] border border-slate-700/80 shadow-2xl relative">
          {/* Center Webcam Dot */}
          <div className="w-1.5 h-1.5 rounded-full bg-slate-950 border border-slate-700 mx-auto -mt-1 mb-1.5 flex items-center justify-center">
            <div className="w-0.5 h-0.5 rounded-full bg-emerald-400/80" />
          </div>

          {/* Screen Display Frame */}
          <div
            ref={frameRef}
            className="bg-slate-950 rounded-t-[10px] rounded-b-[4px] overflow-hidden border border-slate-800 flex flex-col shadow-inner aspect-[16/10] min-h-[380px] max-h-[560px] relative"
          >
            {/* In-Screen Browser Chrome Bar */}
            <div className="bg-[#1e293b] px-3 py-1.5 border-b border-slate-800 flex items-center justify-between gap-2 shrink-0 select-none">
              {/* 3 Window Control Dots */}
              <div className="flex items-center gap-1.5 shrink-0">
                <div className="w-2.5 h-2.5 rounded-full bg-[#ef4444] shadow-xs" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#f59e0b] shadow-xs" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#10b981] shadow-xs" />
              </div>

              {/* Address / URL Bar */}
              <div className="bg-[#0f172a] text-[10px] font-mono text-slate-300 px-3 py-0.5 rounded-md border border-slate-700/60 flex items-center gap-1.5 max-w-[280px] w-full justify-center truncate shadow-inner">
                <Lock className="w-2.5 h-2.5 text-emerald-400 shrink-0" />
                <span className="truncate">{url}</span>
              </div>

              {/* Resolution / Badge */}
              <div className="flex items-center gap-1.5 text-[9px] font-bold text-slate-400 font-mono shrink-0">
                <span className="hidden sm:inline">1440px</span>
                <span className="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 text-[8px] uppercase tracking-wider font-extrabold border border-emerald-500/20">
                  Scale {(scale * 100).toFixed(0)}%
                </span>
              </div>
            </div>

            {/* Vertical Scrollable Screen Content */}
            <div
              ref={scrollContainerRef}
              className="flex-1 overflow-y-auto overflow-x-hidden relative bg-white"
              style={{
                scrollbarWidth: "thin",
                scrollbarColor: "#94a3b8 #f1f5f9",
              }}
            >
              <div
                style={{
                  height: contentHeight > 0 ? contentHeight * scale : "auto",
                  position: "relative",
                  width: "100%",
                  overflow: "hidden",
                }}
              >
                <div
                  ref={contentRef}
                  style={{
                    width: "1440px",
                    transform: `scale(${scale})`,
                    transformOrigin: "top left",
                    position: "absolute",
                    top: 0,
                    left: 0,
                  }}
                  onClickCapture={handleBlockActions}
                  onSubmitCapture={handleBlockActions}
                >
                  {children}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Laptop Aluminum Base & Hinge */}
        <div className="relative">
          {/* Top Base Lip & Hinge Cutout */}
          <div className="h-3 bg-gradient-to-r from-slate-400 via-slate-200 to-slate-400 rounded-b-lg shadow-md relative flex justify-center items-start border-t border-slate-400/60">
            {/* Center Thumb Opening Notch */}
            <div className="w-16 h-1 bg-slate-500 rounded-b-sm shadow-inner" />
          </div>
          {/* Bottom Footplate Stand */}
          <div className="h-1.5 w-[102%] -ml-[1%] bg-gradient-to-r from-slate-500 via-slate-400 to-slate-500 rounded-b-xl shadow-xl" />
        </div>
      </div>

      {/* Safety Notice Footer */}
      <div className="text-center text-[11px] text-slate-400 font-medium">
        Live desktop laptop preview (1440px canvas). Form submissions and external navigations are disabled.
      </div>

      {/* Full Screen Preview Modal - Portaled to document.body at z-[99999] so it's never constrained or obscured */}
      {mounted &&
        isFullscreen &&
        createPortal(
          <div
            className="fixed inset-0 z-[99999] bg-slate-950/95 backdrop-blur-md flex flex-col p-3 sm:p-5 select-none"
            style={{ isolation: "isolate" }}
          >
            {/* Always-visible prominent floating exit button */}
            <button
              type="button"
              onClick={() => setIsFullscreen(false)}
              className="fixed top-4 right-6 z-[100000] flex items-center gap-2 px-5 py-2.5 rounded-full bg-rose-600 hover:bg-rose-500 active:scale-95 text-white font-extrabold text-xs shadow-2xl transition-all hover:scale-105 cursor-pointer border border-white/20 tracking-wide ring-4 ring-rose-500/20"
              title="Exit Full Screen Preview (Press ESC)"
            >
              <X className="w-4 h-4 stroke-[3]" />
              <span>Exit Fullscreen (ESC)</span>
            </button>

            {/* Modal Header */}
            <div className="max-w-[1500px] w-full mx-auto flex items-center justify-between pb-3 text-white pr-44 sm:pr-48">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                  <Monitor className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-heading font-black text-sm tracking-wide text-white truncate">
                    Full Screen Desktop Website Preview
                  </h3>
                  <p className="text-[11px] text-slate-400 truncate">
                    Standard 1440px virtual canvas • Scale {(fullscreenScale * 100).toFixed(0)}% • Press <kbd className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-amber-300 font-mono text-[10px]">ESC</kbd> or click Exit to return
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Display Frame */}
            <div
              ref={fullscreenFrameRef}
              className="flex-1 w-full max-w-[1500px] mx-auto bg-white rounded-2xl overflow-y-auto overflow-x-hidden shadow-2xl relative border border-white/10"
              style={{
                scrollbarWidth: "thin",
                scrollbarColor: "#94a3b8 #f1f5f9",
              }}
            >
              <div
                style={{
                  height:
                    fullscreenContentHeight > 0
                      ? fullscreenContentHeight * fullscreenScale
                      : "auto",
                  position: "relative",
                  width: "100%",
                  overflow: "hidden",
                }}
              >
                <div
                  ref={fullscreenContentRef}
                  style={{
                    width: "1440px",
                    transform: `scale(${fullscreenScale})`,
                    transformOrigin: "top left",
                    position: "absolute",
                    top: 0,
                    left: 0,
                  }}
                  onClickCapture={handleBlockActions}
                  onSubmitCapture={handleBlockActions}
                >
                  {children}
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}

