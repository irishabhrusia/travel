"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Compass,
  Clock,
  Star,
  Sparkles,
  IndianRupee,
  Calendar,
  Plus,
  Trash2,
  MapPin,
} from "lucide-react";
import {
  SplitEditorLayout,
  PreviewPane,
  LaptopPreview,
  ImageUploader,
  ListEditor,
  ToggleSwitch,
  useToast,
} from "../../ytc-admin/components";
import PublicPackageCard from "../cards/PublicPackageCard";
import { destinationService } from "@/lib/adminService";

export default function PackageForm({
  initialData = null,
  isEdit = false,
  onSubmit,
}) {
  const router = useRouter();
  const toast = useToast();

  const [previewMode, setPreviewMode] = useState("card"); // "card" | "laptop"

  // Destination Options from DB
  const [destOptions, setDestOptions] = useState([]);

  // Form State
  const [title, setTitle] = useState(initialData?.title || "");
  const [slug, setSlug] = useState(initialData?.slug || "");
  const [slugCustomized, setSlugCustomized] = useState(Boolean(initialData?.slug));
  const [category, setCategory] = useState(initialData?.category || "domestic");
  const [destinationId, setDestinationId] = useState(
    initialData?.destination?._id || initialData?.destination || ""
  );
  const [destinationName, setDestinationName] = useState(initialData?.destinationName || "");
  const [duration, setDuration] = useState(initialData?.duration || "5 Days / 4 Nights");
  const [price, setPrice] = useState(initialData?.price ?? 24999);
  const [discountedPrice, setDiscountedPrice] = useState(initialData?.discountedPrice ?? 21999);
  const [rating, setRating] = useState(initialData?.rating ?? 4.8);
  const [overview, setOverview] = useState(initialData?.overview || "");

  // Highlights
  const [highlights, setHighlights] = useState(
    initialData?.highlights || ["4-Star Hotel Stay", "Daily Breakfast & Dinner", "Private AC Cab", "All Sightseeing Included"]
  );

  // Itinerary
  const [itinerary, setItinerary] = useState(
    initialData?.itinerary?.length
      ? initialData.itinerary
      : [
          { day: 1, title: "Arrival & Hotel Check-in", description: "Arrive at the destination airport or station. Private transfer to your hotel. Evening at leisure." },
          { day: 2, title: "Iconic Sightseeing & Heritage Exploration", description: "Full-day guided tour covering signature landmarks and scenic photo stops." },
          { day: 3, title: "Scenic Valley Excursion & Activities", description: "Day trip to nearby nature points with outdoor adventures and local dining." },
          { day: 4, title: "Cultural Immersion & Local Markets", description: "Visit traditional artisan markets and enjoy authentic cultural experiences." },
          { day: 5, title: "Departure with Cherished Memories", description: "Breakfast at hotel, checkout, and private transfer to airport/station." },
        ]
  );

  // Inclusions & Exclusions
  const [inclusions, setInclusions] = useState(
    initialData?.inclusions || [
      "Accommodation in 3/4-Star Hotels",
      "Daily Breakfast and Dinner",
      "Private AC Cab for Sightseeing & Transfers",
      "Dedicated Driver Allowances, Tolls, and Parking",
    ]
  );

  const [exclusions, setExclusions] = useState(
    initialData?.exclusions || [
      "Flight or Train tickets (Bookable with YTC)",
      "Monument Entry Fees and Camera Permits",
      "Personal Expenses and Laundry",
      "Travel Insurance",
    ]
  );

  // Best time & Notes
  const [bestTimeToVisit, setBestTimeToVisit] = useState(initialData?.bestTimeToVisit || "October to March");
  const [notes, setNotes] = useState(initialData?.notes || "");

  // Images
  const [gallery, setGallery] = useState(
    initialData?.gallery?.length
      ? initialData.gallery
      : initialData?.coverImage
      ? [initialData.coverImage]
      : [
          "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=800&q=80",
        ]
  );

  // Visibility & Sorting
  const [isFeatured, setIsFeatured] = useState(initialData?.isFeatured ?? false);
  const [isActive, setIsActive] = useState(initialData?.isActive ?? true);
  const [order, setOrder] = useState(initialData?.order ?? 0);

  // UI state
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [isDirty, setIsDirty] = useState(false);

  // Load Destinations for dropdown
  useEffect(() => {
    destinationService.getAll({ limit: 100 })
      .then((res) => {
        if (res?.success && res?.data?.destinations) {
          setDestOptions(res.data.destinations);
        }
      })
      .catch(() => {});
  }, []);

  // Auto-generate slug from title
  useEffect(() => {
    if (!slugCustomized && title) {
      const generated = title
        .toLowerCase()
        .trim()
        .replace(/&/g, "and")
        .replace(/[\s\W-]+/g, "-")
        .replace(/^-+|-+$/g, "");
      setSlug(generated);
    }
  }, [title, slugCustomized]);

  const markDirty = () => {
    if (!isDirty) setIsDirty(true);
  };

  // Calculate live discount percentage
  const discountPercent =
    price && discountedPrice && Number(discountedPrice) < Number(price)
      ? Math.round(((Number(price) - Number(discountedPrice)) / Number(price)) * 100)
      : 0;

  // Day itinerary handlers
  const handleAddDay = () => {
    const nextDay = itinerary.length + 1;
    setItinerary([
      ...itinerary,
      {
        day: nextDay,
        title: `Day ${nextDay} Itinerary`,
        description: "Explore local landmarks and scenic sights.",
      },
    ]);
    markDirty();
  };

  const handleUpdateDay = (index, field, value) => {
    const updated = [...itinerary];
    updated[index][field] = value;
    setItinerary(updated);
    markDirty();
  };

  const handleRemoveDay = (index) => {
    const filtered = itinerary.filter((_, i) => i !== index);
    const renumbered = filtered.map((item, idx) => ({ ...item, day: idx + 1 }));
    setItinerary(renumbered);
    markDirty();
  };

  const handleSave = async (publishStatus) => {
    setError("");
    setSuccessMsg("");

    if (!title.trim()) {
      setError("Please provide a package title.");
      toast.error("Package title is required.");
      return;
    }

    if (!gallery.length) {
      setError("Please add at least one photo for this tour package.");
      toast.error("At least one photo is required.");
      return;
    }

    if (discountedPrice && Number(discountedPrice) >= Number(price)) {
      setError("Discounted promotional price must be strictly less than standard regular price.");
      toast.error("Discounted price must be strictly less than standard price.");
      return;
    }

    const payload = {
      title: title.trim(),
      slug: slug.trim(),
      category,
      destination: destinationId || undefined,
      destinationName: destinationName.trim() || undefined,
      duration: duration.trim(),
      price: Number(price),
      discountedPrice: discountedPrice ? Number(discountedPrice) : null,
      rating: Number(rating) || 4.8,
      overview: overview.trim(),
      highlights: highlights.filter(Boolean),
      itinerary: itinerary.map((it, idx) => ({
        day: idx + 1,
        title: it.title?.trim() || `Day ${idx + 1}`,
        description: it.description?.trim() || "",
      })),
      inclusions: inclusions.filter(Boolean),
      exclusions: exclusions.filter(Boolean),
      bestTimeToVisit: bestTimeToVisit.trim(),
      notes: notes.trim(),
      coverImage: gallery[0] || "",
      gallery: gallery.slice(0, 10),
      isFeatured: Boolean(isFeatured),
      isActive: Boolean(publishStatus),
      order: Number(order) || 0,
    };

    setSaving(true);
    try {
      const result = await onSubmit(payload);
      if (result?.success) {
        setIsDirty(false);
        setSuccessMsg(isEdit ? "Package updated successfully!" : "Tour Package published!");
        toast.success(isEdit ? "Package updated!" : "Tour Package published!");
        setTimeout(() => {
          router.push("/ytc-admin/tours");
        }, 800);
      } else {
        setError(result?.message || "Failed to save tour package.");
        toast.error(result?.message || "Failed to save tour package.");
      }
    } catch (err) {
      setError(err?.message || "An unexpected error occurred.");
      toast.error(err?.message || "An unexpected error occurred.");
    } finally {
      setSaving(false);
    }
  };

  // Preview Data fed into Public Component
  const previewData = {
    id: initialData?.id || initialData?._id || "preview-package",
    _id: initialData?._id || "preview-package",
    title: title || "Signature Holiday Tour Package",
    slug: slug || "signature-holiday-tour",
    category,
    destinationName: destinationName || "Kashmir Valley",
    duration: duration || "5 Days / 4 Nights",
    price: Number(price) || 24999,
    discountedPrice: discountedPrice ? Number(discountedPrice) : undefined,
    rating: Number(rating) || 4.8,
    overview: overview || "Explore incredible scenic valleys, luxury stays, and private transfers.",
    highlights: highlights.length ? highlights : ["4-Star Hotel Stay", "Private AC Cab"],
    itinerary,
    inclusions,
    exclusions,
    bestTimeToVisit,
    notes,
    coverImage: gallery[0] || "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80",
    gallery,
    isFeatured,
    isActive,
    order,
  };

  // Form Editor Pane Content
  const formContent = (
    <div className="space-y-6">
      {/* 1. Basic Tour Information */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs space-y-5">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
          <Compass className="w-4 h-4 text-amber-500" />
          <h3 className="font-heading font-black text-sm text-slate-900 tracking-tight">
            1. Tour Package Overview
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Tour Package Title *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                markDirty();
              }}
              placeholder="e.g. Kashmir Paradise & Snowy Gulmarg Holiday"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 font-bold placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400/40 focus:border-amber-400"
            />
          </div>

          <div>
            <label className="flex items-center text-xs font-bold text-slate-700 h-5 mb-1.5 whitespace-nowrap">
              URL Slug (Unique)
            </label>
            <input
              type="text"
              value={slug}
              onChange={(e) => {
                setSlug(e.target.value);
                setSlugCustomized(true);
                markDirty();
              }}
              placeholder="kashmir-paradise-tour"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-800 font-mono focus:outline-none focus:ring-2 focus:ring-amber-400/40"
            />
          </div>

          <div>
            <label className="flex items-center text-xs font-bold text-slate-700 h-5 mb-1.5 whitespace-nowrap">
              Tour Category *
            </label>
            <select
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                markDirty();
              }}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-amber-400/40 cursor-pointer"
            >
              <option value="domestic">Domestic Tour (India)</option>
              <option value="international">International Tour</option>
            </select>
          </div>

          <div>
            <label className="flex items-center text-xs font-bold text-slate-700 h-5 mb-1.5 whitespace-nowrap">
              Linked Destination
            </label>
            <select
              value={destinationId}
              onChange={(e) => {
                const selectedId = e.target.value;
                setDestinationId(selectedId);
                const found = destOptions.find((d) => d._id === selectedId);
                if (found) setDestinationName(found.name);
                markDirty();
              }}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-amber-400/40 cursor-pointer"
            >
              <option value="">Select linked destination...</option>
              {destOptions.map((dest) => (
                <option key={dest._id} value={dest._id}>
                  {dest.name} ({dest.category === "india" ? "India" : "International"})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="flex items-center text-xs font-bold text-slate-700 h-5 mb-1.5 whitespace-nowrap">
              Duration *
            </label>
            <input
              type="text"
              required
              value={duration}
              onChange={(e) => {
                setDuration(e.target.value);
                markDirty();
              }}
              placeholder="e.g. 5 Days / 4 Nights"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400/40"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Overview & Package Summary
            </label>
            <textarea
              rows={3}
              value={overview}
              onChange={(e) => {
                setOverview(e.target.value);
                markDirty();
              }}
              placeholder="Comprehensive summary of what makes this holiday trip extraordinary..."
              className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400/40 resize-y"
            />
          </div>
        </div>
      </div>

      {/* 2. Pricing & Currency (INR Only) */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <IndianRupee className="w-4 h-4 text-emerald-600" />
            <h3 className="font-heading font-black text-sm text-slate-900 tracking-tight">
              2. Pricing & Discount (INR ₹)
            </h3>
          </div>
          {discountPercent > 0 && (
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-extrabold text-[11px] border border-emerald-200">
              {discountPercent}% OFF
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
          <div className="space-y-1.5">
            <label className="flex items-center text-xs font-bold text-slate-700 h-5 whitespace-nowrap">
              <span>Regular Price (₹) *</span>
            </label>
            <input
              type="number"
              min="0"
              required
              value={price}
              onChange={(e) => {
                setPrice(e.target.value);
                markDirty();
              }}
              placeholder="24999"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400/40"
            />
            <span className="text-[10px] text-slate-400 block h-4">
              Original standard package price.
            </span>
          </div>

          <div className="space-y-1.5">
            <label className="flex items-center text-xs font-bold text-slate-700 h-5 whitespace-nowrap">
              <span>Promotional Discounted Price (₹, Optional)</span>
            </label>
            <input
              type="number"
              min="0"
              value={discountedPrice}
              onChange={(e) => {
                setDiscountedPrice(e.target.value);
                markDirty();
              }}
              placeholder="21999"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm font-bold text-emerald-600 focus:outline-none focus:ring-2 focus:ring-amber-400/40"
            />
            <div className="min-h-4">
              {discountedPrice && Number(discountedPrice) >= Number(price) ? (
                <span className="text-[11px] font-semibold text-rose-500 flex items-center gap-1">
                  ⚠ Must be strictly less than standard regular price (₹{Number(price || 0).toLocaleString('en-IN')})
                </span>
              ) : discountedPrice && discountPercent > 0 ? (
                <span className="text-[11px] font-semibold text-emerald-600 flex items-center gap-1">
                  ✓ ₹{(Number(price) - Number(discountedPrice)).toLocaleString('en-IN')} savings ({discountPercent}% OFF)
                </span>
              ) : (
                <span className="text-[10px] text-slate-400 block">
                  Optional promotional rate for special offers.
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 3. Photos & Cover Uploader */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs">
        <ImageUploader
          images={gallery}
          onChange={(newGallery) => {
            setGallery(newGallery);
            markDirty();
          }}
          maxImages={8}
          multiple={true}
          label="3. Tour Photos & Cover Image"
          description="Upload photos or paste URLs. The first photo is automatically used as the card cover."
        />
      </div>

      {/* 4. Highlights List */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs">
        <ListEditor
          items={highlights}
          onChange={(newList) => {
            setHighlights(newList);
            markDirty();
          }}
          label="4. Package Highlights"
          description="Key selling points rendered on the package card (e.g. 4-Star Stay, Houseboat, Private AC Cab)."
          placeholder="e.g. Complimentary Dal Lake Shikara Ride"
        />
      </div>

      {/* 5. Day-by-Day Itinerary */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-amber-500" />
            <h3 className="font-heading font-black text-sm text-slate-900 tracking-tight">
              5. Day-by-Day Detailed Itinerary
            </h3>
          </div>
          <button
            type="button"
            onClick={handleAddDay}
            className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Day</span>
          </button>
        </div>

        <div className="space-y-3">
          {itinerary.map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="w-6 h-6 rounded-lg bg-amber-500 text-slate-950 font-black text-xs flex items-center justify-center shrink-0">
                  D{item.day || idx + 1}
                </span>
                <input
                  type="text"
                  value={item.title}
                  onChange={(e) => handleUpdateDay(idx, "title", e.target.value)}
                  placeholder={`Day ${idx + 1} Title (e.g. Arrival & Houseboat Stay)`}
                  className="flex-1 px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-400/40"
                />
                {itinerary.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveDay(idx)}
                    className="p-1 rounded text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                    title="Remove day"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <textarea
                rows={2}
                value={item.description}
                onChange={(e) => handleUpdateDay(idx, "description", e.target.value)}
                placeholder="Day activities, transfers, hotel night and meals..."
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-400/40"
              />
            </div>
          ))}
        </div>
      </div>

      {/* 6. Inclusions & Exclusions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs">
          <ListEditor
            items={inclusions}
            onChange={(newList) => {
              setInclusions(newList);
              markDirty();
            }}
            label="6A. What's Included"
            placeholder="e.g. Daily Buffet Breakfast"
          />
        </div>

        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs">
          <ListEditor
            items={exclusions}
            onChange={(newList) => {
              setExclusions(newList);
              markDirty();
            }}
            label="6B. What's Excluded"
            placeholder="e.g. Personal Laundry & Camera Fees"
          />
        </div>
      </div>

      {/* 7. Visibility & Sorting */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <h3 className="font-heading font-black text-sm text-slate-900 tracking-tight">
            7. Visibility & Featured Placement
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-stretch">
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-center">
            <ToggleSwitch
              checked={isActive}
              onChange={(val) => {
                setIsActive(val);
                markDirty();
              }}
              label="Active Status"
              description="Visible on public website"
            />
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-center">
            <ToggleSwitch
              checked={isFeatured}
              onChange={(val) => {
                setIsFeatured(val);
                markDirty();
              }}
              label="Featured Tour"
              description="Featured on homepage cards"
            />
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-center space-y-1.5">
            <label className="flex items-center text-xs font-bold text-slate-700 h-5 whitespace-nowrap">
              Sort Order
            </label>
            <input
              type="number"
              value={order}
              onChange={(e) => {
                setOrder(Number(e.target.value));
                markDirty();
              }}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-400/40"
            />
          </div>
        </div>
      </div>
    </div>
  );

  // Preview Pane Content
  const previewContent =
    previewMode === "laptop" ? (
      <LaptopPreview
        title="Tour Package Desktop View (1440px)"
        url={`https://yougotravel.com/tours/${slug || "package"}`}
        viewMode={previewMode}
        onViewModeChange={setPreviewMode}
        viewModeOptions={[
          { label: "Card View", value: "card" },
          { label: "Laptop Details", value: "laptop" },
        ]}
      >
        <div className="w-full min-h-[900px] bg-slate-50 text-slate-900 pb-16">
          {/* Header Banner */}
          <div className="relative h-80 bg-slate-900 text-white overflow-hidden">
            <img
              src={gallery[0] || "/placeholder-travel.jpg"}
              alt={title || "Tour Package"}
              className="w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
            <div className="absolute bottom-6 left-8 right-8 max-w-6xl mx-auto flex items-end justify-between">
              <div>
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase bg-amber-500 text-slate-950">
                  {category === "international" ? "International Holiday" : "Domestic Tour"}
                </span>
                <h1 className="text-3xl font-heading font-black mt-2 text-white">{title || "Package Title"}</h1>
                <p className="text-sm text-slate-300 mt-1">{destinationName} • {duration}</p>
              </div>
              <div className="text-right bg-slate-900/80 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/10">
                <span className="text-xs text-slate-400 block">Starting From</span>
                <span className="text-2xl font-black text-amber-400">
                  ₹{Number(discountedPrice || price || 0).toLocaleString("en-IN")}
                </span>
              </div>
            </div>
          </div>

          {/* Details Body */}
          <div className="max-w-6xl mx-auto px-8 mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
                <h3 className="font-heading font-black text-lg text-slate-900">Overview</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{overview || "Package overview details will appear here."}</p>
              </div>

              {highlights.length > 0 && (
                <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
                  <h3 className="font-heading font-black text-lg text-slate-900">Trip Highlights</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {highlights.map((h, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs font-semibold text-slate-700 bg-amber-50/60 p-2.5 rounded-xl border border-amber-200/40">
                        <span className="w-2 h-2 rounded-full bg-amber-500" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
                <h3 className="font-heading font-black text-base text-slate-900">Quick Booking Inquiry</h3>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
                  Inquiry form is simulated in preview mode.
                </div>
                <div className="btn-gold w-full py-3 rounded-xl text-center text-xs font-bold shadow-md">
                  Inquire Now
                </div>
              </div>
            </div>
          </div>
        </div>
      </LaptopPreview>
    ) : (
      <PreviewPane
        title="Tour Package Card Preview"
        viewMode={previewMode}
        onViewModeChange={setPreviewMode}
        viewModeOptions={[
          { label: "Card View", value: "card" },
          { label: "Laptop Details", value: "laptop" },
        ]}
      >
        <div className="py-2">
          <PublicPackageCard packageItem={previewData} isPreview={true} />
        </div>
      </PreviewPane>
    );

  // Current Form Data for Live Diffing
  const currentFormData = {
    title,
    slug,
    category,
    destination: destinationId,
    destinationName,
    duration,
    price: Number(price),
    discountedPrice: discountedPrice ? Number(discountedPrice) : undefined,
    rating: Number(rating) || 4.8,
    overview,
    highlights,
    itinerary,
    inclusions,
    exclusions,
    bestTimeToVisit,
    notes,
    gallery,
    coverImage: gallery[0] || "",
    isFeatured,
    isActive,
    order: Number(order) || 0,
  };

  // Discard changes & reset to last saved state
  const handleDiscard = () => {
    if (initialData) {
      setTitle(initialData.title || "");
      setSlug(initialData.slug || "");
      setSlugCustomized(Boolean(initialData.slug));
      setCategory(initialData.category || "domestic");
      setDestinationId(initialData.destination?._id || initialData.destination || "");
      setDestinationName(initialData.destinationName || "");
      setDuration(initialData.duration || "5 Days / 4 Nights");
      setPrice(initialData.price ?? 24999);
      setDiscountedPrice(initialData.discountedPrice ?? 21999);
      setRating(initialData.rating ?? 4.8);
      setOverview(initialData.overview || "");
      setHighlights(initialData.highlights || []);
      setItinerary(initialData.itinerary || []);
      setInclusions(initialData.inclusions || []);
      setExclusions(initialData.exclusions || []);
      setBestTimeToVisit(initialData.bestTimeToVisit || "");
      setNotes(initialData.notes || "");
      setGallery(
        initialData.gallery?.length
          ? initialData.gallery
          : initialData.coverImage
          ? [initialData.coverImage]
          : []
      );
      setIsFeatured(initialData.isFeatured ?? false);
      setIsActive(initialData.isActive ?? true);
      setOrder(initialData.order ?? 0);
    } else {
      setTitle("");
      setSlug("");
      setPrice(24999);
      setDiscountedPrice(21999);
      setOverview("");
      setHighlights(["4-Star Hotel Stay", "Daily Breakfast & Dinner", "Private AC Cab"]);
      setGallery([]);
    }
    setError("");
    setSuccessMsg("");
    toast.info("Changes reverted to saved version.");
  };

  return (
    <SplitEditorLayout
      title={isEdit ? `Edit Package: ${initialData?.title || title}` : "Create Tour Package"}
      subtitle="Configure pricing, itinerary, highlights and photos. The real public website card renders live on the right."
      backHref="/ytc-admin/tours"
      backLabel="Back to Tour Packages"
      initialData={initialData}
      currentData={currentFormData}
      isEdit={isEdit}
      itemName="Tour Package"
      liveSiteUrl="/tours"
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
