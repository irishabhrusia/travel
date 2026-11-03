"use client";

import React, { useState, useEffect, useRef } from "react";
import { CheckCircle2, AlertCircle, ChevronDown, Search } from "lucide-react";
import { COUNTRY_CODES, validatePhoneNumber } from "@/lib/phoneValidation";

/**
 * Reusable PhoneInputWithCountry component
 * - Country Code Trigger: Compact (e.g. 🇮🇳 +91 ▾), NO country name taking up space
 * - Dropdown Popover: 180+ worldwide countries with Search & full country names
 * - Phone Input: Clean spacing (non-overlapping icon), 100% visible digits
 * - Enforces digit-only input and blocks incomplete/fake numbers like "123"
 */
export default function PhoneInputWithCountry({
  countryCode = "+91",
  onCountryCodeChange,
  phone = "",
  onPhoneChange,
  error = "",
  touched = false,
  onBlur = null,
  required = true,
  theme = "light", // "light" | "dark"
  className = "",
  id = "phone-input",
  name = "phone",
  disabled = false,
}) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const dropdownRef = useRef(null);
  const inputRef = useRef(null);

  const selectedCountry =
    COUNTRY_CODES.find((c) => c.code === countryCode) || COUNTRY_CODES[0];

  const validation = validatePhoneNumber(phone, countryCode);
  const isValid = phone.length > 0 && validation.isValid;
  const showError = Boolean(error || (touched && phone.length > 0 && !validation.isValid));
  const displayError = error || (touched && !validation.isValid ? validation.error : "");

  // Close dropdown on click outside or Escape key
  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
        setSearchQuery("");
      }
    }
    function handleKeyDown(e) {
      if (e.key === "Escape" && dropdownOpen) {
        setDropdownOpen(false);
        setSearchQuery("");
      }
    }
    if (dropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [dropdownOpen]);

  const handlePhoneInputChange = (e) => {
    // Keep only numeric digits
    const cleanDigits = e.target.value.replace(/\D/g, "");
    const maxDigits = selectedCountry.max || 15;
    const truncated = cleanDigits.slice(0, maxDigits);
    onPhoneChange(truncated);
  };

  const handleSelectCountry = (code) => {
    onCountryCodeChange(code);
    setDropdownOpen(false);
    setSearchQuery("");
    setTimeout(() => {
      if (inputRef.current) inputRef.current.focus();
    }, 50);
  };

  const isDark = theme === "dark";

  // Filter countries by code, ISO, or country name
  const filteredCountries = COUNTRY_CODES.filter((c) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase().trim();
    return (
      c.country.toLowerCase().includes(q) ||
      c.code.toLowerCase().includes(q) ||
      (c.iso && c.iso.toLowerCase().includes(q))
    );
  });

  return (
    <div className={`space-y-1 ${className}`}>
      {/* Outer Input Container */}
      <div
        className={`relative flex items-stretch rounded-xl border transition-all ${
          showError
            ? "border-rose-500 ring-2 ring-rose-500/20"
            : isValid
            ? isDark
              ? "border-emerald-400/80 ring-1 ring-emerald-400/30"
              : "border-emerald-500 ring-1 ring-emerald-500/20"
            : isDark
            ? "border-white/20 focus-within:border-amber-400 focus-within:ring-2 focus-within:ring-amber-400/20 bg-white/10"
            : "border-slate-200 focus-within:border-amber-500 focus-within:ring-2 focus-within:ring-amber-500/20 bg-slate-50"
        }`}
      >
        {/* Country Code Trigger Button (Compact: ONLY Flag + Code, e.g. 🇮🇳 +91) */}
        <div className="relative shrink-0" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => !disabled && setDropdownOpen((prev) => !prev)}
            disabled={disabled}
            suppressHydrationWarning
            aria-label={`Country code: ${selectedCountry.code}. Click to select worldwide country`}
            className={`h-full min-h-[42px] px-2 sm:px-2.5 flex items-center justify-center gap-1 text-xs font-bold border-r rounded-l-xl transition-colors cursor-pointer select-none shrink-0 ${
              isDark
                ? "bg-[#0b2742] text-amber-300 hover:bg-[#0f3254] border-white/20"
                : "bg-slate-100 text-slate-800 hover:bg-slate-200/80 border-slate-200"
            }`}
          >
            <span className="text-sm leading-none shrink-0">{selectedCountry.flag}</span>
            <span className="tracking-tight text-xs">{selectedCountry.code}</span>
            <ChevronDown
              className={`w-3 h-3 transition-transform text-slate-400 shrink-0 ${
                dropdownOpen ? "rotate-180 text-amber-400" : ""
              }`}
            />
          </button>

          {/* Floating Dropdown Popover (Worldwide Country List with Search) */}
          {dropdownOpen && (
            <div
              className={`absolute top-full left-0 mt-1.5 z-50 w-64 sm:w-72 max-h-64 overflow-y-auto rounded-2xl shadow-2xl border p-1.5 animate-in fade-in zoom-in-95 duration-150 ${
                isDark
                  ? "bg-[#071d33] border-white/20 text-white shadow-black/80"
                  : "bg-white border-slate-200 text-slate-900 shadow-slate-400/40"
              }`}
              style={{
                scrollbarWidth: "thin",
                scrollbarColor: isDark ? "#334155 #071d33" : "#cbd5e1 #f8fafc",
              }}
            >
              {/* Country Search Bar */}
              <div className="p-1 pb-1.5 border-b border-white/10 mb-1 sticky top-0 bg-inherit z-10">
                <div
                  className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs border ${
                    isDark
                      ? "bg-white/10 border-white/15 text-white"
                      : "bg-slate-100 border-slate-200 text-slate-800"
                  }`}
                >
                  <Search className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search 180+ countries or codes..."
                    className="w-full bg-transparent focus:outline-none placeholder-slate-400 text-xs"
                    suppressHydrationWarning
                    autoFocus
                  />
                </div>
              </div>

              {/* Country List */}
              <div className="space-y-0.5">
                {filteredCountries.length === 0 ? (
                  <div className="py-4 text-center text-xs text-slate-400">
                    No matching country found
                  </div>
                ) : (
                  filteredCountries.map((c, idx) => {
                    const isSelected = c.code === countryCode && (c.iso === selectedCountry.iso || !selectedCountry.iso);
                    return (
                      <button
                        key={`${c.iso || c.code}-${idx}`}
                        type="button"
                        onClick={() => handleSelectCountry(c.code)}
                        className={`w-full flex items-center justify-between px-2.5 py-2 text-xs rounded-xl transition-colors text-left cursor-pointer ${
                          isSelected
                            ? isDark
                              ? "bg-amber-500/20 text-amber-300 font-bold border border-amber-400/30"
                              : "bg-amber-100 text-amber-900 font-bold border border-amber-300"
                            : isDark
                            ? "hover:bg-white/10 text-slate-200 hover:text-white"
                            : "hover:bg-slate-100 text-slate-700 hover:text-slate-900"
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <span className="text-sm leading-none shrink-0">{c.flag}</span>
                          <span className="font-mono font-bold text-xs shrink-0">{c.code}</span>
                          <span className="truncate text-[11px] opacity-80">{c.country}</span>
                        </span>
                        {isSelected && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        )}
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          )}
        </div>

        {/* Number Input Field & Inline Status Icon - Clean Non-Overlapping Spacing */}
        <div className="relative flex-1 min-w-0 flex items-center pr-2.5">
          <input
            ref={inputRef}
            id={id}
            name={name}
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            required={required}
            disabled={disabled}
            value={phone}
            onChange={handlePhoneInputChange}
            onBlur={onBlur}
            placeholder={selectedCountry.placeholder || "Enter mobile number"}
            suppressHydrationWarning
            className={`flex-1 min-w-0 h-full min-h-[42px] py-2 pl-2.5 pr-1.5 text-xs sm:text-sm font-semibold tracking-tight sm:tracking-normal focus:outline-none transition-colors rounded-r-xl ${
              isDark
                ? "bg-transparent text-white placeholder-white/35"
                : "bg-transparent text-slate-900 placeholder-slate-400"
            }`}
          />

          {/* Inline Validation Indicator (Non-overlapping, placed after input) */}
          {isValid ? (
            <div
              className="shrink-0 text-emerald-400 ml-1"
              title="Valid phone number"
            >
              <CheckCircle2 className="w-4 h-4" />
            </div>
          ) : phone.length > 0 && !validation.isValid ? (
            <div
              className="shrink-0 text-rose-400 ml-1"
              title={validation.error || "Incomplete phone number"}
            >
              <AlertCircle className="w-4 h-4" />
            </div>
          ) : null}
        </div>
      </div>

      {/* Inline Error Message */}
      {showError && displayError && (
        <p className="text-[11px] text-rose-400 font-medium flex items-center gap-1.5 pt-0.5 animate-in fade-in">
          <AlertCircle className="w-3 h-3 shrink-0 text-rose-400" />
          <span>{displayError}</span>
        </p>
      )}

      {/* Digits Counter Helper (Shows e.g. 8/10 until 10/10) */}
      {!showError && selectedCountry.code === "+91" && phone.length > 0 && !isValid && (
        <p className={`text-[10px] ${isDark ? "text-amber-300/80" : "text-amber-700"} flex items-center justify-between px-1`}>
          <span>Indian mobile must be 10 digits (starts with 6, 7, 8, 9)</span>
          <span className="font-mono font-bold">{phone.length}/10</span>
        </p>
      )}
    </div>
  );
}
