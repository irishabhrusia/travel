"use client";

import React, { useState } from "react";
import { Plus, Trash2, ArrowUp, ArrowDown, GripVertical, Check } from "lucide-react";

export default function ListEditor({
  items = [],
  onChange,
  placeholder = "Add a new item...",
  label = null,
  description = null,
  maxItems = 20,
  className = "",
}) {
  const [inputValue, setInputValue] = useState("");

  const handleAdd = (e) => {
    e?.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    if (items.length >= maxItems) return;
    onChange?.([...items, trimmed]);
    setInputValue("");
  };

  const handleRemove = (index) => {
    onChange?.(items.filter((_, i) => i !== index));
  };

  const handleMove = (index, direction) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= items.length) return;
    const updated = [...items];
    const [moved] = updated.splice(index, 1);
    updated.splice(targetIndex, 0, moved);
    onChange?.(updated);
  };

  return (
    <div className={`space-y-3 ${className}`}>
      {(label || description) && (
        <div>
          {label && (
            <label className="block text-xs font-bold text-slate-800 mb-0.5">
              {label}
            </label>
          )}
          {description && (
            <p className="text-[11px] text-slate-500">{description}</p>
          )}
        </div>
      )}

      {/* Input bar */}
      <div className="flex gap-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handleAdd();
            }
          }}
          placeholder={placeholder}
          disabled={items.length >= maxItems}
          className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400/40 focus:border-amber-400 transition-all"
        />
        <button
          type="button"
          onClick={handleAdd}
          disabled={!inputValue.trim() || items.length >= maxItems}
          className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1.5 cursor-pointer shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add</span>
        </button>
      </div>

      {/* Items list */}
      {items.length === 0 ? (
        <div className="py-4 text-center text-xs text-slate-400 border border-dashed border-slate-200 rounded-2xl bg-slate-50/50">
          No items added yet.
        </div>
      ) : (
        <div className="space-y-1.5">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200/90 text-xs text-slate-800 group hover:border-slate-300 transition-colors"
            >
              <div className="flex items-center gap-2 flex-1 min-w-0">
                <span className="w-5 h-5 rounded-md bg-white border border-slate-200 text-slate-500 font-bold text-[10px] flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <span className="truncate">{item}</span>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => handleMove(idx, -1)}
                  disabled={idx === 0}
                  className="p-1 rounded text-slate-400 hover:text-slate-700 disabled:opacity-20 transition-colors cursor-pointer"
                  title="Move up"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleMove(idx, 1)}
                  disabled={idx === items.length - 1}
                  className="p-1 rounded text-slate-400 hover:text-slate-700 disabled:opacity-20 transition-colors cursor-pointer"
                  title="Move down"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleRemove(idx)}
                  className="p-1 rounded text-slate-400 hover:text-rose-600 transition-colors cursor-pointer ml-1"
                  title="Remove item"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

