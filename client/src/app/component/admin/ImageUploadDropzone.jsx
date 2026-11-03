"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Upload,
  Link as LinkIcon,
  X,
  Star,
  ChevronLeft,
  ChevronRight,
  Loader2,
  AlertCircle,
  Plus,
  Image as ImageIcon,
  Trash2,
  Eye,
  ExternalLink,
} from "lucide-react";
import { uploadAdminImages } from "@/lib/api";

/**
 * Reusable Image Upload & Manager Component for Admin
 * Supports:
 * - Direct file upload to Cloudinary (max 2MB, JPG/PNG/WebP)
 * - Fallback / manual URL paste
 * - Set cover image (moves to index 0)
 * - Reorder images with Left/Right arrows
 * - Remove image
 */
export default function ImageUploadDropzone({
  images = [],
  onChange,
  maxImages = 5,
  folder = "ytc/general",
  label = "Upload Images",
  description = "Upload high-res JPG, PNG, or WebP images (max 2MB each)",
}) {
  const fileInputRef = useRef(null);
  const [urlInput, setUrlInput] = useState("");
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [previewIdx, setPreviewIdx] = useState(null);

  // Close lightbox on Escape, navigate with Left / Right arrow keys
  useEffect(() => {
    if (previewIdx === null) return;
    function handleKeyDown(e) {
      if (e.key === "Escape") {
        setPreviewIdx(null);
      } else if (e.key === "ArrowLeft") {
        setPreviewIdx((prev) => (prev > 0 ? prev - 1 : images.length - 1));
      } else if (e.key === "ArrowRight") {
        setPreviewIdx((prev) => (prev < images.length - 1 ? prev + 1 : 0));
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [previewIdx, images.length]);

  const handleFileSelect = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    setError("");

    // Validate image count
    if (images.length + files.length > maxImages) {
      setError(`You can only have up to ${maxImages} images in total. Please remove some first.`);
      return;
    }

    // Client-side validations (2 MB max, valid MIME type)
    const allowedMime = ["image/jpeg", "image/png", "image/webp"];
    for (const file of files) {
      if (!allowedMime.includes(file.type)) {
        setError(`"${file.name}" is not a supported format. Please upload JPG, PNG, or WebP only.`);
        return;
      }
      if (file.size > 2 * 1024 * 1024) {
        setError(`"${file.name}" exceeds the 2 MB file size limit (${(file.size / (1024 * 1024)).toFixed(2)} MB). Please compress it or paste an external URL.`);
        return;
      }
    }

    // Upload via API
    setUploading(true);
    try {
      const formData = new FormData();
      files.forEach((f) => formData.append("images", f));
      formData.append("folder", folder);

      const res = await uploadAdminImages(formData);
      if (res?.success && res?.data?.urls) {
        const newImages = [...images, ...res.data.urls].slice(0, maxImages);
        onChange(newImages);
      } else {
        setError(res?.message || "Failed to upload image(s).");
      }
    } catch (err) {
      setError(
        err?.message ||
          "Upload failed. Cloudinary may not be configured. You can still paste direct image URLs below."
      );
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleAddUrl = (e) => {
    e.preventDefault();
    if (!urlInput.trim()) return;

    if (images.length >= maxImages) {
      setError(`Maximum limit of ${maxImages} images reached.`);
      return;
    }

    onChange([...images, urlInput.trim()]);
    setUrlInput("");
    setShowUrlInput(false);
    setError("");
  };

  const handleRemove = (index) => {
    const filtered = images.filter((_, i) => i !== index);
    onChange(filtered);
  };

  const handleSetCover = (index) => {
    if (index === 0) return;
    const item = images[index];
    const remaining = images.filter((_, i) => i !== index);
    onChange([item, ...remaining]);
  };

  const handleMove = (index, direction) => {
    const newIdx = index + direction;
    if (newIdx < 0 || newIdx >= images.length) return;
    const updated = [...images];
    const temp = updated[index];
    updated[index] = updated[newIdx];
    updated[newIdx] = temp;
    onChange(updated);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <label className="block text-xs font-bold text-white uppercase tracking-wider">
            {label} ({images.length}/{maxImages})
          </label>
          <p className="text-[11px] text-slate-400 mt-0.5">{description}</p>
        </div>

        <button
          type="button"
          onClick={() => setShowUrlInput(!showUrlInput)}
          className="text-xs text-amber-400 hover:text-amber-300 font-semibold inline-flex items-center gap-1 cursor-pointer"
        >
          <LinkIcon className="w-3.5 h-3.5" />
          <span>{showUrlInput ? "Hide URL input" : "Paste image URL"}</span>
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <div className="p-3 rounded-2xl bg-red-500/15 border border-red-500/30 text-red-200 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
          <span>{error}</span>
        </div>
      )}

      {/* Manual URL Input Form */}
      {showUrlInput && (
        <div className="flex gap-2 p-3 rounded-2xl bg-slate-900 border border-slate-800 animate-in fade-in">
          <input
            type="url"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            placeholder="https://images.unsplash.com/photo-..."
            className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
          />
          <button
            type="button"
            onClick={handleAddUrl}
            className="btn-gold px-4 py-2 rounded-xl text-xs font-bold cursor-pointer"
          >
            Add URL
          </button>
        </div>
      )}

      {/* Dropzone Upload Button */}
      {images.length < maxImages && (
        <div
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-slate-700/80 hover:border-amber-400/60 rounded-3xl p-6 text-center bg-slate-900/40 hover:bg-slate-900/80 transition-all cursor-pointer group"
        >
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileSelect}
            className="hidden"
          />

          <div className="flex flex-col items-center justify-center gap-2">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/15 text-amber-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              {uploading ? (
                <Loader2 className="w-6 h-6 animate-spin text-amber-400" />
              ) : (
                <Upload className="w-6 h-6" />
              )}
            </div>
            <div>
              <span className="text-xs font-bold text-white block">
                {uploading ? "Uploading to Cloudinary..." : "Click or drag images to upload"}
              </span>
              <span className="text-[10px] text-slate-500 block mt-0.5">
                Up to {maxImages - images.length} more image(s) • Max 2MB each (JPG, PNG, WebP)
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Uploaded Images Grid */}
      {images.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 pt-2">
          {images.map((img, idx) => (
            <div
              key={idx}
              className={`relative group rounded-2xl overflow-hidden bg-slate-950 border-2 transition-all ${
                idx === 0
                  ? "border-amber-400 shadow-md shadow-amber-500/10"
                  : "border-slate-800 hover:border-slate-600"
              }`}
            >
              {/* Thumbnail click to preview */}
              <div
                onClick={() => setPreviewIdx(idx)}
                className="w-full h-28 cursor-zoom-in relative"
                title="Click to preview full image"
              >
                <img
                  src={img}
                  alt={`Uploaded #${idx + 1}`}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  onError={(e) => {
                    e.target.src =
                      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 pointer-events-none" />
              </div>

              {/* ALWAYS VISIBLE RED DELETE BUTTON (Top Right) */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemove(idx);
                }}
                title="Delete photo"
                aria-label={`Delete photo ${idx + 1}`}
                className="absolute top-1.5 right-1.5 z-20 w-6 h-6 rounded-full bg-rose-600 hover:bg-rose-700 active:scale-90 text-white flex items-center justify-center shadow-lg border border-white/40 transition-transform hover:scale-110 cursor-pointer"
              >
                <Trash2 className="w-3 h-3" />
              </button>

              {/* Cover Badge / Make Cover Button (Top Left) */}
              {idx === 0 ? (
                <span className="absolute top-1.5 left-1.5 z-10 px-2 py-0.5 rounded-full bg-amber-500 text-slate-950 font-black text-[9px] uppercase tracking-wider shadow pointer-events-none select-none">
                  Cover
                </span>
              ) : (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSetCover(idx);
                  }}
                  title="Set as Cover"
                  className="absolute top-1.5 left-1.5 z-10 px-2 py-0.5 rounded-full bg-slate-950/80 hover:bg-amber-500 hover:text-slate-950 text-amber-300 font-bold text-[9px] uppercase tracking-wider shadow border border-white/20 transition-all cursor-pointer"
                >
                  <Star className="w-2.5 h-2.5 inline mr-1" />
                  <span>Cover</span>
                </button>
              )}

              {/* PREVIEW BUTTON (Bottom Left) */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setPreviewIdx(idx);
                }}
                title="Preview full image"
                className="absolute bottom-1.5 left-1.5 z-10 px-1.5 py-0.5 rounded-md bg-slate-950/80 hover:bg-slate-900 text-white text-[9px] font-bold flex items-center gap-1 border border-white/20 shadow-xs transition-transform hover:scale-105 cursor-pointer"
              >
                <Eye className="w-2.5 h-2.5 text-amber-400" />
                <span>View</span>
              </button>

              {/* Position and Shift Controls (Bottom Right) */}
              <div
                className="absolute bottom-1.5 right-1.5 z-10 flex items-center gap-0.5 bg-slate-950/80 rounded-md p-0.5 border border-white/20 shadow-xs"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => handleMove(idx, -1)}
                  className="p-0.5 rounded text-slate-300 hover:text-white disabled:opacity-20 cursor-pointer disabled:cursor-not-allowed"
                  title="Move left"
                >
                  <ChevronLeft className="w-3 h-3" />
                </button>
                <span className="text-[9px] text-slate-300 font-bold px-0.5">#{idx + 1}</span>
                <button
                  type="button"
                  disabled={idx === images.length - 1}
                  onClick={() => handleMove(idx, 1)}
                  className="p-0.5 rounded text-slate-300 hover:text-white disabled:opacity-20 cursor-pointer disabled:cursor-not-allowed"
                  title="Move right"
                >
                  <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* FULLSCREEN PREVIEW LIGHTBOX MODAL */}
      {previewIdx !== null && images[previewIdx] && (
        <div
          className="fixed inset-0 z-[99999] bg-slate-950/92 backdrop-blur-md flex flex-col items-center justify-between p-4 sm:p-6 animate-in fade-in duration-200"
          onClick={() => setPreviewIdx(null)}
        >
          {/* Modal Header */}
          <div
            className="w-full max-w-5xl flex items-center justify-between text-white py-2 z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <span className="text-sm font-bold text-slate-200">
                Photo {previewIdx + 1} of {images.length}
              </span>
              {previewIdx === 0 && (
                <span className="px-2.5 py-0.5 rounded-full bg-amber-500 text-slate-950 font-black text-[10px] uppercase tracking-wider flex items-center gap-1 shadow-xs">
                  <Star className="w-2.5 h-2.5 fill-current" /> Cover Photo
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              {previewIdx !== 0 && (
                <button
                  type="button"
                  onClick={() => {
                    handleSetCover(previewIdx);
                    setPreviewIdx(0);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-amber-400/40 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Star className="w-3.5 h-3.5" />
                  <span>Make Cover</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  const target = previewIdx;
                  handleRemove(target);
                  if (images.length <= 1) {
                    setPreviewIdx(null);
                  } else if (target >= images.length - 1) {
                    setPreviewIdx(target - 1);
                  }
                }}
                className="px-3 py-1.5 rounded-xl bg-rose-600/30 hover:bg-rose-600 text-rose-300 hover:text-white border border-rose-500/40 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete Photo</span>
              </button>

              <button
                type="button"
                onClick={() => setPreviewIdx(null)}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer ml-2"
                title="Close preview (Esc)"
                aria-label="Close preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Modal Image Display with Prev / Next Navigation */}
          <div
            className="relative flex-1 w-full max-w-5xl flex items-center justify-center min-h-0 py-2 select-none"
            onClick={(e) => e.stopPropagation()}
          >
            {images.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setPreviewIdx((prev) =>
                    prev > 0 ? prev - 1 : images.length - 1
                  )
                }
                className="absolute left-1 sm:left-4 z-20 p-3 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/20 transition-all hover:scale-110 cursor-pointer shadow-xl"
                title="Previous photo (Left arrow)"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            <img
              src={images[previewIdx]}
              alt={`Full preview ${previewIdx + 1}`}
              className="max-h-[74vh] max-w-full object-contain rounded-2xl shadow-2xl border border-white/15"
            />

            {images.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setPreviewIdx((prev) =>
                    prev < images.length - 1 ? prev + 1 : 0
                  )
                }
                className="absolute right-1 sm:right-4 z-20 p-3 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/20 transition-all hover:scale-110 cursor-pointer shadow-xl"
                title="Next photo (Right arrow)"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}
          </div>

          {/* Modal Footer */}
          <div
            className="w-full max-w-5xl py-2 flex items-center justify-between gap-4 text-xs text-slate-400 border-t border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="truncate font-mono text-[11px] max-w-lg opacity-80 select-all">
              {images[previewIdx]}
            </span>
            <a
              href={images[previewIdx]}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors flex items-center gap-1.5 shrink-0"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open original</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

