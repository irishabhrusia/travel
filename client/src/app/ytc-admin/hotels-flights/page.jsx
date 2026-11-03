"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Building,
  Plane,
  Plus,
  RefreshCw,
  Search,
  Edit,
  Trash2,
  Copy,
  Star,
  MapPin,
  Calendar,
  ArrowUp,
  ArrowDown,
  AlertCircle,
  Clock,
  Sparkles,
} from "lucide-react";
import {
  PageHeader,
  DataTable,
  ConfirmDialog,
  useToast,
  ToggleSwitch,
} from "../components";
import { hotelDealService } from "@/lib/adminService";
import { formatPrice } from "@/lib/prices";

export default function AdminHotelsFlightsPage() {
  const router = useRouter();
  const toast = useToast();

  const [activeTab, setActiveTab] = useState("hotel"); // "hotel" | "flight"
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [dealToDelete, setDealToDelete] = useState(null);
  const [isPermanentDelete, setIsPermanentDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [duplicatingId, setDuplicatingId] = useState(null);

  const fetchDeals = async () => {
    try {
      setLoading(true);
      const res = await hotelDealService.getAll();
      if (res.success) {
        setDeals(res.data.deals || []);
      } else {
        toast.error(res.message || "Failed to load stay deals");
      }
    } catch (err) {
      toast.error(err.message || "Failed to fetch deals");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDeals();
  }, []);

  const handleToggleActive = async (deal) => {
    const dealId = deal.id || deal._id;
    const newVal = !deal.isActive;
    setDeals((prev) =>
      prev.map((d) => ((d.id || d._id) === dealId ? { ...d, isActive: newVal } : d))
    );

    try {
      const res = await hotelDealService.toggle(dealId, "isActive", newVal);
      if (res.success) {
        toast.success(
          newVal ? `${deal.name} is now visible on site` : `${deal.name} moved to drafts`
        );
      } else {
        toast.error("Failed to update status");
        fetchDeals();
      }
    } catch {
      toast.error("Network error while updating deal");
      fetchDeals();
    }
  };

  const handleMoveOrder = async (dealId, direction) => {
    const listForTab = deals
      .filter((d) => (d.dealType || "hotel") === activeTab)
      .sort((a, b) => (a.order || 0) - (b.order || 0));

    const currentIndex = listForTab.findIndex((d) => (d.id || d._id) === dealId);
    if (currentIndex === -1) return;

    const targetIndex = direction === "up" ? currentIndex - 1 : currentIndex + 1;
    if (targetIndex < 0 || targetIndex >= listForTab.length) return;

    const [moved] = listForTab.splice(currentIndex, 1);
    listForTab.splice(targetIndex, 0, moved);

    const reorderPayload = listForTab.map((d, idx) => ({
      id: d.id || d._id,
      order: idx + 1,
    }));

    setDeals((prev) =>
      prev.map((d) => {
        const found = reorderPayload.find((p) => p.id === (d.id || d._id));
        return found ? { ...d, order: found.order } : d;
      })
    );

    try {
      await hotelDealService.reorder(reorderPayload);
      toast.success("Order updated successfully");
    } catch {
      toast.error("Failed to reorder deals");
      fetchDeals();
    }
  };

  const handleDuplicate = async (deal) => {
    const dealId = deal.id || deal._id;
    try {
      setDuplicatingId(dealId);
      const res = await hotelDealService.duplicate(dealId);
      if (res.success) {
        toast.success(`Duplicated "${deal.name}" as draft!`);
        fetchDeals();
      } else {
        toast.error(res.message || "Failed to duplicate deal");
      }
    } catch (err) {
      toast.error(err.message || "Error duplicating deal");
    } finally {
      setDuplicatingId(null);
    }
  };

  const openDeleteModal = (deal) => {
    setDealToDelete(deal);
    setIsPermanentDelete(!deal.isActive);
  };

  const handleDelete = async () => {
    if (!dealToDelete) return;
    const dealId = dealToDelete.id || dealToDelete._id;

    try {
      setDeleting(true);
      const res = await hotelDealService.delete(dealId, isPermanentDelete);
      if (res.success) {
        if (isPermanentDelete) {
          toast.success("Deal permanently removed");
          setDeals((prev) => prev.filter((d) => (d.id || d._id) !== dealId));
        } else {
          toast.success("Deal moved to draft (unlisted from site)");
          setDeals((prev) =>
            prev.map((d) => ((d.id || d._id) === dealId ? { ...d, isActive: false } : d))
          );
        }
        setDealToDelete(null);
      } else {
        toast.error(res.message || "Could not delete deal");
      }
    } catch {
      toast.error("Error deleting deal");
    } finally {
      setDeleting(false);
    }
  };

  // Group and count
  const hotelDeals = useMemo(
    () => deals.filter((d) => (d.dealType || "hotel") === "hotel"),
    [deals]
  );
  const flightDeals = useMemo(
    () => deals.filter((d) => d.dealType === "flight"),
    [deals]
  );

  const currentTabDeals = activeTab === "hotel" ? hotelDeals : flightDeals;

  const filteredDeals = useMemo(() => {
    let list = [...currentTabDeals];
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (d) =>
          d.name?.toLowerCase().includes(q) ||
          d.city?.toLowerCase().includes(q) ||
          d.fromCity?.toLowerCase().includes(q) ||
          d.toCity?.toLowerCase().includes(q) ||
          d.airline?.toLowerCase().includes(q)
      );
    }
    if (statusFilter === "live") {
      list = list.filter((d) => d.isActive);
    } else if (statusFilter === "draft") {
      list = list.filter((d) => !d.isActive);
    } else if (statusFilter === "expired") {
      list = list.filter((d) => d.isExpired);
    }
    return list;
  }, [currentTabDeals, search, statusFilter]);

  const hotelColumns = [
    {
      key: "deal",
      label: "Deal & Property",
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="w-14 h-10 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200">
            {row.image ? (
              <img
                src={row.image}
                alt={row.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-slate-400">
                <Building className="w-5 h-5" />
              </div>
            )}
          </div>
          <div className="min-w-0">
            <span className="font-bold text-slate-900 block truncate text-sm">
              {row.name}
            </span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="text-[11px] text-amber-600 font-semibold flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                <span>{row.city || "Destination"}</span>
              </span>
              {row.gallery?.length > 0 && (
                <span className="text-[10px] text-slate-400 font-medium">
                  • {row.gallery.length} photos
                </span>
              )}
            </div>
          </div>
        </div>
      ),
    },
    {
      key: "rating",
      label: "Rating & Class",
      render: (row) => (
        <div className="text-xs space-y-0.5">
          <div className="flex items-center gap-1 font-semibold text-slate-800">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>{row.starRating || 4}-Star Experience</span>
          </div>
          {row.amenities?.length > 0 && (
            <p className="text-[10px] text-slate-400 truncate max-w-xs">
              {row.amenities.slice(0, 2).join(", ")}
            </p>
          )}
        </div>
      ),
    },
    {
      key: "price",
      label: "Special Price",
      render: (row) => (
        <div className="font-bold text-slate-900 text-sm">
          {formatPrice(row.startingPrice || row.pricePerNight || 4999)}
          <span className="text-[10px] text-slate-400 font-normal ml-1">/ night</span>
        </div>
      ),
    },
    {
      key: "validity",
      label: "Validity",
      render: (row) => {
        if (!row.validTill) {
          return <span className="text-xs text-slate-400">No Expiry</span>;
        }
        const isExp = row.isExpired;
        return (
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-slate-600 flex items-center gap-1">
              <Calendar className="w-3 h-3 text-slate-400" />
              {new Date(row.validTill).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
              })}
            </span>
            {isExp && (
              <span className="px-1.5 py-0.5 rounded text-[9px] font-black uppercase tracking-wider bg-rose-100 text-rose-700 border border-rose-300">
                Expired
              </span>
            )}
          </div>
        );
      },
    },
    {
      key: "isActive",
      label: "Status",
      render: (row) => (
        <div className="flex items-center gap-2">
          <ToggleSwitch
            checked={Boolean(row.isActive)}
            onChange={() => handleToggleActive(row)}
            ariaLabel={`Toggle status for ${row.name}`}
          />
          <span
            className={`text-xs font-bold ${
              row.isActive ? "text-emerald-700" : "text-slate-400"
            }`}
          >
            {row.isActive ? "Live" : "Draft"}
          </span>
        </div>
      ),
    },
    {
      key: "order",
      label: "Order",
      render: (row, idx) => (
        <div className="flex items-center gap-1">
          <span className="text-xs font-bold text-slate-600 w-5 text-center">
            {row.order || idx + 1}
          </span>
          <div className="flex flex-col">
            <button
              onClick={() => handleMoveOrder(row.id || row._id, "up")}
              disabled={idx === 0}
              className="p-1 text-slate-400 hover:text-slate-900 disabled:opacity-20 cursor-pointer"
              title="Move up"
            >
              <ArrowUp className="w-3 h-3" />
            </button>
            <button
              onClick={() => handleMoveOrder(row.id || row._id, "down")}
              disabled={idx === filteredDeals.length - 1}
              className="p-1 text-slate-400 hover:text-slate-900 disabled:opacity-20 cursor-pointer"
              title="Move down"
            >
              <ArrowDown className="w-3 h-3" />
            </button>
          </div>
        </div>
      ),
    },
    {
      key: "actions",
      label: "Actions",
      className: "text-right",
      render: (row) => {
        const rowId = row.id || row._id;
        return (
          <div className="flex items-center justify-end gap-1.5">
            <Link
              href={`/ytc-admin/hotels-flights/${rowId}`}
              className="p-2 rounded-xl text-slate-500 hover:text-amber-600 hover:bg-amber-50 transition-colors"
              title="Edit deal"
            >
              <Edit className="w-4 h-4" />
            </Link>

            <button
              onClick={() => handleDuplicate(row)}
              disabled={duplicatingId === rowId}
              className="p-2 rounded-xl text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors cursor-pointer"
              title="Duplicate as draft"
            >
              <Copy className="w-4 h-4" />
            </button>

            <button
              onClick={() => openDeleteModal(row)}
              className={`p-2 rounded-xl transition-colors cursor-pointer ${
                row.isActive
                  ? "text-slate-400 hover:text-amber-700 hover:bg-amber-50"
                  : "text-rose-500 hover:text-rose-700 hover:bg-rose-50"
              }`}
              title={row.isActive ? "Move to draft" : "Permanently delete"}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        );
      },
    },
  ];

  const flightColumns = [
    {
      key: "flight",
      label: "Flight Route & Airline",
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-300/40 text-amber-700 flex items-center justify-center font-bold text-sm shrink-0">
            <Plane className="w-5 h-5 text-amber-600 transform -rotate-45" />
          </div>
          <div className="min-w-0">
            <span className="font-bold text-slate-900 block truncate text-sm">
              {row.fromCity} ➔ {row.toCity}
            </span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="text-[11px] text-slate-500 font-semibold">
                {row.airline || "Carrier"}
              </span>
              <span className="text-[9px] font-black uppercase tracking-wider px-1.5 py-0.2 rounded bg-blue-50 text-blue-700 border border-blue-200">
                {row.tripType === "round-trip" ? "Round Trip" : "One Way"}
              </span>
            </div>
          </div>
        </div>
      ),
    },
    {
      key: "price",
      label: "Starting Fare",
      render: (row) => (
        <div className="font-bold text-slate-900 text-sm">
          {formatPrice(row.startingPrice || 2999)}
          <span className="text-[10px] text-slate-400 font-normal ml-1">onwards</span>
        </div>
      ),
    },
    {
      key: "validity",
      label: "Validity",
      render: (row) => {
        if (!row.validTill) {
          return <span className="text-xs text-slate-400">Ongoing Offer</span>;
        }
        const isExp = row.isExpired;
        return (
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-slate-600 flex items-center gap-1">
              <Calendar className="w-3 h-3 text-slate-400" />
              {new Date(row.validTill).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
              })}
            </span>
            {isExp && (
              <span className="px-1.5 py-0.5 rounded text-[9px] font-black uppercase tracking-wider bg-rose-100 text-rose-700 border border-rose-300">
                Expired
              </span>
            )}
          </div>
        );
      },
    },
    {
      key: "isActive",
      label: "Status",
      render: (row) => (
        <div className="flex items-center gap-2">
          <ToggleSwitch
            checked={Boolean(row.isActive)}
            onChange={() => handleToggleActive(row)}
            ariaLabel={`Toggle status for ${row.name}`}
          />
          <span
            className={`text-xs font-bold ${
              row.isActive ? "text-emerald-700" : "text-slate-400"
            }`}
          >
            {row.isActive ? "Live" : "Draft"}
          </span>
        </div>
      ),
    },
    {
      key: "order",
      label: "Order",
      render: (row, idx) => (
        <div className="flex items-center gap-1">
          <span className="text-xs font-bold text-slate-600 w-5 text-center">
            {row.order || idx + 1}
          </span>
          <div className="flex flex-col">
            <button
              onClick={() => handleMoveOrder(row.id || row._id, "up")}
              disabled={idx === 0}
              className="p-1 text-slate-400 hover:text-slate-900 disabled:opacity-20 cursor-pointer"
              title="Move up"
            >
              <ArrowUp className="w-3 h-3" />
            </button>
            <button
              onClick={() => handleMoveOrder(row.id || row._id, "down")}
              disabled={idx === filteredDeals.length - 1}
              className="p-1 text-slate-400 hover:text-slate-900 disabled:opacity-20 cursor-pointer"
              title="Move down"
            >
              <ArrowDown className="w-3 h-3" />
            </button>
          </div>
        </div>
      ),
    },
    {
      key: "actions",
      label: "Actions",
      className: "text-right",
      render: (row) => {
        const rowId = row.id || row._id;
        return (
          <div className="flex items-center justify-end gap-1.5">
            <Link
              href={`/ytc-admin/hotels-flights/${rowId}`}
              className="p-2 rounded-xl text-slate-500 hover:text-amber-600 hover:bg-amber-50 transition-colors"
              title="Edit flight deal"
            >
              <Edit className="w-4 h-4" />
            </Link>

            <button
              onClick={() => handleDuplicate(row)}
              disabled={duplicatingId === rowId}
              className="p-2 rounded-xl text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors cursor-pointer"
              title="Duplicate as draft"
            >
              <Copy className="w-4 h-4" />
            </button>

            <button
              onClick={() => openDeleteModal(row)}
              className={`p-2 rounded-xl transition-colors cursor-pointer ${
                row.isActive
                  ? "text-slate-400 hover:text-amber-700 hover:bg-amber-50"
                  : "text-rose-500 hover:text-rose-700 hover:bg-rose-50"
              }`}
              title={row.isActive ? "Move to draft" : "Permanently delete"}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        );
      },
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Hotels & Flight Deals"
        subtitle="Manage featured luxury stay packages, resort tie-ups, and special airline fares."
        actions={
          <div className="flex items-center gap-2">
            <button
              onClick={fetchDeals}
              className="p-2.5 rounded-2xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 shadow-xs cursor-pointer"
              title="Refresh list"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <Link
              href="/ytc-admin/hotels-flights/new?type=hotel"
              className="btn-gold inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-black shadow-md shadow-amber-500/20 hover:scale-102 transition-transform cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Hotel Deal</span>
            </Link>
            <Link
              href="/ytc-admin/hotels-flights/new?type=flight"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-black bg-slate-900 hover:bg-slate-800 text-amber-400 border border-slate-800 shadow-md hover:scale-102 transition-transform cursor-pointer"
            >
              <Plane className="w-4 h-4 text-amber-400" />
              <span>Add Flight Deal</span>
            </Link>
          </div>
        }
      />

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200">
        <button
          onClick={() => setActiveTab("hotel")}
          className={`flex items-center gap-2 px-5 py-3 text-xs font-bold border-b-2 transition-all cursor-pointer ${
            activeTab === "hotel"
              ? "border-amber-500 text-amber-600"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          <Building className="w-4 h-4" />
          <span>Hotels &amp; Resort Deals</span>
          <span className="px-2 py-0.5 rounded-full text-[10px] bg-slate-100 text-slate-700">
            {hotelDeals.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab("flight")}
          className={`flex items-center gap-2 px-5 py-3 text-xs font-bold border-b-2 transition-all cursor-pointer ${
            activeTab === "flight"
              ? "border-amber-500 text-amber-600"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          <Plane className="w-4 h-4" />
          <span>Special Flight Deals</span>
          <span className="px-2 py-0.5 rounded-full text-[10px] bg-slate-100 text-slate-700">
            {flightDeals.length}
          </span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={
              activeTab === "hotel"
                ? "Search hotels by name or city..."
                : "Search flights by route or airline..."
            }
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none cursor-pointer"
          >
            <option value="all">All Statuses</option>
            <option value="live">Live Only</option>
            <option value="draft">Draft Only</option>
            <option value="expired">Expired Offers</option>
          </select>
        </div>
      </div>

      {/* Data Table */}
      <DataTable
        columns={activeTab === "hotel" ? hotelColumns : flightColumns}
        data={filteredDeals}
        loading={loading}
        emptyTitle={`No ${activeTab === "hotel" ? "hotel stays" : "flight deals"} found`}
        emptyDescription={`Add a new ${activeTab} deal to display special rates on the website.`}
      />

      {/* Delete / Unpublish Confirmation Dialog */}
      <ConfirmDialog
        isOpen={Boolean(dealToDelete)}
        title={isPermanentDelete ? "Permanently Delete Deal?" : "Unlist Deal (Move to Draft)?"}
        message={
          isPermanentDelete
            ? `Are you sure you want to PERMANENTLY remove "${dealToDelete?.name}"? All details will be erased from the database and cannot be recovered.`
            : `Are you sure you want to unlist "${dealToDelete?.name}"? It will be moved to Drafts and hidden from the public website.`
        }
        confirmText={isPermanentDelete ? "Delete Permanently" : "Move to Draft"}
        confirmVariant={isPermanentDelete ? "danger" : "warning"}
        loading={deleting}
        onCancel={() => setDealToDelete(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
