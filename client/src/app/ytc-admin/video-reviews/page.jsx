"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  Video,
  Plus,
  Edit2,
  Trash2,
  ArrowUp,
  ArrowDown,
  Star,
  RefreshCw,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import { videoReviewService } from "@/lib/adminService";
import {
  PageHeader,
  DataTable,
  StatusBadge,
  ToggleSwitch,
  ConfirmDialog,
  useToast,
} from "../components";
import { parseVideoUrl } from "@/lib/youtube";

export default function AdminVideoReviewsListPage() {
  const toast = useToast();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteModal, setDeleteModal] = useState(null);

  const fetchReviews = useCallback(async () => {
    setLoading(true);
    try {
      const res = await videoReviewService.getAll();
      if (res?.success && res?.data) {
        setReviews(res.data.reviews || []);
      }
    } catch (err) {
      toast.error(err.message || "Failed to load video reviews");
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  const handleToggle = async (id, field, currentValue) => {
    const newValue = !currentValue;
    try {
      const res = await videoReviewService.toggle(id, field, newValue);
      if (res?.success) {
        setReviews((prev) =>
          prev.map((r) => (r.id === id ? { ...r, [field]: newValue } : r))
        );
        toast.success(`Updated ${field}`);
      }
    } catch (err) {
      toast.error(err.message || "Failed to update review");
    }
  };

  const handleMoveOrder = async (index, direction) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= reviews.length) return;

    const listCopy = [...reviews];
    const current = listCopy[index];
    const target = listCopy[targetIndex];

    const currentOrder = current.order ?? index + 1;
    const targetOrder = target.order ?? targetIndex + 1;

    listCopy[index] = { ...target, order: currentOrder };
    listCopy[targetIndex] = { ...current, order: targetOrder };
    setReviews(listCopy);

    try {
      await videoReviewService.reorder([
        { id: current.id, order: targetOrder },
        { id: target.id, order: currentOrder },
      ]);
      toast.success("Order updated");
    } catch (err) {
      toast.error("Failed to reorder. Reverting...");
      fetchReviews();
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteModal) return;
    try {
      const res = await videoReviewService.delete(deleteModal.id);
      if (res?.success) {
        setReviews((prev) => prev.filter((r) => r.id !== deleteModal.id));
        toast.success("Video review deleted");
      }
    } catch (err) {
      toast.error(err.message || "Failed to delete review");
    } finally {
      setDeleteModal(null);
    }
  };

  const columns = [
    {
      header: "Traveler Review",
      accessor: "customerName",
      render: (rev) => {
        const vInfo = parseVideoUrl(rev.youtubeUrl);
        const thumbSrc = rev.coverImage || vInfo?.thumbnailUrl || "/hero-beach.jpg";
        return (
          <div className="flex items-center gap-3">
            <div className="w-10 h-14 rounded-xl bg-slate-900 border border-slate-200 overflow-hidden shrink-0 relative">
              <img
                src={thumbSrc}
                alt={rev.customerName}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="min-w-0 max-w-[240px]">
              <Link
                href={`/ytc-admin/video-reviews/${rev.id}`}
                className="font-bold text-slate-900 hover:text-amber-600 transition-colors truncate block text-xs sm:text-sm"
              >
                {rev.customerName}
              </Link>
              <div className="flex items-center gap-1.5 mt-0.5">
                {vInfo?.platform === "instagram" ? (
                  <span className="text-[9px] font-bold text-purple-600 bg-purple-50 px-1.5 py-0.2 rounded border border-purple-200">
                    Insta Reel
                  </span>
                ) : (
                  <span className="text-[9px] font-bold text-red-600 bg-red-50 px-1.5 py-0.2 rounded border border-red-200">
                    YouTube
                  </span>
                )}
                <span className="text-[11px] text-slate-500 truncate">
                  {rev.city} • <strong className="text-slate-700">{rev.tripName}</strong>
                </span>
              </div>
            </div>
          </div>
        );
      },
    },
    {
      header: "Rating",
      accessor: "rating",
      render: (rev) => (
        <div className="flex items-center gap-1 text-amber-500 font-bold text-xs">
          <Star className="w-3.5 h-3.5 fill-current" />
          <span>{rev.rating || 5} / 5</span>
        </div>
      ),
    },
    {
      header: "Verified",
      accessor: "isVerified",
      render: (rev) => (
        <button
          type="button"
          onClick={() => handleToggle(rev.id, "isVerified", rev.isVerified)}
          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border transition-colors cursor-pointer flex items-center gap-1 ${
            rev.isVerified
              ? "bg-blue-50 text-blue-700 border-blue-200"
              : "bg-slate-50 text-slate-400 border-slate-200 hover:text-slate-600"
          }`}
          title="Click to toggle verified traveler badge"
        >
          <ShieldCheck className="w-3 h-3" />
          <span>{rev.isVerified ? "Verified" : "Unverified"}</span>
        </button>
      ),
    },
    {
      header: "Status",
      accessor: "isActive",
      render: (rev) => (
        <ToggleSwitch
          size="sm"
          checked={Boolean(rev.isActive)}
          onChange={() => handleToggle(rev.id, "isActive", rev.isActive)}
        />
      ),
    },
    {
      header: "Order",
      accessor: "order",
      render: (rev, idx) => (
        <div className="flex items-center gap-1 text-slate-400">
          <span className="w-5 text-center font-bold text-[11px] text-slate-600">
            {rev.order ?? idx + 1}
          </span>
          <button
            type="button"
            onClick={() => handleMoveOrder(idx, -1)}
            disabled={idx === 0}
            className="p-1 rounded hover:bg-slate-100 disabled:opacity-20 cursor-pointer text-slate-600"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => handleMoveOrder(idx, 1)}
            disabled={idx === reviews.length - 1}
            className="p-1 rounded hover:bg-slate-100 disabled:opacity-20 cursor-pointer text-slate-600"
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
        </div>
      ),
    },
    {
      header: "Actions",
      align: "right",
      render: (rev) => (
        <div className="flex items-center justify-end gap-1.5">
          <Link
            href={`/ytc-admin/video-reviews/${rev.id}`}
            className="p-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-900 transition-colors shadow-2xs"
            title="Edit Review"
          >
            <Edit2 className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={() => setDeleteModal(rev)}
            className="p-1.5 rounded-xl border border-slate-200 bg-white hover:bg-rose-50 text-slate-400 hover:text-rose-600 transition-colors shadow-2xs cursor-pointer"
            title="Delete Review"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Video Reviews"
        subtitle="Manage traveler testimonial videos from YouTube & Shorts with authentic vertical card live preview."
        actions={
          <div className="flex items-center gap-2">
            <button
              onClick={fetchReviews}
              className="p-2.5 rounded-2xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 shadow-xs cursor-pointer"
              title="Refresh list"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <Link
              href="/ytc-admin/video-reviews/new"
              className="btn-gold inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-black shadow-md shadow-amber-500/20 hover:scale-102 transition-transform cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Video Review</span>
            </Link>
          </div>
        }
      />

      <DataTable
        columns={columns}
        data={reviews}
        loading={loading}
        searchPlaceholder="Search by traveler name, city, or trip..."
        searchKeys={["customerName", "city", "tripName"]}
        emptyTitle="No video reviews found"
        emptyDescription="Add genuine YouTube customer reviews to build high traveler trust."
        emptyActionLabel="+ Add Video Review"
        onEmptyAction={() => (window.location.href = "/ytc-admin/video-reviews/new")}
      />

      <ConfirmDialog
        isOpen={Boolean(deleteModal)}
        title="Delete Video Review?"
        description={`Are you sure you want to delete the video review by "${deleteModal?.customerName}"?`}
        confirmText="Delete Review"
        isDestructive={true}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteModal(null)}
      />
    </div>
  );
}
