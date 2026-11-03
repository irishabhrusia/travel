"use client";

import React from "react";

export function Skeleton({ className = "" }) {
  return (
    <div
      className={`animate-pulse bg-slate-200/80 rounded-xl ${className}`}
    />
  );
}

export function SkeletonTable({ rows = 5, cols = 5 }) {
  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 p-6 space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <Skeleton className="h-5 w-40" />
        <Skeleton className="h-9 w-64 rounded-xl" />
      </div>
      <div className="space-y-3">
        {[...Array(rows)].map((_, r) => (
          <div key={r} className="flex items-center gap-4 py-2">
            {[...Array(cols)].map((_, c) => (
              <Skeleton
                key={c}
                className={`h-4 ${c === 0 ? "w-48" : c === cols - 1 ? "w-20 ml-auto" : "w-28"}`}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function SkeletonCards({ count = 4 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {[...Array(count)].map((_, i) => (
        <div
          key={i}
          className="bg-white rounded-3xl border border-slate-200/80 p-6 space-y-3"
        >
          <div className="flex justify-between items-center">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-10 w-10 rounded-2xl" />
          </div>
          <Skeleton className="h-8 w-20" />
          <Skeleton className="h-3 w-36" />
        </div>
      ))}
    </div>
  );
}

export default Skeleton;

