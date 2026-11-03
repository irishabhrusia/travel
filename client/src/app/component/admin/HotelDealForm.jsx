"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Building,
  Plane,
  Star,
  MapPin,
  Sparkles,
  Calendar,
  IndianRupee,
  Link as LinkIcon,
  Luggage,
} from "lucide-react";
import {
  SplitEditorLayout,
  PreviewPane,
  ImageUploader,
  ListEditor,
  ToggleSwitch,
  useToast,
} from "../../ytc-admin/components";
import PublicHotelDealCard from "../cards/PublicHotelDealCard";
import PublicFlightDealCard from "../cards/PublicFlightDealCard";

export default function HotelDealForm({
  initialData = null,
  isEdit = false,
  defaultType = "hotel",
  onSubmit,
}) {
  const router = useRouter();
  const toast = useToast();

  const [dealType, setDealType] = useState(
    initialData?.dealType || defaultType || "hotel"
  );

  // Common fields
  const [name, setName] = useState(initialData?.name || "");
  const [startingPrice, setStartingPrice] = useState(
    initialData?.startingPrice ?? (dealType === "flight" ? 2499 : 4999)
  );
  const [image, setImage] = useState(
    initialData?.image ||
      (dealType === "flight"
        ? "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80"
        : "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80")
  );
  const [description, setDescription] = useState(
    initialData?.description || ""
  );
  const [validTill, setValidTill] = useState(
    initialData?.validTill
      ? new Date(initialData.validTill).toISOString().split("T")[0]
      : ""
  );
  const [isActive, setIsActive] = useState(initialData?.isActive ?? true);
  const [order, setOrder] = useState(initialData?.order ?? 1);

  // Hotel-specific fields
  const [city, setCity] = useState(initialData?.city || "");
  const [starRating, setStarRating] = useState(initialData?.starRating ?? 4);
  const [pricePerNight, setPricePerNight] = useState(
    initialData?.pricePerNight || initialData?.startingPrice || 4999
  );
  const [amenities, setAmenities] = useState(
    Array.isArray(initialData?.amenities) && initialData.amenities.length > 0
      ? initialData.amenities
      : ["Free Wi-Fi", "Breakfast Included", "Swimming Pool", "Airport Shuttle"]
  );
  const [locationLink, setLocationLink] = useState(
    initialData?.locationLink || ""
  );
  const [gallery, setGallery] = useState(
    Array.isArray(initialData?.gallery) ? initialData.gallery : []
  );

  // Flight-specific fields
  const [fromCity, setFromCity] = useState(initialData?.fromCity || "New Delhi (DEL)");
  const [toCity, setToCity] = useState(initialData?.toCity || "Goa (GOI)");
  const [airline, setAirline] = useState(initialData?.airline || "IndiGo");
  const [tripType, setTripType] = useState(initialData?.tripType || "one-way");

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const currentFormData = {
    dealType,
    name:
      dealType === "flight" && !name.trim()
        ? `${fromCity} to ${toCity} (${airline})`
        : name,
    startingPrice: Number(startingPrice) || (dealType === "flight" ? 2499 : 4999),
    image,
    description,
    validTill: validTill ? new Date(validTill).toISOString() : null,
    isActive,
    order: Number(order) || 1,
    // Hotel
    city: dealType === "hotel" ? city : undefined,
    starRating: dealType === "hotel" ? Number(starRating) || 4 : undefined,
    pricePerNight: dealType === "hotel" ? Number(pricePerNight || startingPrice) || 4999 : undefined,
    amenities: dealType === "hotel" ? amenities : undefined,
    locationLink: dealType === "hotel" ? locationLink : undefined,
    gallery: dealType === "hotel" ? gallery : undefined,
    // Flight
    fromCity: dealType === "flight" ? fromCity : undefined,
    toCity: dealType === "flight" ? toCity : undefined,
    airline: dealType === "flight" ? airline : undefined,
    tripType: dealType === "flight" ? tripType : undefined,
  };

  const handleDiscard = () => {
    if (initialData) {
      setDealType(initialData.dealType || "hotel");
      setName(initialData.name || "");
      setStartingPrice(initialData.startingPrice ?? 4999);
      setImage(initialData.image || "");
      setDescription(initialData.description || "");
      setValidTill(
        initialData.validTill
          ? new Date(initialData.validTill).toISOString().split("T")[0]
          : ""
      );
      setIsActive(initialData.isActive ?? true);
      setOrder(initialData.order ?? 1);

      setCity(initialData.city || "");
      setStarRating(initialData.starRating ?? 4);
      setPricePerNight(initialData.pricePerNight ?? 4999);
      setAmenities(initialData.amenities || ["Free Wi-Fi", "Breakfast Included"]);
      setLocationLink(initialData.locationLink || "");
      setGallery(initialData.gallery || []);

      setFromCity(initialData.fromCity || "New Delhi (DEL)");
      setToCity(initialData.toCity || "Goa (GOI)");
      setAirline(initialData.airline || "IndiGo");
      setTripType(initialData.tripType || "one-way");
    } else {
      setName("");
      setStartingPrice(dealType === "flight" ? 2499 : 4999);
      setImage("");
      setDescription("");
      setCity("");
      setFromCity("New Delhi (DEL)");
      setToCity("Goa (GOI)");
    }
    setError("");
    setSuccessMsg("");
    toast.info("Changes reverted to saved version.");
  };

  const handleSave = async (publishStatus) => {
    setError("");
    setSuccessMsg("");

    if (dealType === "hotel") {
      if (!name.trim()) {
        setError("Deal title / hotel name is required.");
        toast.error("Please enter a hotel deal title.");
        return;
      }
      if (!city.trim()) {
        setError("Location / city is required for hotels.");
        toast.error("Please enter a destination city.");
        return;
      }
      if (!image.trim()) {
        setError("Cover photo is required.");
        toast.error("Please provide a cover image.");
        return;
      }
    } else {
      if (!fromCity.trim()) {
        setError("Departure city is required.");
        toast.error("Please enter origin departure city.");
        return;
      }
      if (!toCity.trim()) {
        setError("Arrival city is required.");
        toast.error("Please enter destination arrival city.");
        return;
      }
      if (fromCity.trim().toLowerCase() === toCity.trim().toLowerCase()) {
        setError("Departure and arrival cities must be different.");
        toast.error("Origin and destination cities cannot be identical.");
        return;
      }
    }

    const payload = {
      ...currentFormData,
      isActive: Boolean(publishStatus),
    };

    // Clean undefined fields
    Object.keys(payload).forEach((k) => payload[k] === undefined && delete payload[k]);

    try {
      setSaving(true);
      const res = await onSubmit(payload);
      if (res.success) {
        setIsActive(Boolean(publishStatus));
        const statusText = publishStatus ? "published live" : "saved as draft";
        setSuccessMsg(`Deal ${statusText} successfully!`);
        toast.success(`Deal ${statusText}`);
        if (!isEdit && res.data?.deal?._id) {
          router.push(`/ytc-admin/hotels-flights/${res.data.deal._id}`);
        } else if (!isEdit && res.data?.deal?.id) {
          router.push(`/ytc-admin/hotels-flights/${res.data.deal.id}`);
        }
      } else {
        setError(res.message || "Failed to save deal.");
        toast.error(res.message || "Failed to save.");
      }
    } catch (err) {
      setError(err.message || "An unexpected error occurred while saving.");
      toast.error(err.message || "Error saving deal.");
    } finally {
      setSaving(false);
    }
  };

  const formContent = (
    <div className="space-y-6">
      {/* 1. Category Switcher (only when creating new or clearly indicated) */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <h3 className="font-heading font-black text-sm text-slate-900 tracking-tight">
              1. Deal Category &amp; Type
            </h3>
          </div>
          {isEdit && (
            <span className="text-[11px] font-bold text-slate-400 bg-slate-100 px-2.5 py-1 rounded-full uppercase tracking-wider">
              {dealType} deal
            </span>
          )}
        </div>

        {!isEdit ? (
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => {
                setDealType("hotel");
                setStartingPrice(4999);
              }}
              className={`p-4 rounded-2xl border text-left flex items-start gap-3 transition-all ${
                dealType === "hotel"
                  ? "border-amber-500 bg-amber-50/50 ring-2 ring-amber-500/20"
                  : "border-slate-200 bg-slate-50/60 hover:bg-slate-100"
              }`}
            >
              <Building className={`w-5 h-5 shrink-0 mt-0.5 ${dealType === "hotel" ? "text-amber-600" : "text-slate-400"}`} />
              <div>
                <p className={`font-bold text-sm ${dealType === "hotel" ? "text-slate-900" : "text-slate-700"}`}>
                  Hotel / Resort Stay
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Luxury villas, palace stays, breakfast deals &amp; resort packages.
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                setDealType("flight");
                setStartingPrice(2499);
              }}
              className={`p-4 rounded-2xl border text-left flex items-start gap-3 transition-all ${
                dealType === "flight"
                  ? "border-amber-500 bg-amber-50/50 ring-2 ring-amber-500/20"
                  : "border-slate-200 bg-slate-50/60 hover:bg-slate-100"
              }`}
            >
              <Plane className={`w-5 h-5 shrink-0 mt-0.5 ${dealType === "flight" ? "text-amber-600" : "text-slate-400"}`} />
              <div>
                <p className={`font-bold text-sm ${dealType === "flight" ? "text-slate-900" : "text-slate-700"}`}>
                  Special Flight Deal
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Discounted airfares, route specials &amp; one-way/round-trip packages.
                </p>
              </div>
            </button>
          </div>
        ) : null}
      </div>

      {/* 2. Specific Deal Fields */}
      {dealType === "hotel" ? (
        <div className="bg-white p-6 sm:p-7 rounded-3xl border border-slate-200/90 shadow-xs space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <Building className="w-4 h-4 text-amber-500" />
            <h3 className="font-heading font-black text-sm text-slate-900 tracking-tight">
              2. Hotel Information
            </h3>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Hotel / Resort Name *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Taj Lake Palace Royal Suite Deal"
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="flex items-center text-xs font-bold text-slate-700 uppercase tracking-wider h-5 mb-1.5 whitespace-nowrap">
                City / Location *
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Udaipur, Rajasthan"
                  className="w-full pl-9 pr-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                />
              </div>
            </div>

            <div>
              <label className="flex items-center text-xs font-bold text-slate-700 uppercase tracking-wider h-5 mb-1.5 whitespace-nowrap">
                Star Rating
              </label>
              <select
                value={starRating}
                onChange={(e) => setStarRating(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
              >
                <option value={3}>3 Star Standard</option>
                <option value={4}>4 Star Premium</option>
                <option value={5}>5 Star Luxury</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="flex items-center text-xs font-bold text-slate-700 uppercase tracking-wider h-5 mb-1.5 whitespace-nowrap">
                Price Per Night (₹) *
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">
                  ₹
                </span>
                <input
                  type="number"
                  min="0"
                  value={startingPrice}
                  onChange={(e) => {
                    setStartingPrice(e.target.value);
                    setPricePerNight(e.target.value);
                  }}
                  className="w-full pl-8 pr-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                />
              </div>
            </div>

            <div>
              <label className="flex items-center text-xs font-bold text-slate-700 uppercase tracking-wider h-5 mb-1.5 whitespace-nowrap">
                Valid Till (Optional)
              </label>
              <input
                type="date"
                value={validTill}
                onChange={(e) => setValidTill(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Google Maps Location Link (Optional)
            </label>
            <div className="relative">
              <LinkIcon className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="url"
                value={locationLink}
                onChange={(e) => setLocationLink(e.target.value)}
                placeholder="https://maps.google.com/..."
                className="w-full pl-9 pr-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Deal Inclusions / Highlights
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Free airport transfer, welcome drink, complimentary breakfast & late checkout."
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 leading-relaxed"
            />
          </div>

          <div>
            <ListEditor
              items={amenities}
              onChange={setAmenities}
              label="Hotel Amenities &amp; Perks"
              placeholder="e.g. Infinity Pool, Free Wi-Fi, Spa, Gym"
            />
          </div>
        </div>
      ) : (
        /* Flight Specific Fields */
        <div className="bg-white p-6 sm:p-7 rounded-3xl border border-slate-200/90 shadow-xs space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <Plane className="w-4 h-4 text-amber-500" />
            <h3 className="font-heading font-black text-sm text-slate-900 tracking-tight">
              2. Flight Deal Route &amp; Carrier
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="flex items-center text-xs font-bold text-slate-700 uppercase tracking-wider h-5 mb-1.5 whitespace-nowrap">
                Departure City (Origin) *
              </label>
              <input
                type="text"
                value={fromCity}
                onChange={(e) => setFromCity(e.target.value)}
                placeholder="e.g. New Delhi (DEL)"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
              />
            </div>

            <div>
              <label className="flex items-center text-xs font-bold text-slate-700 uppercase tracking-wider h-5 mb-1.5 whitespace-nowrap">
                Arrival City (Destination) *
              </label>
              <input
                type="text"
                value={toCity}
                onChange={(e) => setToCity(e.target.value)}
                placeholder="e.g. Goa (GOI)"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="flex items-center text-xs font-bold text-slate-700 uppercase tracking-wider h-5 mb-1.5 whitespace-nowrap">
                Airline Carrier
              </label>
              <input
                type="text"
                value={airline}
                onChange={(e) => setAirline(e.target.value)}
                placeholder="e.g. IndiGo, Air India, SpiceJet"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
              />
            </div>

            <div>
              <label className="flex items-center text-xs font-bold text-slate-700 uppercase tracking-wider h-5 mb-1.5 whitespace-nowrap">
                Trip Type
              </label>
              <select
                value={tripType}
                onChange={(e) => setTripType(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
              >
                <option value="one-way">One Way</option>
                <option value="round-trip">Round Trip</option>
              </select>
            </div>

            <div>
              <label className="flex items-center text-xs font-bold text-slate-700 uppercase tracking-wider h-5 mb-1.5 whitespace-nowrap">
                Fare From (₹) *
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">
                  ₹
                </span>
                <input
                  type="number"
                  min="0"
                  value={startingPrice}
                  onChange={(e) => setStartingPrice(e.target.value)}
                  className="w-full pl-8 pr-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="flex items-center text-xs font-bold text-slate-700 uppercase tracking-wider h-5 mb-1.5 whitespace-nowrap">
                Deal Name (Optional)
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={`Auto: ${fromCity} to ${toCity}`}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
              />
            </div>

            <div>
              <label className="flex items-center text-xs font-bold text-slate-700 uppercase tracking-wider h-5 mb-1.5 whitespace-nowrap">
                Valid Till (Optional)
              </label>
              <input
                type="date"
                value={validTill}
                onChange={(e) => setValidTill(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Flight Description &amp; Baggage Terms
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Includes 15kg check-in baggage + 7kg cabin, meal included, free cancellation up to 48 hrs."
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 leading-relaxed"
            />
          </div>
        </div>
      )}

      {/* 3. Cover Photo & Gallery */}
      <div className="bg-white p-6 sm:p-7 rounded-3xl border border-slate-200/90 shadow-xs space-y-6">
        <ImageUploader
          images={image ? [image] : []}
          onChange={(imgs) => setImage(imgs[0] || "")}
          maxImages={1}
          multiple={false}
          label={dealType === "hotel" ? "3A. Hotel Cover Photo *" : "3A. Flight Promo Image (Optional)"}
          description={
            dealType === "hotel"
              ? "High quality horizontal photo of the resort facade, luxury room, or pool."
              : "Scenic image of the destination or aircraft graphic."
          }
        />

        {dealType === "hotel" && (
          <div className="pt-4 border-t border-slate-100">
            <ImageUploader
              images={gallery}
              onChange={setGallery}
              maxImages={6}
              multiple={true}
              label="3B. Stay Gallery (Up to 6 Photos)"
              description="Room interiors, pool, dining, and scenic views."
            />
          </div>
        )}
      </div>

      {/* 4. Sorting & Visibility */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-xs space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <h3 className="font-heading font-black text-sm text-slate-900 tracking-tight">
            4. Display Order &amp; Status
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-center">
            <ToggleSwitch
              checked={isActive}
              onChange={setIsActive}
              label="Deal Visibility"
              description="Visible on public website deals showcase"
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

  const previewContent = (
    <PreviewPane
      title={dealType === "flight" ? "Flight Deal Card Preview" : "Stay Deal Card Preview"}
      badge="Live Card"
    >
      <div className="max-w-sm mx-auto">
        {dealType === "flight" ? (
          <PublicFlightDealCard deal={currentFormData} isPreview={true} />
        ) : (
          <PublicHotelDealCard deal={currentFormData} isPreview={true} />
        )}
      </div>
    </PreviewPane>
  );

  return (
    <SplitEditorLayout
      title={
        isEdit
          ? `Edit Deal: ${initialData?.name || "Deal"}`
          : dealType === "flight"
          ? "Add New Flight Deal"
          : "Add New Stay Deal"
      }
      subtitle="Exclusive partnership stay deals, seasonal resort discounts, and bundled flight packages."
      backHref="/ytc-admin/hotels-flights"
      backLabel="Back to Deals"
      initialData={initialData}
      currentData={currentFormData}
      isEdit={isEdit}
      itemName={dealType === "flight" ? "Flight Deal" : "Hotel Deal"}
      liveSiteUrl="/hotels-flights"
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
