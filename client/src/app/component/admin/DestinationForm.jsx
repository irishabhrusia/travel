"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  MapPin,
  Flame,
  Star,
  Sparkles,
  IndianRupee,
  Calendar,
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
import PublicDestinationCard from "../cards/PublicDestinationCard";
import CityDetailModal from "../common/CityDetailModal";

export default function DestinationForm({
  initialData = null,
  isEdit = false,
  onSubmit,
}) {
  const router = useRouter();
  const toast = useToast();

  // Form State
  const [name, setName] = useState(initialData?.name || "");
  const [slug, setSlug] = useState(initialData?.slug || "");
  const [slugCustomized, setSlugCustomized] = useState(Boolean(initialData?.slug));
  const [category, setCategory] = useState(initialData?.category || "india");
  const [stateOrCountry, setStateOrCountry] = useState(initialData?.stateOrCountry || "");
  const [tagline, setTagline] = useState(initialData?.tagline || "");
  const [bestSeason, setBestSeason] = useState(initialData?.bestSeason || "");
  const [rating, setRating] = useState(initialData?.rating ?? 4.8);
  const [startingPrice, setStartingPrice] = useState(initialData?.startingPrice ?? 14999);
  const [overview, setOverview] = useState(initialData?.overview || "");
  const [highlights, setHighlights] = useState(
    initialData?.highlights || ["City Sightseeing", "Heritage Monuments", "Local Cuisine", "Private Cab Transfers"]
  );
  const [gallery, setGallery] = useState(
    initialData?.gallery?.length
      ? initialData.gallery
      : initialData?.image
      ? [initialData.image]
      : [
          "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=800&q=80",
        ]
  );
  const [isFamous, setIsFamous] = useState(initialData?.isFamous ?? false);
  const [isActive, setIsActive] = useState(initialData?.isActive ?? true);
  const [order, setOrder] = useState(initialData?.order ?? 0);

  // UI state
  const [previewMode, setPreviewMode] = useState("card"); // "card" | "popup"
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [isDirty, setIsDirty] = useState(false);

  // Auto-generate slug from name if not manually modified
  useEffect(() => {
    if (!slugCustomized && name) {
      const generated = name
        .toLowerCase()
        .trim()
        .replace(/&/g, "and")
        .replace(/[\s\W-]+/g, "-")
        .replace(/^-+|-+$/g, "");
      setSlug(generated);
    }
  }, [name, slugCustomized]);

  const markDirty = () => {
    if (!isDirty) setIsDirty(true);
  };

  const handleSave = async (publishStatus) => {
    setError("");
    setSuccessMsg("");

    if (!name.trim()) {
      setError("Please provide a destination name.");
      toast.error("Destination name is required.");
      return;
    }

    if (!gallery.length) {
      setError("Please add at least one photo for this destination.");
      toast.error("At least one photo is required.");
      return;
    }

    const payload = {
      name: name.trim(),
      slug: slug.trim(),
      category,
      stateOrCountry: stateOrCountry.trim() || (category === "india" ? "India" : "Foreign"),
      tagline: tagline.trim(),
      bestSeason: bestSeason.trim(),
      rating: Number(rating) || 4.8,
      startingPrice: Number(startingPrice) || 0,
      overview: overview.trim(),
      highlights: highlights.filter(Boolean),
      image: gallery[0] || "",
      gallery: gallery.slice(0, 5),
      isFamous: Boolean(isFamous),
      isActive: Boolean(publishStatus),
      order: Number(order) || 0,
    };

    setSaving(true);
    try {
      const result = await onSubmit(payload);
      if (result?.success) {
        setIsDirty(false);
        setSuccessMsg(isEdit ? "Destination updated successfully!" : "Destination published!");
        toast.success(isEdit ? "Destination updated!" : "Destination published!");
        setTimeout(() => {
          router.push("/ytc-admin/destinations");
        }, 800);
      } else {
        setError(result?.message || "Failed to save destination.");
        toast.error(result?.message || "Failed to save destination.");
      }
    } catch (err) {
      setError(err?.message || "An unexpected error occurred.");
      toast.error(err?.message || "An unexpected error occurred.");
    } finally {
      setSaving(false);
    }
  };

  // Preview Data fed into the real Public Component
  const previewData = {
    id: initialData?.id || initialData?._id || "preview-destination",
    _id: initialData?._id || "preview-destination",
    name: name || "Destination Name",
    slug: slug || "destination-name",
    category,
    stateOrCountry: stateOrCountry || (category === "india" ? "State, India" : "Country"),
    tagline: tagline || "Explore Scenic Wonders",
    bestSeason: bestSeason || "Oct - Mar",
    rating: Number(rating) || 4.8,
    startingPrice: Number(startingPrice) || 14999,
    overview: overview || "Detailed overview of experiences, scenic attractions, and tours.",
    highlights: highlights.length ? highlights : ["Sightseeing", "Luxury Stays"],
    image: gallery[0] || "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80",
    gallery: gallery.length ? gallery : ["https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80"],
    isFamous,
    isActive,
    order,
  };

  // Form Editor Pane Content
  const formContent = (
    <div className="space-y-6">
      {/* 1. Basic Details Card */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs space-y-5">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
          <MapPin className="w-4 h-4 text-amber-500" />
          <h3 className="font-heading font-black text-sm text-slate-900 tracking-tight">
            1. Destination Information
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Destination Name *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                markDirty();
              }}
              placeholder="e.g. Kashmir, Goa, Bali, Dubai"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400/40 focus:border-amber-400 font-semibold"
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
              placeholder="kashmir, goa-beach"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-800 font-mono focus:outline-none focus:ring-2 focus:ring-amber-400/40 focus:border-amber-400"
            />
          </div>

          <div>
            <label className="flex items-center text-xs font-bold text-slate-700 h-5 mb-1.5 whitespace-nowrap">
              Category *
            </label>
            <select
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                markDirty();
              }}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-amber-400/40 focus:border-amber-400 cursor-pointer"
            >
              <option value="india">Incredible India (Domestic)</option>
              <option value="foreign">International (Foreign)</option>
            </select>
          </div>

          <div>
            <label className="flex items-center text-xs font-bold text-slate-700 h-5 mb-1.5 whitespace-nowrap">
              State or Country *
            </label>
            <input
              type="text"
              value={stateOrCountry}
              onChange={(e) => {
                setStateOrCountry(e.target.value);
                markDirty();
              }}
              placeholder="e.g. Jammu & Kashmir, Indonesia, UAE"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400/40 focus:border-amber-400"
            />
          </div>

          <div>
            <label className="flex items-center text-xs font-bold text-slate-700 h-5 mb-1.5 whitespace-nowrap">
              Tagline / Catchphrase
            </label>
            <input
              type="text"
              value={tagline}
              onChange={(e) => {
                setTagline(e.target.value);
                markDirty();
              }}
              placeholder="e.g. Paradise on Earth, Sun & Sand"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400/40 focus:border-amber-400"
            />
          </div>

          <div>
            <label className="flex items-center text-xs font-bold text-slate-700 h-5 mb-1.5 whitespace-nowrap">
              Starting Price (₹) *
            </label>
            <input
              type="number"
              min="0"
              value={startingPrice}
              onChange={(e) => {
                setStartingPrice(Number(e.target.value));
                markDirty();
              }}
              placeholder="14999"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 font-bold focus:outline-none focus:ring-2 focus:ring-amber-400/40 focus:border-amber-400"
            />
          </div>

          <div>
            <label className="flex items-center text-xs font-bold text-slate-700 h-5 mb-1.5 whitespace-nowrap">
              Best Season / Months
            </label>
            <input
              type="text"
              value={bestSeason}
              onChange={(e) => {
                setBestSeason(e.target.value);
                markDirty();
              }}
              placeholder="e.g. October to March"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400/40 focus:border-amber-400"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Overview & Traveler Description
            </label>
            <textarea
              rows={3}
              value={overview}
              onChange={(e) => {
                setOverview(e.target.value);
                markDirty();
              }}
              placeholder="Captivating description of the destination for travelers..."
              className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400/40 focus:border-amber-400 resize-y"
            />
          </div>
        </div>
      </div>

      {/* 2. Photo Gallery & Cover Uploader */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs">
        <ImageUploader
          images={gallery}
          onChange={(newGallery) => {
            setGallery(newGallery);
            markDirty();
          }}
          maxImages={5}
          multiple={true}
          label="2. Destination Photos & Bento Gallery"
          description="Add up to 5 photos. The first photo will be used as the destination card cover."
        />
      </div>

      {/* 3. Highlights & Key Attractions */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs">
        <ListEditor
          items={highlights}
          onChange={(newList) => {
            setHighlights(newList);
            markDirty();
          }}
          label="3. Destination Highlights & Attractions"
          description="Bullet highlights shown on the card and detail popup (e.g. Dal Lake Shikara, Gulmarg Snow, etc.)."
          placeholder="e.g. Sunset Boat Cruise"
        />
      </div>

      {/* 4. Publishing & Organization */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <h3 className="font-heading font-black text-sm text-slate-900 tracking-tight">
            4. Visibility & Sorting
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
              description="Visible to public site"
            />
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-center">
            <ToggleSwitch
              checked={isFamous}
              onChange={(val) => {
                setIsFamous(val);
                markDirty();
              }}
              label="Famous City"
              description="Featured on homepage"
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
    previewMode === "popup" ? (
      <LaptopPreview
        title="City Detail Popup (1440px)"
        url={`https://yougotravel.com/destinations/${slug || "city"}`}
        viewMode={previewMode}
        onViewModeChange={setPreviewMode}
        viewModeOptions={[
          { label: "Card View", value: "card" },
          { label: "Laptop Popup", value: "popup" },
        ]}
      >
        <div className="w-full min-h-[900px] bg-slate-900/60 p-6 sm:p-12 flex items-center justify-center">
          <div className="w-full max-w-5xl">
            <CityDetailModal
              city={previewData}
              isOpen={true}
              isPreview={true}
              overrideData={previewData}
              onClose={() => setPreviewMode("card")}
            />
          </div>
        </div>
      </LaptopPreview>
    ) : (
      <PreviewPane
        title="Destination Card Preview"
        viewMode={previewMode}
        onViewModeChange={setPreviewMode}
        viewModeOptions={[
          { label: "Card View", value: "card" },
          { label: "Laptop Popup", value: "popup" },
        ]}
      >
        <div className="py-2">
          <PublicDestinationCard
            destination={previewData}
            onOpenModal={() => setPreviewMode("popup")}
            isPreview={true}
          />
        </div>
      </PreviewPane>
    );

  // Current Form State for Live Diffing
  const currentFormData = {
    name,
    slug,
    category,
    stateOrCountry,
    tagline,
    bestSeason,
    rating: Number(rating) || 4.8,
    startingPrice: Number(startingPrice) || 0,
    overview,
    highlights,
    gallery,
    image: gallery[0] || "",
    isFamous,
    isActive,
    order: Number(order) || 0,
  };

  // Discard changes & reset to last saved state
  const handleDiscard = () => {
    if (initialData) {
      setName(initialData.name || "");
      setSlug(initialData.slug || "");
      setSlugCustomized(Boolean(initialData.slug));
      setCategory(initialData.category || "india");
      setStateOrCountry(initialData.stateOrCountry || "");
      setTagline(initialData.tagline || "");
      setBestSeason(initialData.bestSeason || "");
      setRating(initialData.rating ?? 4.8);
      setStartingPrice(initialData.startingPrice ?? 14999);
      setOverview(initialData.overview || "");
      setHighlights(initialData.highlights || []);
      setGallery(
        initialData.gallery?.length
          ? initialData.gallery
          : initialData.image
          ? [initialData.image]
          : []
      );
      setIsFamous(initialData.isFamous ?? false);
      setIsActive(initialData.isActive ?? true);
      setOrder(initialData.order ?? 0);
    } else {
      setName("");
      setSlug("");
      setStartingPrice(14999);
      setOverview("");
      setHighlights(["City Sightseeing", "Heritage Monuments", "Local Cuisine"]);
      setGallery([]);
    }
    setError("");
    setSuccessMsg("");
    toast.info("Changes reverted to saved version.");
  };

  return (
    <SplitEditorLayout
      title={isEdit ? `Edit Destination: ${initialData?.name || name}` : "Create New Destination"}
      subtitle="Fill in destination details and photos. The right pane updates live with the actual public website card."
      backHref="/ytc-admin/destinations"
      backLabel="Back to Destinations"
      initialData={initialData}
      currentData={currentFormData}
      isEdit={isEdit}
      itemName="Destination"
      liveSiteUrl="/destinations"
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
