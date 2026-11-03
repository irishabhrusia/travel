"use client";

import React from "react";
import { formatINR } from "@/lib/prices";

/**
 * Reusable Price component (INR-only)
 *
 * @param {Object} props
 * @param {number|string} props.amount - Amount in INR (e.g. 69999)
 * @param {string} [props.label] - Optional prefix label (e.g. "Starting from" or "Total Package Price")
 * @param {string} [props.suffix="per person"] - Suffix shown below (small muted text: "per person")
 * @param {boolean} [props.showSuffix=true] - Whether to show the subtitle line below the price
 * @param {boolean} [props.dark=false] - When rendered on dark background
 * @param {string} [props.className=""] - Extra wrapper class
 * @param {string} [props.inrClassName=""] - Custom classes for INR line
 * @param {string} [props.subClassName=""] - Custom classes for suffix line
 */
export default function Price({
  amount,
  label,
  suffix = "per person",
  showSuffix = true,
  dark = false,
  className = "",
  inrClassName = "",
  subClassName = "",
}) {
  const inr = formatINR(amount);

  return (
    <div className={`flex flex-col text-left ${className}`}>
      {label && (
        <span
          className={`text-[11px] font-medium tracking-wide leading-tight mb-0.5 ${
            dark ? "text-white/60" : "text-slate-400"
          }`}
        >
          {label}
        </span>
      )}

      {/* INR price in large, bold font (same font as headings) */}
      <span
        className={`font-heading font-black tracking-tight leading-tight ${
          inrClassName || "text-xl sm:text-2xl text-amber-500"
        }`}
      >
        {inr}
      </span>

      {/* Below it: small, muted text: "per person" */}
      {showSuffix && suffix && (
        <span
          className={`text-[11px] sm:text-xs font-normal mt-0.5 tracking-normal leading-tight ${
            subClassName || (dark ? "text-white/60" : "text-slate-400")
          }`}
        >
          {suffix}
        </span>
      )}
    </div>
  );
}

export { Price };
