"use client";

import React from "react";
import VideoReviewForm from "@/app/component/admin/VideoReviewForm";
import { videoReviewService } from "@/lib/adminService";

export default function NewVideoReviewPage() {
  const handleSubmit = async (data) => {
    return videoReviewService.create(data);
  };

  return <VideoReviewForm isEdit={false} onSubmit={handleSubmit} />;
}

