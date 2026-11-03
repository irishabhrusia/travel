"use client";

import React, { useState, useEffect, use, Suspense } from "react";
import VideoReviewForm from "@/app/component/admin/VideoReviewForm";
import { videoReviewService } from "@/lib/adminService";
import { Loader2 } from "lucide-react";

function EditVideoReviewInner({ params }) {
  const unwrappedParams = use(params);
  const { id } = unwrappedParams;

  const [review, setReview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;
    videoReviewService
      .getById(id)
      .then((res) => {
        if (isMounted) {
          if (res?.success && res?.data?.review) {
            setReview(res.data.review);
          } else {
            setError(res?.message || "Video review not found");
          }
        }
      })
      .catch((err) => {
        if (isMounted) setError(err.message || "Failed to load review");
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [id]);

  const handleSubmit = async (data) => {
    return videoReviewService.update(id, data);
  };

  if (loading) {
    return (
      <div className="py-24 flex flex-col items-center justify-center text-slate-500 gap-3">
        <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
        <span className="text-xs font-bold">Loading review details...</span>
      </div>
    );
  }

  if (error || !review) {
    return (
      <div className="py-24 text-center text-rose-600 text-sm font-bold">
        {error || "Video review not found"}
      </div>
    );
  }

  return <VideoReviewForm initialData={review} isEdit={true} onSubmit={handleSubmit} />;
}

export default function EditVideoReviewPage({ params }) {
  return (
    <Suspense
      fallback={
        <div className="py-24 flex items-center justify-center text-slate-400">
          <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
        </div>
      }
    >
      <EditVideoReviewInner params={params} />
    </Suspense>
  );
}

