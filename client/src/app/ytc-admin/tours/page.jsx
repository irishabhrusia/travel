"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  Compass,
  Plus,
  Edit2,
  Trash2,
  ArrowUp,
  ArrowDown,
  Star,
  RefreshCw,
  Clock,
  MapPin,
  ExternalLink,
} from "lucide-react";
import { tourService } from "@/lib/adminService";
import { formatINR } from "@/lib/prices";
import {
  PageHeader,
  DataTable,
  StatusBadge,
  ToggleSwitch,
  ConfirmDialog,
  useToast,
} from "../components";

export default function AdminToursListPage() {
  const toast = useToast();
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all");
  const [deleteModal, setDeleteModal] = useState(null); // { item, permanent: boolean }
  const [actionLoadingId, setActionLoadingId] = useState(null);

  const fetchPackages = useCallback(async () => {
    setLoading(true);
    try {
      const res = await tourService.getAll({
        limit: 100,
        category: activeTab === "all" ? undefined : activeTab,
      });
      if (res?.success && res?.data) {
        setPackages(res.data.packages || []);
      }
    } catch (err) {
      toast.error(err.message || "Failed to load tour packages");
    } finally {
      setLoading(false);
    }
  }, [activeTab, toast]);

  useEffect(() => {
    fetchPackages();
  }, [fetchPackages]);

  // Toggle Featured or Active status
  const handleToggle = async (id, field, currentValue) => {
    setActionLoadingId(id);
    const newValue = !currentValue;
    try {
      const res = await tourService.toggle(id, field, newValue);
      if (res?.success) {
        setPackages((prev) =>
          prev.map((p) => (p._id === id ? { ...p, [field]: newValue } : p))
        );
        toast.success(`Updated ${field === "isActive" ? "Publish status" : "Featured status"}`);
      }
    } catch (err) {
      toast.error(err.message || "Failed to update package");
    } finally {
      setActionLoadingId(null);
    }
  };

  // Reorder single step up or down
  const handleMoveOrder = async (index, direction) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= packages.length) return;

    const listCopy = [...packages];
    const current = listCopy[index];
    const target = listCopy[targetIndex];

    const currentOrder = current.order ?? index + 1;
    const targetOrder = target.order ?? targetIndex + 1;

    listCopy[index] = { ...target, order: currentOrder };
    listCopy[targetIndex] = { ...current, order: targetOrder };
    setPackages(listCopy);

    try {
      await tourService.reorder([
        { id: current._id, order: targetOrder },
        { id: target._id, order: currentOrder },
      ]);
      toast.success("Order updated");
    } catch (err) {
      toast.error("Failed to reorder. Reverting...");
      fetchPackages();
    }
  };

  // Confirm delete handler
  const handleConfirmDelete = async () => {
    if (!deleteModal) return;
    const { item, permanent } = deleteModal;
    try {
      const res = await tourService.delete(item._id, permanent);
      if (res?.success) {
        if (permanent) {
          setPackages((prev) => prev.filter((p) => p._id !== item._id));
          toast.success("Package permanently deleted");
        } else {
          setPackages((prev) =>
            prev.map((p) => (p._id === item._id ? { ...p, isActive: false } : p))
          );
          toast.success("Package deactivated (soft deleted)");
        }
      }
    } catch (err) {
      toast.error(err.message || "Failed to delete package");
    } finally {
      setDeleteModal(null);
    }
  };

  const columns = [
    {
      header: "Tour Package",
      accessor: "title",
      render: (pkg) => (
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 overflow-hidden shrink-0 relative">
            <img
              src={pkg.coverImage || pkg.gallery?.[0] || "/placeholder-travel.jpg"}
              alt={pkg.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.src =
                  "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=200&q=80";
              }}
            />
          </div>
          <div className="min-w-0 max-w-[280px]">
            <Link
              href={`/ytc-admin/tours/${pkg._id}`}
              className="font-bold text-slate-900 hover:text-amber-600 transition-colors truncate block text-xs sm:text-sm"
            >
              {pkg.title}
            </Link>
            <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-0.5">
              <span className="flex items-center gap-1 font-medium text-slate-500">
                <Clock className="w-3 h-3 text-slate-400" />
                {pkg.duration}
              </span>
              <span>•</span>
              <span className="truncate">{pkg.destinationName || "Custom Destination"}</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      header: "Category",
      accessor: "category",
      render: (pkg) => (
        <span
          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold capitalize border ${
            pkg.category === "domestic"
              ? "bg-sky-50 text-sky-800 border-sky-200"
              : "bg-purple-50 text-purple-800 border-purple-200"
          }`}
        >
          {pkg.category}
        </span>
      ),
    },
    {
      header: "Price (INR)",
      accessor: "price",
      render: (pkg) => (
        <div>
          {pkg.discountedPrice ? (
            <div className="space-y-0.5">
              <span className="font-heading font-black text-xs text-slate-900 block">
                {formatINR(pkg.discountedPrice)}
              </span>
              <span className="text-[10px] text-slate-400 line-through">
                {formatINR(pkg.price)}
              </span>
            </div>
          ) : (
            <span className="font-heading font-black text-xs text-slate-900">
              {formatINR(pkg.price)}
            </span>
          )}
        </div>
      ),
    },
    {
      header: "Featured",
      accessor: "isFeatured",
      render: (pkg) => (
        <button
          type="button"
          onClick={() => handleToggle(pkg._id, "isFeatured", pkg.isFeatured)}
          disabled={actionLoadingId === pkg._id}
          className={`p-1.5 rounded-xl border transition-all cursor-pointer ${
            pkg.isFeatured
              ? "bg-amber-50 text-amber-600 border-amber-300 shadow-xs"
              : "bg-slate-50 text-slate-400 border-slate-200 hover:text-amber-500"
          }`}
          title={pkg.isFeatured ? "Featured on Home" : "Click to mark as featured"}
        >
          <Star className={`w-3.5 h-3.5 ${pkg.isFeatured ? "fill-amber-400" : ""}`} />
        </button>
      ),
    },
    {
      header: "Status",
      accessor: "isActive",
      render: (pkg) => (
        <ToggleSwitch
          size="sm"
          checked={Boolean(pkg.isActive)}
          onChange={() => handleToggle(pkg._id, "isActive", pkg.isActive)}
          disabled={actionLoadingId === pkg._id}
        />
      ),
    },
    {
      header: "Order",
      accessor: "order",
      render: (pkg, idx) => (
        <div className="flex items-center gap-1 text-slate-400">
          <span className="w-5 text-center font-bold text-[11px] text-slate-600">
            {pkg.order ?? idx + 1}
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
            disabled={idx === packages.length - 1}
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
      render: (pkg) => (
        <div className="flex items-center justify-end gap-1.5">
          <Link
            href={`/ytc-admin/tours/${pkg._id}`}
            className="p-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-900 transition-colors shadow-2xs"
            title="Edit Package"
          >
            <Edit2 className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={() =>
              setDeleteModal({
                item: pkg,
                permanent: !pkg.isActive,
              })
            }
            className="p-1.5 rounded-xl border border-slate-200 bg-white hover:bg-rose-50 text-slate-400 hover:text-rose-600 transition-colors shadow-2xs cursor-pointer"
            title={pkg.isActive ? "Deactivate (Soft Delete)" : "Permanent Delete"}
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      ),
    },
  ];

  // Mobile card view
  const renderMobileCard = (pkg, idx) => (
    <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-xs space-y-3">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 overflow-hidden shrink-0">
            <img
              src={pkg.coverImage || pkg.gallery?.[0] || "/placeholder-travel.jpg"}
              alt={pkg.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <Link
              href={`/ytc-admin/tours/${pkg._id}`}
              className="font-bold text-slate-900 text-xs truncate block"
            >
              {pkg.title}
            </Link>
            <span className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
              <Clock className="w-3 h-3" />
              {pkg.duration} • {formatINR(pkg.discountedPrice || pkg.price)}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => handleToggle(pkg._id, "isFeatured", pkg.isFeatured)}
          className={`p-1.5 rounded-lg border ${
            pkg.isFeatured ? "bg-amber-50 text-amber-600 border-amber-300" : "bg-slate-50 text-slate-400 border-slate-200"
          }`}
        >
          <Star className={`w-3.5 h-3.5 ${pkg.isFeatured ? "fill-amber-400" : ""}`} />
        </button>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
        <div className="flex items-center gap-2">
          <StatusBadge status={pkg.isActive} type="active" />
          <span className="text-[10px] text-slate-400">#{pkg.order ?? idx + 1}</span>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href={`/ytc-admin/tours/${pkg._id}`}
            className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"
          >
            Edit
          </Link>
          <button
            onClick={() => setDeleteModal({ item: pkg, permanent: !pkg.isActive })}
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
        title="Tour Packages"
        subtitle="Manage and organize domestic and international holiday itineraries with real-time live preview."
        actions={
          <div className="flex items-center gap-2">
            <button
              onClick={fetchPackages}
              className="p-2.5 rounded-2xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 shadow-xs cursor-pointer"
              title="Refresh list"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <Link
              href="/ytc-admin/tours/new"
              className="btn-gold inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-black shadow-md shadow-amber-500/20 hover:scale-102 transition-transform cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Tour Package</span>
            </Link>
          </div>
        }
      />

      <DataTable
        columns={columns}
        data={packages}
        loading={loading}
        searchPlaceholder="Search packages by title, duration or city..."
        searchKeys={["title", "destinationName", "duration"]}
        filterTabs={[
          { label: "All Packages", value: "all", count: packages.length },
          {
            label: "Domestic",
            value: "domestic",
            count: packages.filter((p) => p.category === "domestic").length,
          },
          {
            label: "International",
            value: "international",
            count: packages.filter((p) => p.category === "international").length,
          },
        ]}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        renderMobileCard={renderMobileCard}
        emptyTitle="No tour packages found"
        emptyDescription="Create your first holiday package or clear filters."
        emptyActionLabel="+ Create Tour Package"
        onEmptyAction={() => (window.location.href = "/ytc-admin/tours/new")}
      />

      {/* Confirmation Dialog */}
      <ConfirmDialog
        isOpen={Boolean(deleteModal)}
        title={
          deleteModal?.permanent
            ? "Permanently Delete Tour Package?"
            : "Deactivate Tour Package?"
        }
        description={
          deleteModal?.permanent
            ? `Are you sure you want to completely erase "${deleteModal?.item?.title}"? This cannot be undone.`
            : `"${deleteModal?.item?.title}" will be hidden from the public website (draft mode). You can reactivate or permanently delete it later.`
        }
        confirmText={deleteModal?.permanent ? "Delete Forever" : "Deactivate"}
        isDestructive={true}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteModal(null)}
      />
    </div>
  );
}
