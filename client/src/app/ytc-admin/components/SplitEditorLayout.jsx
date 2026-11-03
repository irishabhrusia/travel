"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  Save,
  CheckCircle2,
  ExternalLink,
  Eye,
  FileText,
  AlertCircle,
  Loader2,
  Sparkles,
  ArrowLeft,
  RotateCcw,
  Globe,
} from "lucide-react";
import PageHeader from "./PageHeader";
import PublishConfirmModal from "./PublishConfirmModal";
import DiscardConfirmModal from "./DiscardConfirmModal";
import { calculateDiff } from "@/lib/diffSummary";

/**
 * SplitEditorLayout with Complete Save Safety Infrastructure:
 * - Real-time diff calculation against last saved state
 * - Clear Save as Draft (isActive: false) vs. Publish / Update Live Site (isActive: true)
 * - Confirmation modal with "What changed" summary before anything goes live
 * - Discard changes button with confirmation
 * - Unsaved changes indicators and exit protection
 * - Live vs Edited clarity badges
 * - Safe preview (never auto-saves)
 */
export default function SplitEditorLayout({
  title,
  subtitle,
  backHref,
  backLabel = "Back",
  initialData = null,
  currentData = null,
  isEdit = false,
  isSettings = false, // If true, single "Save Changes" workflow
  itemName = "Item",
  liveSiteUrl = null,
  saving = false,
  error = null,
  successMsg = null,
  onSave = null, // async (publishStatus: boolean) => Promise<boolean>
  onDiscard = null,
  formContent,
  previewContent,
  className = "",
}) {
  const [mobileTab, setMobileTab] = useState("form"); // "form" | "preview"
  const [publishModalOpen, setPublishModalOpen] = useState(false);
  const [discardModalOpen, setDiscardModalOpen] = useState(false);

  // Calculate live diff
  const diffResult = useMemo(() => {
    return calculateDiff(initialData, currentData || {});
  }, [initialData, currentData]);

  const hasChanges = diffResult.hasChanges;
  const isAlreadyLive = Boolean(initialData?.isActive);

  // Warn before leaving window/tab if there are unsaved changes
  useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (hasChanges) {
        e.preventDefault();
        e.returnValue = "You have unsaved changes. Are you sure you want to leave?";
        return e.returnValue;
      }
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [hasChanges]);

  // Status badge computation (Rule 6: Live vs Edited clarity)
  const renderStatusBadge = () => {
    if (isSettings) {
      return hasChanges ? (
        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-900 border border-amber-300 flex items-center gap-1 shadow-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
          <span>Unsaved Changes</span>
        </span>
      ) : (
        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
          Saved
        </span>
      );
    }

    if (!isEdit) {
      return (
        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
          New Entry
        </span>
      );
    }

    if (isAlreadyLive) {
      if (hasChanges) {
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-amber-100 text-amber-900 border border-amber-300 flex items-center gap-1 shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
            <span>Live (edited, not published)</span>
          </span>
        );
      }
      return (
        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          <span>Live on Site</span>
        </span>
      );
    }

    // Draft states
    if (hasChanges) {
      return (
        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-200 text-slate-800 border border-slate-300 flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-slate-500 animate-ping" />
          <span>Draft (edited)</span>
        </span>
      );
    }
    return (
      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 text-slate-600 border border-slate-200">
        Draft (Hidden)
      </span>
    );
  };

  // Handlers
  const handleConfirmPublish = async () => {
    setPublishModalOpen(false);
    await onSave?.(true);
  };

  const handleConfirmDiscard = () => {
    setDiscardModalOpen(false);
    onDiscard?.();
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Page Header with Status & Save Controls */}
      <PageHeader
        title={title}
        subtitle={subtitle}
        backHref={backHref}
        backLabel={backLabel}
        badge={renderStatusBadge()}
        actions={
          <div className="flex items-center gap-2 flex-wrap">
            {/* View on Site button if live site url exists */}
            {liveSiteUrl && (
              <a
                href={liveSiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors shadow-xs"
                title="Open public website in a new tab"
              >
                <span>Live Site</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              </a>
            )}

            {/* Discard Changes Button */}
            {onDiscard && (
              <button
                type="button"
                onClick={() => setDiscardModalOpen(true)}
                disabled={!hasChanges || saving}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-900 text-xs font-bold transition-all shadow-xs disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                title="Discard all changes and reset form to saved version"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Discard</span>
              </button>
            )}

            {/* Save as Draft (Unpublished) */}
            {!isSettings && onSave && (
              <button
                type="button"
                onClick={() => onSave(false)}
                disabled={(!hasChanges && isEdit && !isAlreadyLive) || saving}
                className="px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold transition-all shadow-xs disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer flex items-center gap-1.5"
                title="Save changes and keep hidden from public site"
              >
                <FileText className="w-3.5 h-3.5 text-slate-500" />
                <span>Save as Draft</span>
              </button>
            )}

            {/* Publish or Update Live Site Button */}
            {onSave && (
              <button
                type="button"
                onClick={() => setPublishModalOpen(true)}
                disabled={(!hasChanges && isEdit) || saving}
                className="btn-gold px-5 py-2 rounded-xl text-xs font-black shadow-md shadow-amber-500/20 hover:scale-102 transition-transform flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                title={
                  !hasChanges && isEdit
                    ? "No changes to save"
                    : isAlreadyLive
                    ? "Review and update live website"
                    : "Review and publish live to travelers"
                }
              >
                {saving ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <Globe className="w-3.5 h-3.5" />
                    <span>
                      {isSettings
                        ? "Save Changes"
                        : isAlreadyLive
                        ? "Update Live Site"
                        : "Publish"}
                    </span>
                  </>
                )}
              </button>
            )}
          </div>
        }
      />

      {/* Status Alerts */}
      {error && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm flex items-center gap-3">
          <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
          <span>{error}</span>
        </div>
      )}

      {successMsg && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs sm:text-sm flex items-center gap-3">
          <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Mobile Tab Switcher (Visible on < lg screens) */}
      <div className="lg:hidden sticky top-20 z-20 bg-slate-100/90 backdrop-blur-md p-1 rounded-2xl border border-slate-200 shadow-sm flex">
        <button
          type="button"
          onClick={() => setMobileTab("form")}
          className={`flex-1 py-2 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
            mobileTab === "form"
              ? "bg-white text-slate-900 shadow-xs"
              : "text-slate-500 hover:text-slate-800"
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Editor Form</span>
        </button>

        <button
          type="button"
          onClick={() => setMobileTab("preview")}
          className={`flex-1 py-2 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
            mobileTab === "preview"
              ? "bg-amber-500 text-slate-950 shadow-xs font-black"
              : "text-slate-500 hover:text-slate-800"
          }`}
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Live Preview</span>
          {hasChanges && (
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          )}
        </button>
      </div>

      {/* Main Split Grid: Form Left (40-45%), Laptop Preview Right (55-60%) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Pane: Form Editor */}
        <div
          className={`lg:col-span-5 xl:col-span-5 space-y-6 ${
            mobileTab === "preview" ? "hidden lg:block" : "block"
          }`}
        >
          {formContent}
        </div>

        {/* Right Pane: Sticky Live Side Preview (55-60% width) */}
        <div
          className={`lg:col-span-7 xl:col-span-7 lg:sticky lg:top-24 max-h-[calc(100vh-6rem)] overflow-y-auto pr-1 ${
            mobileTab === "form" ? "hidden lg:block" : "block"
          }`}
        >
          {previewContent}
        </div>
      </div>

      {/* Bottom Sticky Action Bar on Mobile */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 p-4 flex items-center justify-between gap-2 shadow-2xl">
        {onDiscard && hasChanges && (
          <button
            type="button"
            onClick={() => setDiscardModalOpen(true)}
            disabled={saving}
            className="p-3 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs font-bold"
            title="Discard Changes"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        )}

        {!isSettings && onSave && (
          <button
            type="button"
            onClick={() => onSave(false)}
            disabled={(!hasChanges && isEdit && !isAlreadyLive) || saving}
            className="flex-1 py-3 rounded-xl border border-slate-300 bg-white text-slate-800 text-xs font-bold disabled:opacity-40"
          >
            Save Draft
          </button>
        )}

        {onSave && (
          <button
            type="button"
            onClick={() => setPublishModalOpen(true)}
            disabled={(!hasChanges && isEdit) || saving}
            className="flex-1 btn-gold py-3 rounded-xl text-xs font-black shadow-md flex items-center justify-center gap-1.5 disabled:opacity-40"
          >
            {saving ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Globe className="w-4 h-4" />
            )}
            <span>
              {isSettings ? "Save Changes" : isAlreadyLive ? "Update Site" : "Publish"}
            </span>
          </button>
        )}
      </div>

      {/* Confirmation Modals */}
      <PublishConfirmModal
        isOpen={publishModalOpen}
        isEdit={isEdit}
        isAlreadyLive={isAlreadyLive}
        diffResult={diffResult}
        itemName={itemName}
        saving={saving}
        onConfirm={handleConfirmPublish}
        onCancel={() => setPublishModalOpen(false)}
      />

      <DiscardConfirmModal
        isOpen={discardModalOpen}
        onConfirm={handleConfirmDiscard}
        onCancel={() => setDiscardModalOpen(false)}
      />
    </div>
  );
}
