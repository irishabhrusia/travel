"use client";

import React, { useState, useMemo } from "react";
import { Search, ChevronLeft, ChevronRight, X, SlidersHorizontal } from "lucide-react";
import EmptyState from "./EmptyState";
import { SkeletonTable } from "./Skeleton";

/**
 * Reusable Responsive Data Table
 * Desktop: Beautiful full-width table with sticky headers & hover states.
 * Mobile (<md): Automatic card view for finger-friendly touch navigation.
 */
export default function DataTable({
  columns = [],
  data = [],
  loading = false,
  searchPlaceholder = "Search records...",
  searchKey = "name",
  searchKeys = [], // Multiple search keys e.g. ["name", "title", "customerName", "phone"]
  filterTabs = [], // [{ label: 'All', value: 'all' }, ...]
  activeTab = "all",
  onTabChange = null,
  renderMobileCard = null,
  actions = null,
  pageSize = 10,
  emptyTitle = "No records found",
  emptyDescription = "There are no entries matching your current filters.",
  emptyActionLabel = null,
  onEmptyAction = null,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // Filter records by search term & activeTab
  const filteredData = useMemo(() => {
    let result = Array.isArray(data) ? [...data] : [];

    // Search query filtering
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase().trim();
      const keysToSearch = searchKeys.length > 0 ? searchKeys : [searchKey];

      result = result.filter((item) => {
        return keysToSearch.some((key) => {
          const val = item?.[key];
          return val !== undefined && val !== null && String(val).toLowerCase().includes(q);
        });
      });
    }

    return result;
  }, [data, searchTerm, searchKey, searchKeys]);

  // Pagination calculation
  const totalItems = filteredData.length;
  const totalPages = Math.ceil(totalItems / pageSize) || 1;
  const validPage = Math.min(Math.max(currentPage, 1), totalPages);

  const paginatedData = useMemo(() => {
    const start = (validPage - 1) * pageSize;
    return filteredData.slice(start, start + pageSize);
  }, [filteredData, validPage, pageSize]);

  if (loading) {
    return <SkeletonTable rows={pageSize > 6 ? 6 : pageSize} cols={columns.length || 4} />;
  }

  return (
    <div className="space-y-4">
      {/* Top Filter & Search Controls Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            placeholder={searchPlaceholder}
            className="w-full pl-10 pr-9 py-2.5 rounded-2xl bg-white border border-slate-200/90 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400/40 focus:border-amber-400 transition-all shadow-xs"
          />
          {searchTerm && (
            <button
              onClick={() => {
                setSearchTerm("");
                setCurrentPage(1);
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 rounded cursor-pointer"
              aria-label="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Filter Tabs & Additional Actions */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          {filterTabs.length > 0 && (
            <div className="inline-flex items-center p-1 bg-slate-100 rounded-2xl border border-slate-200/80 shrink-0">
              {filterTabs.map((tab) => {
                const isSelected = activeTab === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => {
                      onTabChange?.(tab.value);
                      setCurrentPage(1);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? "bg-white text-slate-900 shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {tab.label}
                    {tab.count !== undefined && (
                      <span
                        className={`ml-1.5 px-1.5 py-0.2 rounded-full text-[10px] ${
                          isSelected ? "bg-amber-100 text-amber-800" : "bg-slate-200 text-slate-600"
                        }`}
                      >
                        {tab.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {actions && <div className="shrink-0">{actions}</div>}
        </div>
      </div>

      {/* Main Content: Table on Desktop, Cards on Mobile */}
      {filteredData.length === 0 ? (
        <EmptyState
          title={emptyTitle}
          description={emptyDescription}
          actionLabel={emptyActionLabel}
          onAction={onEmptyAction}
        />
      ) : (
        <>
          {/* 1. Desktop Table (>= md) */}
          <div className="hidden md:block bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs whitespace-nowrap">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/75 text-slate-500 uppercase tracking-wider text-[10px] font-bold">
                    {columns.map((col, idx) => (
                      <th
                        key={idx}
                        className={`py-3.5 px-4 ${col.align === "right" ? "text-right" : col.align === "center" ? "text-center" : "text-left"} ${col.className || ""}`}
                      >
                        {col.header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {paginatedData.map((row, rowIdx) => (
                    <tr
                      key={row._id || row.id || rowIdx}
                      className="hover:bg-slate-50/60 transition-colors group"
                    >
                      {columns.map((col, colIdx) => (
                        <td
                          key={colIdx}
                          className={`py-3.5 px-4 text-slate-700 ${col.align === "right" ? "text-right" : col.align === "center" ? "text-center" : "text-left"} ${col.className || ""}`}
                        >
                          {col.render ? col.render(row, rowIdx) : row[col.accessor]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 2. Mobile Cards (< md) */}
          <div className="md:hidden space-y-3">
            {paginatedData.map((row, rowIdx) => {
              if (renderMobileCard) {
                return (
                  <div key={row._id || row.id || rowIdx}>
                    {renderMobileCard(row, rowIdx)}
                  </div>
                );
              }

              // Default fallback mobile card if specific card renderer not supplied
              return (
                <div
                  key={row._id || row.id || rowIdx}
                  className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-xs space-y-3"
                >
                  {columns.map((col, colIdx) => (
                    <div key={colIdx} className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-400 uppercase text-[10px]">
                        {col.header}
                      </span>
                      <div className="text-right">
                        {col.render ? col.render(row, rowIdx) : row[col.accessor]}
                      </div>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between pt-2 px-1 text-xs text-slate-500">
              <span>
                Showing <strong>{(validPage - 1) * pageSize + 1}</strong> to{" "}
                <strong>{Math.min(validPage * pageSize, totalItems)}</strong> of{" "}
                <strong>{totalItems}</strong> entries
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                  disabled={validPage <= 1}
                  className="p-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shadow-xs transition-colors"
                  aria-label="Previous page"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <span className="font-bold text-slate-800 px-1">
                  {validPage} / {totalPages}
                </span>

                <button
                  type="button"
                  onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                  disabled={validPage >= totalPages}
                  className="p-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shadow-xs transition-colors"
                  aria-label="Next page"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

