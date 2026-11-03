"use client";

import React, { useEffect } from "react";
import { AlertCircle, CheckCircle2, Globe, ArrowRight, X, Loader2, Sparkles } from "lucide-react";

/**
 * Publish & Update Confirmation Modal
 * Displays a clear list of what changed before any data goes live to travelers.
 */
export default function PublishConfirmModal({
  isOpen = false,
  isEdit = false,
  isAlreadyLive = false,
  diffResult = null,
  itemName = "item",
  saving = false,
  onConfirm,
  onCancel,
}) {
  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && !saving) onCancel?.();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, saving, onCancel]);

  if (!isOpen) return null;

  const isNew = diffResult?.isNew;
  const changes = diffResult?.changes || [];
  const newSummary = diffResult?.newSummary || [];

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
      {/* Blurred Backdrop */}
      <div
        onClick={saving ? undefined : onCancel}
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity animate-in fade-in duration-150"
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-7 shadow-2xl border border-slate-200 z-10 animate-in zoom-in-95 duration-150 space-y-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-center text-amber-600 shrink-0">
              <Globe className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-600">
                Confirm Publication
              </span>
              <h3 className="font-heading font-black text-lg sm:text-xl text-slate-900 tracking-tight leading-tight">
                {isAlreadyLive
                  ? "Update Live Website?"
                  : isNew
                  ? `Publish New ${itemName} Live?`
                  : `Publish ${itemName} Live?`}
              </h3>
            </div>
          </div>

          <button
            onClick={onCancel}
            disabled={saving}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          {isAlreadyLive
            ? "These changes will immediately update the live public website for all travelers."
            : "This item will become visible and searchable on the live public website."}
        </p>

        {/* What Changed Summary Box */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-slate-700 pb-2 border-b border-slate-200/80">
            <span>Summary of Changes</span>
            {isNew ? (
              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px]">
                Brand New Item
              </span>
            ) : (
              <span className="text-[11px] text-slate-500">
                {changes.length} field{changes.length === 1 ? "" : "s"} modified
              </span>
            )}
          </div>

          {isNew ? (
            <div className="space-y-2 text-xs">
              {newSummary.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center text-slate-700">
                  <span className="font-semibold text-slate-500">{item.label}:</span>
                  <span className="font-bold text-slate-900">{item.value}</span>
                </div>
              ))}
              <div className="pt-2 text-[11px] text-emerald-700 font-semibold flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Will be saved and set to Active (Live)</span>
              </div>
            </div>
          ) : changes.length === 0 ? (
            <div className="py-2 text-center text-xs text-slate-400 font-medium">
              No modifications detected.
            </div>
          ) : (
            <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1 text-xs">
              {changes.map((c, idx) => (
                <div
                  key={idx}
                  className={`p-2 rounded-xl border transition-colors ${
                    c.isMajor
                      ? "bg-amber-50/60 border-amber-200"
                      : "bg-white border-slate-200/80"
                  }`}
                >
                  <div className="flex items-center justify-between font-bold text-slate-800 text-[11px] mb-1">
                    <span>{c.label}</span>
                    {c.isMajor && (
                      <span className="text-[9px] uppercase tracking-wider text-amber-700 font-black">
                        Important
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 text-slate-600">
                    <span className="line-through text-slate-400 truncate max-w-[150px]">
                      {c.before}
                    </span>
                    <ArrowRight className="w-3 h-3 text-slate-400 shrink-0" />
                    <span className="font-bold text-slate-900 truncate max-w-[180px]">
                      {c.after}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onCancel}
            disabled={saving}
            className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={saving}
            className="btn-gold px-6 py-2.5 rounded-xl text-xs font-black shadow-md shadow-amber-500/25 flex items-center gap-2 cursor-pointer hover:scale-102 transition-transform disabled:opacity-50"
          >
            {saving ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Publishing Live...</span>
              </>
            ) : (
              <>
                <Globe className="w-3.5 h-3.5" />
                <span>{isAlreadyLive ? "Update Live Site" : "Yes, Publish Live"}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

