"use client";

import React from "react";
import { Eye, Sparkles } from "lucide-react";

/**
 * Live Card Preview Container
 * Displays small public components (Tour card, Cab card, Hotel/Flight card, Video review card)
 * at their natural 100% desktop size without any device-width switch.
 * Intercepts link navigations and form submissions to keep admin editing safe.
 */
export default function PreviewPane({
  children,
  title = "Live Card Preview",
  viewMode = null,
  onViewModeChange = null,
  viewModeOptions = [],
  className = "",
  hasChanges = false,
}) {
  // Intercept and prevent link navigations and button submits inside preview
  const handleBlockActions = (e) => {
    const el = e.target.closest("a, button, form, input, select, textarea");
    if (el) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  return (
    <div
      className={`flex flex-col bg-slate-100/70 border border-slate-200/90 rounded-3xl overflow-hidden shadow-xs ${className}`}
    >
      {/* Top Preview Controls Bar */}
      <div className="bg-white px-4 py-3 border-b border-slate-200/80 flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-bold text-slate-800 tracking-tight flex items-center gap-1.5">
            <Eye className="w-3.5 h-3.5 text-slate-500" />
            <span>{title}</span>
          </span>

          {hasChanges ? (
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-300 flex items-center gap-1 shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
              <span>Unsaved changes</span>
            </span>
          ) : (
            <span className="px-1.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 font-extrabold text-[9px] uppercase tracking-wider border border-emerald-200">
              Live Sync
            </span>
          )}
        </div>

        {/* Optional View Switcher (e.g. Card View vs Popup View) */}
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
      </div>

      {/* Frame Body where the public card component renders at natural size */}
      <div
        className="flex-1 overflow-y-auto p-4 sm:p-6 flex justify-center items-start"
        onClickCapture={handleBlockActions}
        onSubmitCapture={handleBlockActions}
      >
        <div className="w-full flex justify-center">{children}</div>
      </div>

      {/* Safety Notice Footer */}
      <div className="bg-slate-50 px-4 py-2 border-t border-slate-200/70 text-center text-[10px] text-slate-400 font-medium">
        Live card preview simulates the traveler experience in real-time. Form mutations are disabled.
      </div>
    </div>
  );
}
