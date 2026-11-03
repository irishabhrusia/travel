"use client";

import React from "react";

export default function ToggleSwitch({
  checked = false,
  onChange,
  disabled = false,
  size = "md", // "sm" | "md"
  label = null,
  description = null,
  className = "",
}) {
  const isSm = size === "sm";

  return (
    <label
      className={`inline-flex items-center gap-3 select-none ${
        disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
      } ${className}`}
    >
      <div className="relative inline-flex items-center">
        <input
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={(e) => onChange && onChange(e.target.checked)}
          className="sr-only peer"
        />
        <div
          className={`rounded-full transition-colors duration-200 border peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-amber-400/40 ${
            isSm ? "w-8 h-4.5" : "w-11 h-6"
          } ${
            checked
              ? "bg-amber-500 border-amber-500"
              : "bg-slate-200 border-slate-300"
          }`}
        />
        <div
          className={`absolute rounded-full bg-white shadow-sm transition-transform duration-200 ${
            isSm ? "w-3.5 h-3.5 left-0.5" : "w-5 h-5 left-0.5"
          } ${
            checked
              ? isSm
                ? "translate-x-3.5"
                : "translate-x-5"
              : "translate-x-0"
          }`}
        />
      </div>

      {(label || description) && (
        <div className="flex flex-col">
          {label && (
            <span className="text-xs font-bold text-slate-800 leading-tight">
              {label}
            </span>
          )}
          {description && (
            <span className="text-[11px] text-slate-500 leading-tight mt-0.5">
              {description}
            </span>
          )}
        </div>
      )}
    </label>
  );
}

