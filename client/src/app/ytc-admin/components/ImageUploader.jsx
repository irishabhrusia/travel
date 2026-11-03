"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  UploadCloud,
  X,
  Star,
  ArrowUp,
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  Link as LinkIcon,
  Loader2,
  AlertCircle,
  Image as ImageIcon,
  Check,
  Trash2,
  Eye,
  ExternalLink,
} from "lucide-react";
import { uploadService } from "@/lib/adminService";

export default function ImageUploader({
  images,
  value,
  onChange,
  maxImages = 5,
  maxFiles,
  multiple = true,
  label = "Photos & Cover Image",
  description,
  hint,
  className = "",
  folder = "ytc/uploads",
}) {
  const fileInputRef = useRef(null);
  const [urlInput, setUrlInput] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [previewIdx, setPreviewIdx] = useState(null);

  const effectiveMultiple =
    multiple !== undefined
      ? multiple
      : maxImages === 1 || maxFiles === 1
      ? false
      : true;
  const effectiveMax = maxFiles || maxImages || (effectiveMultiple ? 5 : 1);
  const rawInput = images !== undefined ? images : value;
  const imageList = Array.isArray(rawInput)
    ? rawInput.filter(Boolean)
    : typeof rawInput === "string" && rawInput.trim()
    ? [rawInput.trim()]
    : [];

  const notifyChange = (updatedList) => {
    if (!onChange) return;
    if (effectiveMultiple) {
      onChange(updatedList);
    } else {
      // For single-image mode, deliver an array so forms with (imgs) => setImage(imgs[0]) work,
      // and forms with (val) => setVal(Array.isArray(val) ? val[0] : val) work safely.
      onChange(updatedList.length > 0 ? [updatedList[0]] : []);
    }
  };

  // Close lightbox on Escape, navigate with Left / Right arrow keys
  useEffect(() => {
    if (previewIdx === null) return;
    function handleKeyDown(e) {
      if (e.key === "Escape") {
        setPreviewIdx(null);
      } else if (e.key === "ArrowLeft") {
        setPreviewIdx((prev) => (prev > 0 ? prev - 1 : imageList.length - 1));
      } else if (e.key === "ArrowRight") {
        setPreviewIdx((prev) => (prev < imageList.length - 1 ? prev + 1 : 0));
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [previewIdx, imageList.length]);

  const handleFileSelect = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    await processFiles(files);
    e.target.value = "";
  };

  const processFiles = async (files) => {
    setUploadError("");

    // Validate 2MB limit per file
    const oversized = files.find((f) => f.size > 2 * 1024 * 1024);
    if (oversized) {
      setUploadError(`"${oversized.name}" exceeds the 2 MB limit.`);
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      files.forEach((file) => formData.append("images", file));
      formData.append("folder", folder);

      const res = await uploadService.uploadImages(formData);
      if (res?.success && res?.data?.urls) {
        if (effectiveMultiple) {
          const combined = [...imageList, ...res.data.urls].slice(0, effectiveMax);
          notifyChange(combined);
        } else {
          notifyChange([res.data.urls[0] || ""]);
        }
      } else {
        setUploadError(res?.message || "Image upload failed. Try pasting an image URL instead.");
      }
    } catch (err) {
      setUploadError(err.message || "Upload service unavailable. You can paste direct image URLs below.");
    } finally {
      setUploading(false);
    }
  };

  const handleAddUrl = (e) => {
    e?.preventDefault();
    const trimmed = urlInput.trim();
    if (!trimmed) return;

    if (effectiveMultiple) {
      if (imageList.length >= effectiveMax) {
        setUploadError(`Maximum of ${effectiveMax} images allowed.`);
        return;
      }
      notifyChange([...imageList, trimmed]);
    } else {
      notifyChange([trimmed]);
    }
    setUrlInput("");
    setUploadError("");
  };

  const handleRemove = (idx) => {
    if (effectiveMultiple) {
      notifyChange(imageList.filter((_, i) => i !== idx));
    } else {
      notifyChange([]);
    }
  };

  const handleSetCover = (idx) => {
    if (idx === 0) return;
    const item = imageList[idx];
    const rest = imageList.filter((_, i) => i !== idx);
    notifyChange([item, ...rest]);
  };

  const handleMove = (idx, direction) => {
    const targetIdx = idx + direction;
    if (targetIdx < 0 || targetIdx >= imageList.length) return;
    const updated = [...imageList];
    const [moved] = updated.splice(idx, 1);
    updated.splice(targetIdx, 0, moved);
    notifyChange(updated);
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {(label || description || hint) && (
        <div>
          {label && (
            <label className="block text-xs font-bold text-slate-800 mb-0.5">
              {label}
            </label>
          )}
          {(description || hint) && (
            <p className="text-[11px] text-slate-500">{description || hint}</p>
          )}
        </div>
      )}

      {/* Drag & Drop Zone */}
      <div
        onClick={() => fileInputRef.current?.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          const files = Array.from(e.dataTransfer.files || []);
          if (files.length) processFiles(files);
        }}
        className={`border-2 border-dashed rounded-3xl p-6 text-center cursor-pointer transition-all ${
          uploading
            ? "border-amber-400 bg-amber-50/40 cursor-wait"
            : "border-slate-300 hover:border-amber-500 hover:bg-slate-50/75 bg-slate-50/30"
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple={multiple}
          onChange={handleFileSelect}
          className="hidden"
        />

        <div className="flex flex-col items-center justify-center gap-2">
          <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-amber-500 shadow-xs">
            {uploading ? (
              <Loader2 className="w-6 h-6 animate-spin text-amber-500" />
            ) : (
              <UploadCloud className="w-6 h-6" />
            )}
          </div>

          <div>
            <span className="text-xs font-bold text-slate-800 block">
              {uploading
                ? "Uploading to Cloudinary..."
                : "Click or drag images here to upload"}
            </span>
            <span className="text-[11px] text-slate-400 mt-0.5 block">
              JPEG, PNG or WebP • Max 2 MB per photo
            </span>
          </div>
        </div>
      </div>

      {/* URL Paste Fallback */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <LinkIcon className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="url"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleAddUrl();
              }
            }}
            placeholder="Or paste an image URL (Unsplash, Cloudinary, etc.)"
            className="w-full pl-9 pr-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400/40 focus:border-amber-400"
          />
        </div>
        <button
          type="button"
          onClick={handleAddUrl}
          disabled={!urlInput.trim()}
          className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed shrink-0 cursor-pointer"
        >
          Add URL
        </button>
      </div>

      {/* Error alert */}
      {uploadError && (
        <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
          <span>{uploadError}</span>
        </div>
      )}

      {/* Uploaded Gallery Grid */}
      {imageList.length > 0 && (
        <div className="space-y-2 pt-1">
          <div className="flex items-center justify-between text-xs text-slate-500 font-semibold">
            <span>
              {imageList.length} photo{imageList.length > 1 ? "s" : ""} added
            </span>
            {multiple && (
              <span className="text-[11px] text-amber-600">
                ★ First photo is used as the Cover Image
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {imageList.map((url, idx) => {
              const isCover = idx === 0;
              return (
                <div
                  key={idx}
                  className={`group relative rounded-2xl overflow-hidden border aspect-[4/3] bg-slate-100 transition-all ${
                    isCover
                      ? "ring-2 ring-amber-500 border-transparent shadow-md"
                      : "border-slate-200 hover:border-slate-300 shadow-2xs"
                  }`}
                >
                  {/* Click thumbnail to open preview */}
                  <div
                    onClick={() => setPreviewIdx(idx)}
                    className="w-full h-full cursor-zoom-in relative"
                    title="Click to preview full image"
                  >
                    <img
                      src={url}
                      alt={`Photo ${idx + 1}`}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      onError={(e) => {
                        e.currentTarget.src =
                          "https://placehold.co/600x400/e2e8f0/64748b?text=Image+Load+Error";
                      }}
                    />
                    {/* Subtle dark gradient overlay on bottom for readability */}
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
                    className="absolute top-2 right-2 z-20 w-7 h-7 rounded-full bg-rose-600 hover:bg-rose-700 active:scale-90 text-white flex items-center justify-center shadow-lg border border-white/40 transition-transform hover:scale-110 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>

                  {/* Cover Pill / Make Cover Button (Top Left) */}
                  {isCover ? (
                    <span className="absolute top-2 left-2 z-10 px-2 py-0.5 rounded-md bg-amber-500 text-slate-950 font-bold text-[9px] uppercase tracking-wider shadow-sm flex items-center gap-1 select-none pointer-events-none">
                      <Star className="w-2.5 h-2.5 fill-current" />
                      <span>Cover</span>
                    </span>
                  ) : multiple ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSetCover(idx);
                      }}
                      title="Set as Cover photo"
                      className="absolute top-2 left-2 z-10 px-2 py-0.5 rounded-md bg-slate-950/80 hover:bg-amber-500 hover:text-slate-950 text-amber-300 font-bold text-[9px] uppercase tracking-wider shadow-sm flex items-center gap-1 border border-white/20 transition-all cursor-pointer"
                    >
                      <Star className="w-2.5 h-2.5" />
                      <span>Cover</span>
                    </button>
                  ) : null}

                  {/* PREVIEW BUTTON (Bottom Left) */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setPreviewIdx(idx);
                    }}
                    title="Preview full image"
                    className="absolute bottom-2 left-2 z-10 px-2 py-1 rounded-lg bg-slate-950/80 hover:bg-slate-900 text-white text-[10px] font-bold flex items-center gap-1 border border-white/20 shadow-xs transition-transform hover:scale-105 cursor-pointer"
                  >
                    <Eye className="w-3 h-3 text-amber-400" />
                    <span>Preview</span>
                  </button>

                  {/* REORDER BUTTONS (Bottom Right) */}
                  {multiple && imageList.length > 1 && (
                    <div
                      className="absolute bottom-2 right-2 z-10 flex items-center gap-0.5 bg-slate-950/85 backdrop-blur-xs rounded-lg p-0.5 border border-white/20 shadow-xs"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        onClick={() => handleMove(idx, -1)}
                        disabled={idx === 0}
                        title="Move earlier"
                        className="p-1 rounded text-white hover:text-amber-300 disabled:opacity-25 cursor-pointer disabled:cursor-not-allowed"
                      >
                        <ChevronLeft className="w-3 h-3" />
                      </button>
                      <span className="text-[10px] text-white/90 font-bold px-0.5 select-none">
                        #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleMove(idx, 1)}
                        disabled={idx === imageList.length - 1}
                        title="Move later"
                        className="p-1 rounded text-white hover:text-amber-300 disabled:opacity-25 cursor-pointer disabled:cursor-not-allowed"
                      >
                        <ChevronRight className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* FULLSCREEN PREVIEW LIGHTBOX MODAL */}
      {previewIdx !== null && imageList[previewIdx] && (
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
                Photo {previewIdx + 1} of {imageList.length}
              </span>
              {previewIdx === 0 && (
                <span className="px-2.5 py-0.5 rounded-full bg-amber-500 text-slate-950 font-black text-[10px] uppercase tracking-wider flex items-center gap-1 shadow-xs">
                  <Star className="w-2.5 h-2.5 fill-current" /> Cover Photo
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              {multiple && previewIdx !== 0 && (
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
                  if (imageList.length <= 1) {
                    setPreviewIdx(null);
                  } else if (target >= imageList.length - 1) {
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
            {/* Previous Button */}
            {imageList.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setPreviewIdx((prev) =>
                    prev > 0 ? prev - 1 : imageList.length - 1
                  )
                }
                className="absolute left-1 sm:left-4 z-20 p-3 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/20 transition-all hover:scale-110 cursor-pointer shadow-xl"
                title="Previous photo (Left arrow)"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            {/* High-Res Photo Display */}
            <img
              src={imageList[previewIdx]}
              alt={`Full preview ${previewIdx + 1}`}
              className="max-h-[74vh] max-w-full object-contain rounded-2xl shadow-2xl border border-white/15"
            />

            {/* Next Button */}
            {imageList.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setPreviewIdx((prev) =>
                    prev < imageList.length - 1 ? prev + 1 : 0
                  )
                }
                className="absolute right-1 sm:right-4 z-20 p-3 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/20 transition-all hover:scale-110 cursor-pointer shadow-xl"
                title="Next photo (Right arrow)"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}
          </div>

          {/* Modal Footer: Image URL & Direct Link */}
          <div
            className="w-full max-w-5xl py-2 flex items-center justify-between gap-4 text-xs text-slate-400 border-t border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="truncate font-mono text-[11px] max-w-lg opacity-80 select-all">
              {imageList[previewIdx]}
            </span>
            <a
              href={imageList[previewIdx]}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors flex items-center gap-1.5 shrink-0"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open in new tab</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

