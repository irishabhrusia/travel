"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  MapPin,
  Plus,
  Edit2,
  Trash2,
  ArrowUp,
  ArrowDown,
  Flame,
  Star,
  RefreshCw,
  ExternalLink,
} from "lucide-react";
import { destinationService } from "@/lib/adminService";
import { formatINR } from "@/lib/prices";
import {
  PageHeader,
  DataTable,
  StatusBadge,
  ToggleSwitch,
  ConfirmDialog,
  useToast,
} from "../components";

export default function AdminDestinationsListPage() {
  const toast = useToast();
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all");
  const [deleteModal, setDeleteModal] = useState(null); // { item, permanent: boolean }
  const [actionLoadingId, setActionLoadingId] = useState(null);

  const fetchDestinations = useCallback(async () => {
    setLoading(true);
    try {
      const res = await destinationService.getAll({
        limit: 100,
        category: activeTab === "all" ? undefined : activeTab,
      });
      if (res?.success && res?.data) {
        setDestinations(res.data.destinations || []);
      }
    } catch (err) {
      toast.error(err.message || "Failed to load destinations");
    } finally {
      setLoading(false);
    }
  }, [activeTab, toast]);

  useEffect(() => {
    fetchDestinations();
  }, [fetchDestinations]);

  // Toggle Famous or Active status
  const handleToggle = async (id, field, currentValue) => {
    setActionLoadingId(id);
    const newValue = !currentValue;
    try {
      const res = await destinationService.toggle(id, field, newValue);
      if (res?.success) {
        setDestinations((prev) =>
          prev.map((d) => (d._id === id ? { ...d, [field]: newValue } : d))
        );
        toast.success(`Updated ${field === "isActive" ? "Publish status" : "Famous badge"}`);
      }
    } catch (err) {
      toast.error(err.message || "Failed to update destination");
    } finally {
      setActionLoadingId(null);
    }
  };

  // Reorder single step up or down
  const handleMoveOrder = async (index, direction) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= destinations.length) return;

    const listCopy = [...destinations];
    const current = listCopy[index];
    const target = listCopy[targetIndex];

    const currentOrder = current.order ?? index + 1;
    const targetOrder = target.order ?? targetIndex + 1;

    listCopy[index] = { ...target, order: currentOrder };
    listCopy[targetIndex] = { ...current, order: targetOrder };
    setDestinations(listCopy);

    try {
      await destinationService.reorder([
        { id: current._id, order: targetOrder },
        { id: target._id, order: currentOrder },
      ]);
      toast.success("Order updated");
    } catch (err) {
      toast.error("Failed to reorder. Reverting...");
      fetchDestinations();
    }
  };

  // Confirm delete handler
  const handleConfirmDelete = async () => {
    if (!deleteModal) return;
    const { item, permanent } = deleteModal;
    try {
      const res = await destinationService.delete(item._id, permanent);
      if (res?.success) {
        if (permanent) {
          setDestinations((prev) => prev.filter((d) => d._id !== item._id));
          toast.success("Destination permanently deleted");
        } else {
          setDestinations((prev) =>
            prev.map((d) => (d._id === item._id ? { ...d, isActive: false } : d))
          );
          toast.success("Destination deactivated (soft deleted)");
        }
      }
    } catch (err) {
      toast.error(err.message || "Failed to delete destination");
    } finally {
      setDeleteModal(null);
    }
  };

  const columns = [
    {
      header: "Destination",
      accessor: "name",
      render: (dest) => (
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 overflow-hidden shrink-0 relative">
            <img
              src={dest.gallery?.[0] || dest.image || "/placeholder-travel.jpg"}
              alt={dest.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.src =
                  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=200&q=80";
              }}
            />
          </div>
          <div className="min-w-0 max-w-[260px]">
            <Link
              href={`/ytc-admin/destinations/${dest._id}`}
              className="font-bold text-slate-900 hover:text-amber-600 transition-colors truncate block text-xs sm:text-sm"
            >
              {dest.name}
            </Link>
            <span className="text-[11px] text-slate-400 block truncate mt-0.5">
              {dest.stateOrCountry || "India"} • {dest.tagline || "Travel Getaway"}
            </span>
          </div>
        </div>
      ),
    },
    {
      header: "Category",
      accessor: "category",
      render: (dest) => (
        <span
          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold capitalize border ${
            dest.category === "india"
              ? "bg-amber-50 text-amber-800 border-amber-200"
              : "bg-indigo-50 text-indigo-800 border-indigo-200"
          }`}
        >
          {dest.category === "india" ? "India" : "International"}
        </span>
      ),
    },
    {
      header: "Starting From",
      accessor: "startingPrice",
      render: (dest) => (
        <span className="font-heading font-black text-xs text-slate-900">
          {formatINR(dest.startingPrice)}
        </span>
      ),
    },
    {
      header: "Rating",
      accessor: "rating",
      render: (dest) => (
        <div className="flex items-center gap-1 text-slate-700 font-bold text-xs">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
          <span>{dest.rating ? dest.rating.toFixed(1) : "4.8"}</span>
        </div>
      ),
    },
    {
      header: "Famous",
      accessor: "isFamous",
      render: (dest) => (
        <button
          type="button"
          onClick={() => handleToggle(dest._id, "isFamous", dest.isFamous)}
          disabled={actionLoadingId === dest._id}
          className={`p-1.5 rounded-xl border transition-all cursor-pointer ${
            dest.isFamous
              ? "bg-orange-50 text-orange-600 border-orange-300 shadow-xs"
              : "bg-slate-50 text-slate-400 border-slate-200 hover:text-orange-500"
          }`}
          title={dest.isFamous ? "Featured as Famous City" : "Click to mark as famous"}
        >
          <Flame className={`w-3.5 h-3.5 ${dest.isFamous ? "fill-orange-400" : ""}`} />
        </button>
      ),
    },
    {
      header: "Status",
      accessor: "isActive",
      render: (dest) => (
        <ToggleSwitch
          size="sm"
          checked={Boolean(dest.isActive)}
          onChange={() => handleToggle(dest._id, "isActive", dest.isActive)}
          disabled={actionLoadingId === dest._id}
        />
      ),
    },
    {
      header: "Order",
      accessor: "order",
      render: (dest, idx) => (
        <div className="flex items-center gap-1 text-slate-400">
          <span className="w-5 text-center font-bold text-[11px] text-slate-600">
            {dest.order ?? idx + 1}
          </span>
          <button
            type="button"
            onClick={() => handleMoveOrder(idx, -1)}
            disabled={idx === 0}
            className="p-1 rounded hover:bg-slate-100 disabled:opacity-20 cursor-pointer text-slate-600"
            title="Move up"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => handleMoveOrder(idx, 1)}
            disabled={idx === destinations.length - 1}
            className="p-1 rounded hover:bg-slate-100 disabled:opacity-20 cursor-pointer text-slate-600"
            title="Move down"
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
        </div>
      ),
    },
    {
      header: "Actions",
      align: "right",
      render: (dest) => (
        <div className="flex items-center justify-end gap-1.5">
          <Link
            href={`/ytc-admin/destinations/${dest._id}`}
            className="p-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-900 transition-colors shadow-2xs"
            title="Edit Destination"
          >
            <Edit2 className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={() =>
              setDeleteModal({
                item: dest,
                permanent: !dest.isActive,
              })
            }
            className="p-1.5 rounded-xl border border-slate-200 bg-white hover:bg-rose-50 text-slate-400 hover:text-rose-600 transition-colors shadow-2xs cursor-pointer"
            title={dest.isActive ? "Deactivate (Soft Delete)" : "Permanent Delete"}
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      ),
    },
  ];

  // Mobile card view
  const renderMobileCard = (dest, idx) => (
    <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-xs space-y-3">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 overflow-hidden shrink-0">
            <img
              src={dest.gallery?.[0] || dest.image || "/placeholder-travel.jpg"}
              alt={dest.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <Link
              href={`/ytc-admin/destinations/${dest._id}`}
              className="font-bold text-slate-900 text-xs truncate block"
            >
              {dest.name}
            </Link>
            <span className="text-[11px] text-slate-400 block mt-0.5">
              {dest.stateOrCountry} • From {formatINR(dest.startingPrice)}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => handleToggle(dest._id, "isFamous", dest.isFamous)}
          className={`p-1.5 rounded-lg border ${
            dest.isFamous ? "bg-orange-50 text-orange-600 border-orange-300" : "bg-slate-50 text-slate-400 border-slate-200"
          }`}
        >
          <Flame className={`w-3.5 h-3.5 ${dest.isFamous ? "fill-orange-400" : ""}`} />
        </button>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
        <div className="flex items-center gap-2">
          <StatusBadge status={dest.isActive} type="active" />
          <span className="text-[10px] text-slate-400">#{dest.order ?? idx + 1}</span>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href={`/ytc-admin/destinations/${dest._id}`}
            className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"
          >
            Edit
          </Link>
          <button
            onClick={() => setDeleteModal({ item: dest, permanent: !dest.isActive })}
            className="p-1.5 rounded-xl text-slate-400 hover:text-rose-600"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Destinations Catalog"
        subtitle="Manage all domestic and international destinations with photos, landmark galleries, and live cards."
        actions={
          <div className="flex items-center gap-2">
            <button
              onClick={fetchDestinations}
              className="p-2.5 rounded-2xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 shadow-xs cursor-pointer"
              title="Refresh list"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <Link
              href="/ytc-admin/destinations/new"
              className="btn-gold inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-black shadow-md shadow-amber-500/20 hover:scale-102 transition-transform cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Destination</span>
            </Link>
          </div>
        }
      />

      <DataTable
        columns={columns}
        data={destinations}
        loading={loading}
        searchPlaceholder="Search destinations by city, state or country..."
        searchKeys={["name", "stateOrCountry", "tagline"]}
        filterTabs={[
          { label: "All Destinations", value: "all", count: destinations.length },
          {
            label: "India",
            value: "india",
            count: destinations.filter((d) => d.category === "india").length,
          },
          {
            label: "International",
            value: "foreign",
            count: destinations.filter((d) => d.category === "foreign").length,
          },
        ]}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        renderMobileCard={renderMobileCard}
        emptyTitle="No destinations found"
        emptyDescription="Get started by creating your first travel destination."
        emptyActionLabel="+ Add Destination"
        onEmptyAction={() => (window.location.href = "/ytc-admin/destinations/new")}
      />

      {/* Confirmation Dialog */}
      <ConfirmDialog
        isOpen={Boolean(deleteModal)}
        title={
          deleteModal?.permanent
            ? "Permanently Delete Destination?"
            : "Deactivate Destination?"
        }
        description={
          deleteModal?.permanent
            ? `Are you sure you want to completely erase "${deleteModal?.item?.name}"? All associated gallery links will be removed.`
            : `"${deleteModal?.item?.name}" will be hidden from the public website (draft mode). You can reactivate or permanently delete it later.`
        }
        confirmText={deleteModal?.permanent ? "Delete Forever" : "Deactivate"}
        isDestructive={true}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteModal(null)}
      />
    </div>
  );
}
