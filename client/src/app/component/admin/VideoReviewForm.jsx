"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Video,
  Star,
  MapPin,
  Sparkles,
  ShieldCheck,
  Link as LinkIcon,
  Quote,
} from "lucide-react";
import {
  SplitEditorLayout,
  PreviewPane,
  LaptopPreview,
  ImageUploader,
  ToggleSwitch,
  useToast,
} from "../../ytc-admin/components";
import VideoReviewCard from "../homesection/VideoReviewCard";
import { parseYouTubeVideo } from "@/lib/youtube";

export default function VideoReviewForm({
  initialData = null,
  isEdit = false,
  onSubmit,
}) {
  const router = useRouter();
  const toast = useToast();

  const [previewMode, setPreviewMode] = useState("card"); // "card" | "laptop"

  // Form State
  const [customerName, setCustomerName] = useState(initialData?.customerName || "");
  const [city, setCity] = useState(initialData?.city || "");
  const [tripName, setTripName] = useState(initialData?.tripName || "");
  const [youtubeUrl, setYoutubeUrl] = useState(
    initialData?.youtubeUrl || "https://www.youtube.com/shorts/SJd1DN9Jjuw"
  );
  const [rating, setRating] = useState(initialData?.rating ?? 5);
  const [quote, setQuote] = useState(initialData?.quote || initialData?.caption || "");
  const [coverImage, setCoverImage] = useState(
    initialData?.coverImage || initialData?.customThumbnail || ""
  );
  const [isVerified, setIsVerified] = useState(initialData?.isVerified ?? true);
  const [isActive, setIsActive] = useState(initialData?.isActive ?? true);
  const [order, setOrder] = useState(initialData?.order ?? 1);

  // UI State
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const ytInfo = parseYouTubeVideo(youtubeUrl);

  const currentFormData = {
    customerName,
    city,
    tripName,
    youtubeUrl,
    rating: Number(rating) || 5,
    quote,
    coverImage,
    isVerified,
    isActive,
    order: Number(order) || 1,
  };

  const handleDiscard = () => {
    if (initialData) {
      setCustomerName(initialData.customerName || "");
      setCity(initialData.city || "");
      setTripName(initialData.tripName || "");
      setYoutubeUrl(initialData.youtubeUrl || "");
      setRating(initialData.rating ?? 5);
      setQuote(initialData.quote || initialData.caption || "");
      setCoverImage(initialData.coverImage || initialData.customThumbnail || "");
      setIsVerified(initialData.isVerified ?? true);
      setIsActive(initialData.isActive ?? true);
      setOrder(initialData.order ?? 1);
    } else {
      setCustomerName("");
      setCity("");
      setTripName("");
      setQuote("");
      setCoverImage("");
    }
    setError("");
    setSuccessMsg("");
    toast.info("Changes reverted to saved version.");
  };

  const handleSave = async (publishStatus) => {
    setError("");
    setSuccessMsg("");

    if (!customerName.trim()) {
      setError("Please provide the traveler's name.");
      toast.error("Traveler name is required.");
      return;
    }

    if (!youtubeUrl.trim() || !ytInfo) {
      setError("Please paste a valid YouTube or Instagram Reel URL.");
      toast.error("Valid video URL is required.");
      return;
    }

    const payload = {
      customerName: customerName.trim(),
      city: city.trim() || "India",
      tripName: tripName.trim() || "Holiday Trip",
      youtubeUrl: youtubeUrl.trim(),
      rating: Number(rating) || 5,
      quote: quote.trim(),
      caption: quote.trim(),
      coverImage: coverImage.trim() || undefined,
      customThumbnail: coverImage.trim() || undefined,
      isVerified: Boolean(isVerified),
      isActive: Boolean(publishStatus),
      order: Number(order) || 1,
    };

    setSaving(true);
    try {
      const result = await onSubmit(payload);
      if (result?.success) {
        setSuccessMsg(isEdit ? "Video review updated!" : "Video review published!");
        toast.success(isEdit ? "Video review updated!" : "Video review published!");
        setTimeout(() => {
          router.push("/ytc-admin/video-reviews");
        }, 800);
      } else {
        setError(result?.message || "Failed to save video review.");
        toast.error(result?.message || "Failed to save video review.");
      }
    } catch (err) {
      setError(err?.message || "An unexpected error occurred.");
      toast.error(err?.message || "An unexpected error occurred.");
    } finally {
      setSaving(false);
    }
  };

  // Preview Data fed into real Public VideoReviewCard
  const previewData = {
    id: initialData?.id || "preview-review",
    customerName: customerName || "Customer Name",
    city: city || "Traveler City",
    tripName: tripName || "Featured Trip",
    youtubeUrl: youtubeUrl || "https://www.youtube.com/shorts/SJd1DN9Jjuw",
    rating: Number(rating) || 5,
    quote: quote || "Memorable trip experience managed by YTC!",
    caption: quote || "Memorable trip experience managed by YTC!",
    coverImage,
    customThumbnail: coverImage,
    isVerified,
    isActive,
    order,
  };

  const formContent = (
    <div className="space-y-6">
      {/* 1. Video & Traveler Details */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
          <Video className="w-4 h-4 text-amber-500" />
          <h3 className="font-heading font-black text-sm text-slate-900 tracking-tight">
            1. Video Link & Traveler Information
          </h3>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center justify-between">
              <span>Video URL (YouTube / Instagram Reel) *</span>
              {ytInfo ? (
                <span className="text-[10px] text-emerald-600 font-bold">
                  ✓ {ytInfo.platform === "instagram" ? "Instagram Reel" : "YouTube Video"}: {ytInfo.videoId}
                </span>
              ) : (
                <span className="text-[10px] text-amber-600 font-bold">
                  Paste YouTube (watch/shorts) or Instagram reel link
                </span>
              )}
            </label>
            <div className="relative">
              <LinkIcon className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="url"
                required
                value={youtubeUrl}
                onChange={(e) => setYoutubeUrl(e.target.value)}
                placeholder="https://www.youtube.com/shorts/... or https://www.instagram.com/reel/..."
                className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400/40"
              />
            </div>
            <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
              💡 <strong>Supported Formats:</strong> Supports YouTube Shorts, Instagram Reels, and direct <code>.mp4</code> video links.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="flex items-center text-xs font-bold text-slate-700 h-5 mb-1.5 whitespace-nowrap">
                Customer Name *
              </label>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="e.g. Rahul Sharma"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 font-bold focus:outline-none focus:ring-2 focus:ring-amber-400/40"
              />
            </div>

            <div>
              <label className="flex items-center text-xs font-bold text-slate-700 h-5 mb-1.5 whitespace-nowrap">
                City / Hometown *
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g. Bhopal, Gwalior"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400/40"
              />
            </div>

            <div>
              <label className="flex items-center text-xs font-bold text-slate-700 h-5 mb-1.5 whitespace-nowrap">
                Trip / Tour Name *
              </label>
              <input
                type="text"
                value={tripName}
                onChange={(e) => setTripName(e.target.value)}
                placeholder="e.g. Kerala Backwaters Trip"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-amber-400/40"
              />
            </div>

            <div>
              <label className="flex items-center text-xs font-bold text-slate-700 h-5 mb-1.5 whitespace-nowrap">
                Star Rating *
              </label>
              <select
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 font-bold focus:outline-none focus:ring-2 focus:ring-amber-400/40 cursor-pointer"
              >
                <option value={5}>★★★★★ (5 Stars - Exceptional)</option>
                <option value={4}>★★★★☆ (4 Stars - Very Good)</option>
                <option value={3}>★★★☆☆ (3 Stars - Average)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
              <Quote className="w-3.5 h-3.5 text-amber-500" />
              <span>Customer Quote / Highlight Caption (Optional)</span>
            </label>
            <textarea
              rows={2}
              value={quote}
              onChange={(e) => setQuote(e.target.value)}
              placeholder="Short genuine quote from the traveler that displays at the bottom of the card..."
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400/40 resize-y"
            />
          </div>
        </div>
      </div>

      {/* 2. Optional Custom Cover Image */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs">
        <ImageUploader
          images={coverImage ? [coverImage] : []}
          onChange={(imgs) => setCoverImage(imgs[0] || "")}
          maxImages={1}
          multiple={false}
          label="2. Custom Cover Photo (Optional)"
          description="If left empty, YouTube video thumbnail is used automatically (for Instagram Reels, a custom photo is recommended)."
        />
      </div>

      {/* 3. Badges & Sorting */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <h3 className="font-heading font-black text-sm text-slate-900 tracking-tight">
            3. Visibility & Verification
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-stretch">
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-center">
            <ToggleSwitch
              checked={isActive}
              onChange={setIsActive}
              label="Active Status"
              description="Visible on home page"
            />
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-center">
            <ToggleSwitch
              checked={isVerified}
              onChange={setIsVerified}
              label="Verified Badge"
              description="Shows 'Verified Traveler'"
            />
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-center space-y-1.5">
            <label className="flex items-center text-xs font-bold text-slate-700 h-5 whitespace-nowrap">
              Sort Order
            </label>
            <input
              type="number"
              value={order}
              onChange={(e) => setOrder(Number(e.target.value))}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-400/40"
            />
          </div>
        </div>
      </div>
    </div>
  );

  const parsedVideo = parseYouTubeVideo(youtubeUrl);

  const previewContent =
    previewMode === "laptop" ? (
      <LaptopPreview
        title="Video Review Reel (1440px)"
        url="https://yougotravel.com/reviews"
        viewMode={previewMode}
        onViewModeChange={setPreviewMode}
        viewModeOptions={[
          { label: "Card View", value: "card" },
          { label: "Laptop Reel", value: "laptop" },
        ]}
      >
        <div className="w-full min-h-[850px] bg-slate-950 text-white p-8 flex flex-col items-center justify-center relative">
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="font-script text-3xl text-amber-300">Traveler Stories</span>
            <h2 className="text-3xl font-heading font-black text-white mt-1">Real Vacation Experiences</h2>
            <p className="text-xs text-slate-400 mt-2">Authentic vertical video reviews from happy travelers across India and abroad.</p>
          </div>

          <div className="flex items-center justify-center gap-6">
            <div className="w-[320px] rounded-3xl overflow-hidden shadow-2xl border border-white/20">
              <VideoReviewCard review={previewData} onPlay={() => {}} />
            </div>
          </div>
        </div>
      </LaptopPreview>
    ) : (
      <PreviewPane
        title="Video Review Live Preview"
        viewMode={previewMode}
        onViewModeChange={setPreviewMode}
        viewModeOptions={[
          { label: "Card View", value: "card" },
          { label: "Laptop Reel", value: "laptop" },
        ]}
      >
        <div className="py-2 flex justify-center">
          <div className="w-[280px]">
            <VideoReviewCard
              review={previewData}
              onPlay={() => {}}
            />
          </div>
        </div>
      </PreviewPane>
    );

  return (
    <SplitEditorLayout
      title={isEdit ? `Edit Review: ${initialData?.customerName || customerName}` : "Add Video Review"}
      subtitle="Paste any YouTube video/Shorts or Instagram Reel link. The live vertical 9:16 card renders on the right."
      backHref="/ytc-admin/video-reviews"
      backLabel="Back to Video Reviews"
      initialData={initialData}
      currentData={currentFormData}
      isEdit={isEdit}
      itemName="Video Review"
      liveSiteUrl="/#reviews"
      saving={saving}
      error={error}
      successMsg={successMsg}
      onSave={handleSave}
      onDiscard={handleDiscard}
      formContent={formContent}
      previewContent={previewContent}
    />
  );
}

