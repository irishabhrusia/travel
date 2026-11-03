"use client";

import React, { useState, useEffect, useCallback, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {
  Inbox,
  Search,
  Filter,
  Download,
  Phone,
  Mail,
  Calendar,
  Users,
  MapPin,
  Clock,
  Eye,
  Trash2,
  X,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  Save,
  FileText,
  DollarSign,
  Tag,
  RefreshCw,
} from "lucide-react";
import WhatsAppIcon from "@/app/component/common/WhatsAppIcon";
import { useToast } from "../components";
import {
  getAdminInquiries,
  getAdminInquiryById,
  updateAdminInquiry,
  deleteAdminInquiry,
  downloadAdminInquiriesCSV,
} from "@/lib/api";

const STATUS_OPTIONS = [
  { id: "all", label: "All Inquiries" },
  { id: "new", label: "New (Unread)" },
  { id: "contacted", label: "Contacted" },
  { id: "booked", label: "Booked" },
  { id: "cancelled", label: "Cancelled" },
];

const SOURCE_OPTIONS = [
  { id: "", label: "All Sources" },
  { id: "home-plan-trip", label: "Home Plan Trip" },
  { id: "tour-popup", label: "Tour / City Popup" },
  { id: "contact", label: "Contact Page" },
  { id: "cab", label: "Cab Booking" },
  { id: "hotels-flights", label: "Hotels & Flights" },
];

function InquiriesContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const toast = useToast();

  const [inquiries, setInquiries] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [limit] = useState(15);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);

  // Filters
  const [statusFilter, setStatusFilter] = useState("all");
  const [sourceFilter, setSourceFilter] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [searchInput, setSearchInput] = useState("");

  // Drawer / Detail state
  const [selectedInquiry, setSelectedInquiry] = useState(null);
  const [drawerLoading, setDrawerLoading] = useState(false);
  const [savingInquiry, setSavingInquiry] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  // Form edit fields inside drawer
  const [editStatus, setEditStatus] = useState("new");
  const [editNotes, setEditNotes] = useState("");
  const [editFollowUpDate, setEditFollowUpDate] = useState("");

  // Load inquiries
  const fetchInquiries = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        page,
        limit,
        status: statusFilter === "all" ? undefined : statusFilter,
        source: sourceFilter || undefined,
        search: searchTerm || undefined,
      };
      const res = await getAdminInquiries(params);
      if (res?.success && res?.data) {
        setInquiries(res.data.inquiries || []);
        setTotal(res.data.pagination?.total ?? res.data.total ?? 0);
      }
    } catch (err) {
      console.error("Error fetching inquiries:", err);
    } finally {
      setLoading(false);
    }
  }, [page, limit, statusFilter, sourceFilter, searchTerm]);

  useEffect(() => {
    fetchInquiries();
  }, [fetchInquiries]);

  const handleExportCSV = async () => {
    try {
      setExporting(true);
      await downloadAdminInquiriesCSV({
        status: statusFilter === "all" ? undefined : statusFilter,
        source: sourceFilter || undefined,
      });
      toast.success("Inquiries exported successfully as CSV");
    } catch (err) {
      toast.error(err?.message || "Failed to export CSV");
    } finally {
      setExporting(false);
    }
  };

  // Handle URL query `?id=...` to automatically open inquiry in drawer
  useEffect(() => {
    const queryId = searchParams.get("id");
    if (queryId) {
      openInquiryDrawer(queryId);
    }
  }, [searchParams]);

  const openInquiryDrawer = async (id) => {
    setDrawerLoading(true);
    setSaveSuccess(false);
    try {
      const res = await getAdminInquiryById(id);
      if (res?.success && res?.data?.inquiry) {
        const inq = res.data.inquiry;
        setSelectedInquiry(inq);
        setEditStatus(inq.status || "new");
        setEditNotes(inq.notes || "");
        setEditFollowUpDate(
          inq.followUpDate ? inq.followUpDate.split("T")[0] : ""
        );

        // Update read status in local table list
        setInquiries((prev) =>
          prev.map((item) => (item._id === id ? { ...item, isRead: true } : item))
        );
      }
    } catch (err) {
      console.error("Error opening inquiry drawer:", err);
    } finally {
      setDrawerLoading(false);
    }
  };

  const handleSaveInquiry = async () => {
    if (!selectedInquiry) return;
    setSavingInquiry(true);
    setSaveSuccess(false);

    try {
      const updateData = {
        status: editStatus,
        notes: editNotes,
        followUpDate: editFollowUpDate || null,
        isRead: true,
      };
      const res = await updateAdminInquiry(selectedInquiry._id, updateData);
      if (res?.success && res?.data?.inquiry) {
        setSelectedInquiry(res.data.inquiry);
        setSaveSuccess(true);

        // Update in table
        setInquiries((prev) =>
          prev.map((i) =>
            i._id === selectedInquiry._id
              ? { ...i, status: editStatus, notes: editNotes, followUpDate: editFollowUpDate }
              : i
          )
        );

        setTimeout(() => setSaveSuccess(false), 2500);
      }
    } catch (err) {
      alert("Failed to save changes: " + err.message);
    } finally {
      setSavingInquiry(false);
    }
  };

  const handleDeleteInquiry = async (id) => {
    if (!confirm("Are you sure you want to permanently delete this inquiry? This cannot be undone.")) {
      return;
    }

    setDeletingId(id);
    try {
      await deleteAdminInquiry(id);
      setInquiries((prev) => prev.filter((i) => i._id !== id));
      setTotal((prev) => Math.max(0, prev - 1));
      if (selectedInquiry?._id === id) {
        setSelectedInquiry(null);
      }
    } catch (err) {
      alert("Failed to delete inquiry: " + err.message);
    } finally {
      setDeletingId(null);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    setSearchTerm(searchInput.trim());
  };

  const totalPages = Math.ceil(total / limit) || 1;

  const getStatusBadge = (status) => {
    switch (status) {
      case "new":
        return "bg-amber-50 text-amber-700 border-amber-300 font-bold";
      case "contacted":
        return "bg-blue-50 text-blue-700 border-blue-300 font-bold";
      case "booked":
        return "bg-emerald-50 text-emerald-700 border-emerald-300 font-bold";
      case "cancelled":
        return "bg-rose-50 text-rose-700 border-rose-300 font-bold";
      default:
        return "bg-slate-100 text-slate-700 border-slate-200 font-bold";
    }
  };

  // WhatsApp prefilled greeting
  const getWhatsAppLinkForInquiry = (inq) => {
    if (!inq?.phone) return "#";
    const cleanPhone = inq.phone.replace(/[^0-9]/g, "");
    const formattedPhone = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;
    const msg = `Hi ${inq.name || "Traveler"}, this is YouGo Travel Company (YTC) regarding your inquiry for ${
      inq.destination || inq.packageTitle || "holiday tour package"
    }. We have custom itineraries and special rates ready for you!`;
    return `https://wa.me/${formattedPhone}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header & Export Action */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-heading font-black text-2xl sm:text-3xl text-slate-900 tracking-tight">
            Inquiries &amp; Traveler Leads
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Total of {total} inquiries captured. Manage follow-ups, statuses, and contact details.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => fetchInquiries()}
            className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors cursor-pointer shadow-xs"
            title="Refresh list"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          </button>

          <button
            type="button"
            onClick={handleExportCSV}
            disabled={exporting}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 disabled:opacity-50 text-slate-700 border border-slate-200 text-xs font-bold transition-colors cursor-pointer shadow-xs"
            title="Download filtered inquiries as CSV"
          >
            <Download className={`w-4 h-4 text-amber-500 ${exporting ? "animate-bounce" : ""}`} />
            <span>{exporting ? "Exporting..." : "Export Filtered CSV"}</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-5 shadow-xs space-y-4">
        {/* Status Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-slate-100">
          {STATUS_OPTIONS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setStatusFilter(tab.id);
                setPage(1);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                statusFilter === tab.id
                  ? "bg-amber-500 text-slate-950 shadow-sm shadow-amber-500/20"
                  : "bg-slate-100/80 text-slate-600 hover:text-slate-900 hover:bg-slate-200/70"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search & Source Filter Row */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          {/* Search by Name or Phone */}
          <form onSubmit={handleSearchSubmit} className="sm:col-span-8 flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search by customer name or phone number..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors cursor-pointer shadow-xs"
            >
              Search
            </button>
            {searchTerm && (
              <button
                type="button"
                onClick={() => {
                  setSearchInput("");
                  setSearchTerm("");
                  setPage(1);
                }}
                className="px-3 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold cursor-pointer"
              >
                Clear
              </button>
            )}
          </form>

          {/* Filter by Source */}
          <div className="sm:col-span-4">
            <select
              value={sourceFilter}
              onChange={(e) => {
                setSourceFilter(e.target.value);
                setPage(1);
              }}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 cursor-pointer"
            >
              {SOURCE_OPTIONS.map((s) => (
                <option key={s.id} value={s.id} className="bg-white text-slate-800">
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Inquiries Table */}
      <div className="bg-white border border-slate-200/90 rounded-2xl shadow-xs overflow-hidden">
        {loading ? (
          <div className="py-24 flex flex-col items-center justify-center text-slate-400 gap-3">
            <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
            <span className="text-xs font-medium">Loading inquiries...</span>
          </div>
        ) : inquiries.length === 0 ? (
          <div className="py-24 text-center text-slate-500 text-sm">
            No inquiries match your current filters.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs whitespace-nowrap">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/70 text-slate-500 uppercase tracking-wider text-[10px]">
                  <th className="py-3.5 px-5 font-bold">Customer</th>
                  <th className="py-3.5 px-4 font-bold">Phone</th>
                  <th className="py-3.5 px-4 font-bold">Destination / Package</th>
                  <th className="py-3.5 px-4 font-bold">Travel Date</th>
                  <th className="py-3.5 px-4 font-bold">Guests</th>
                  <th className="py-3.5 px-4 font-bold">Source</th>
                  <th className="py-3.5 px-4 font-bold">Status</th>
                  <th className="py-3.5 px-5 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {inquiries.map((inq) => (
                  <tr
                    key={inq._id}
                    onClick={() => openInquiryDrawer(inq._id)}
                    className="hover:bg-amber-50/30 transition-colors cursor-pointer group"
                  >
                    <td className="py-3.5 px-5">
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${
                            !inq.isRead
                              ? "bg-amber-400 text-slate-950 ring-2 ring-amber-400/40"
                              : "bg-slate-100 text-slate-700"
                          }`}
                        >
                          {inq.name?.[0]?.toUpperCase() || "T"}
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
                              {inq.name}
                            </span>
                            {!inq.isRead && (
                              <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
                            )}
                          </div>
                          <span className="text-[10px] text-slate-400 block">
                            {new Date(inq.createdAt).toLocaleDateString([], {
                              month: "short",
                              day: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="font-semibold text-slate-800 block">
                        {inq.phone}
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="font-semibold text-slate-900 block truncate max-w-[220px]">
                        {inq.destination || inq.packageTitle || "Custom Itinerary"}
                      </span>
                      {inq.budget && (
                        <span className="text-[10px] text-amber-600 font-bold block">
                          {inq.budget}
                        </span>
                      )}
                    </td>

                    <td className="py-3.5 px-4 text-slate-600">
                      <span>{inq.travelDate || "Flexible"}</span>
                    </td>

                    <td className="py-3.5 px-4 text-slate-700">
                      <span>{inq.adults || "2"} Adults</span>
                      {Number(inq.kids) > 0 && (
                        <span className="text-slate-400 block text-[10px]">
                          + {inq.kids} Kids
                        </span>
                      )}
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600 capitalize border border-slate-200">
                        {inq.source?.replace("-", " ") || "Website"}
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wider border ${getStatusBadge(
                          inq.status
                        )}`}
                      >
                        {inq.status}
                      </span>
                    </td>

                    <td className="py-3.5 px-5 text-right">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openInquiryDrawer(inq._id);
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-amber-500 hover:text-slate-950 text-slate-700 text-xs font-bold transition-all shadow-2xs"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="px-5 py-4 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between">
            <span className="text-xs text-slate-500">
              Showing page {page} of {totalPages} ({total} inquiries total)
            </span>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page <= 1}
                className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shadow-2xs"
                aria-label="Previous page"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page >= totalPages}
                className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shadow-2xs"
                aria-label="Next page"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* =========================================================================
          DETAILS DRAWER (Right Slide-over)
          ========================================================================= */}
      {selectedInquiry && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <div
            onClick={() => setSelectedInquiry(null)}
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs animate-in fade-in duration-200"
          />

          {/* Drawer Panel */}
          <div className="relative w-full max-w-xl bg-white border-l border-slate-200 shadow-2xl flex flex-col h-full z-10 animate-in slide-in-from-right duration-200 overflow-y-auto">
            {/* Drawer Header */}
            <div className="p-6 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white/95 backdrop-blur-sm z-20">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-amber-600 block">
                  Lead Details
                </span>
                <h3 className="font-heading font-black text-xl text-slate-900">
                  {selectedInquiry.name}
                </h3>
              </div>

              <button
                onClick={() => setSelectedInquiry(null)}
                className="p-2 rounded-full bg-slate-100 text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Body */}
            <div className="p-6 space-y-6 flex-1 bg-slate-50/40">
              {/* Quick Contact Action CTAs */}
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={`tel:${selectedInquiry.phone}`}
                  className="py-3 px-4 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs flex items-center justify-center gap-2 border border-slate-200 shadow-xs transition-all hover:scale-[1.01]"
                >
                  <Phone className="w-4 h-4 text-amber-600" />
                  <span>Call Traveler</span>
                </a>

                <a
                  href={getWhatsAppLinkForInquiry(selectedInquiry)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-4 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-all hover:scale-[1.01]"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-current" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              {/* Inquiry Summary Cards */}
              <div className="bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-5 space-y-3 shadow-xs">
                <div className="grid grid-cols-2 gap-3.5 text-xs">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">
                      Phone Number
                    </span>
                    <span className="font-semibold text-slate-900">
                      {selectedInquiry.phone}
                    </span>
                  </div>

                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">
                      Email Address
                    </span>
                    <span className="font-semibold text-slate-900 break-all">
                      {selectedInquiry.email || "Not provided"}
                    </span>
                  </div>

                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">
                      Destination / Tour
                    </span>
                    <span className="font-semibold text-amber-700">
                      {selectedInquiry.destination || selectedInquiry.packageTitle || "General Inquiry"}
                    </span>
                  </div>

                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">
                      Travel Date
                    </span>
                    <span className="font-semibold text-slate-900">
                      {selectedInquiry.travelDate || "Flexible dates"}
                    </span>
                  </div>

                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">
                      Travelers Breakdown
                    </span>
                    <span className="font-semibold text-slate-900">
                      {selectedInquiry.adults || "2"} Adults
                      {Number(selectedInquiry.kids) > 0 ? `, ${selectedInquiry.kids} Kids` : ""}
                    </span>
                  </div>

                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">
                      Budget Range
                    </span>
                    <span className="font-semibold text-slate-900">
                      {selectedInquiry.budget || "Not specified"}
                    </span>
                  </div>
                </div>

                <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                  <span>Source: <strong className="text-slate-800 capitalize">{selectedInquiry.source?.replace("-", " ")}</strong></span>
                  <span>Received: {new Date(selectedInquiry.createdAt).toLocaleString()}</span>
                </div>
              </div>

              {/* Traveler Message / Special Requests */}
              {selectedInquiry.message && (
                <div className="bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-5 shadow-xs">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
                    Traveler&apos;s Message / Request
                  </span>
                  <p className="text-xs text-slate-700 whitespace-pre-wrap leading-relaxed">
                    {selectedInquiry.message}
                  </p>
                </div>
              )}

              {/* Status & Follow-Up Management Form */}
              <div className="bg-white border border-slate-200/90 rounded-2xl p-5 space-y-4 shadow-xs">
                <span className="text-xs font-bold text-slate-900 block uppercase tracking-wider">
                  Lead Management & Notes
                </span>

                {/* Status Dropdown */}
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                    Lead Status
                  </label>
                  <select
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 cursor-pointer"
                  >
                    <option value="new">New (Needs follow-up)</option>
                    <option value="contacted">Contacted (In discussion)</option>
                    <option value="booked">Booked (Confirmed customer)</option>
                    <option value="cancelled">Cancelled (Declined/Spam)</option>
                  </select>
                </div>

                {/* Next Follow-Up Date */}
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                    Follow-Up Date
                  </label>
                  <input
                    type="date"
                    value={editFollowUpDate}
                    onChange={(e) => setEditFollowUpDate(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                  />
                </div>

                {/* Admin Internal Notes */}
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                    Internal Agent Notes
                  </label>
                  <textarea
                    rows={3}
                    value={editNotes}
                    onChange={(e) => setEditNotes(e.target.value)}
                    placeholder="E.g. Called client on WhatsApp. Sent Goa 4-star quote for ₹32,000. Customer will confirm by Friday."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                  />
                </div>

                {/* Save Feedback Alert */}
                {saveSuccess && (
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
                    <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                    <span>Inquiry changes saved successfully!</span>
                  </div>
                )}

                {/* Save Button */}
                <button
                  type="button"
                  onClick={handleSaveInquiry}
                  disabled={savingInquiry}
                  className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-amber-500/20 disabled:opacity-75 transition-all"
                >
                  {savingInquiry ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Saving Changes...</span>
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4" />
                      <span>Save Lead Updates</span>
                    </>
                  )}
                </button>
              </div>

              {/* Danger Zone: Delete Inquiry */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => handleDeleteInquiry(selectedInquiry._id)}
                  disabled={deletingId === selectedInquiry._id}
                  className="w-full py-2.5 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete This Lead Permanently</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function InquiriesPage() {
  return (
    <Suspense
      fallback={
        <div className="py-24 flex items-center justify-center text-slate-400">
          <Loader2 className="w-8 h-8 text-amber-400 animate-spin" />
        </div>
      }
    >
      <InquiriesContent />
    </Suspense>
  );
}
 