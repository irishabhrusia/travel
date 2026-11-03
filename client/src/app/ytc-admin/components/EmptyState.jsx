"use client";

import React from "react";
import { FolderOpen } from "lucide-react";

export default function EmptyState({
  icon: Icon = FolderOpen,
  title = "No items found",
  description = "Get started by creating a new entry or clearing your search filters.",
  actionLabel = null,
  onAction = null,
  actionHref = null,
  className = "",
}) {
  return (
    <div
      className={`py-16 px-6 text-center flex flex-col items-center justify-center rounded-3xl bg-white border border-slate-200/80 shadow-xs ${className}`}
    >
      <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 border border-amber-200/60 flex items-center justify-center mb-4">
        <Icon className="w-7 h-7" />
      </div>

      <h3 className="font-heading font-black text-base sm:text-lg text-slate-800 tracking-tight">
        {title}
      </h3>

      <p className="text-xs sm:text-sm text-slate-500 max-w-sm mt-1 mb-6 leading-relaxed">
        {description}
      </p>

      {actionLabel && (actionHref || onAction) && (
        actionHref ? (
          <a
            href={actionHref}
            className="btn-gold inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black shadow-md shadow-amber-500/10 hover:scale-102 transition-transform cursor-pointer"
          >
            <span>{actionLabel}</span>
          </a>
        ) : (
          <button
            type="button"
            onClick={onAction}
            className="btn-gold inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black shadow-md shadow-amber-500/10 hover:scale-102 transition-transform cursor-pointer"
          >
            <span>{actionLabel}</span>
          </button>
        )
      )}
    </div>
  );
}

