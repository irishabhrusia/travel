"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Car,
  IndianRupee,
  Users,
  Briefcase,
  Sparkles,
  Plus,
  ShieldAlert,
  Info,
  Images,
} from "lucide-react";
import {
  SplitEditorLayout,
  PreviewPane,
  ImageUploader,
  ListEditor,
  ToggleSwitch,
  useToast,
} from "../../ytc-admin/components";
import PublicCabCard from "../cards/PublicCabCard";
import { cabTypeService } from "@/lib/adminService";

export default function CabForm({
  initialData = null,
  isEdit = false,
  onSubmit,
}) {
  const router = useRouter();
  const toast = useToast();

  // Dynamic Cab Types
  const [cabTypes, setCabTypes] = useState([]);
  const [isAddTypeModalOpen, setIsAddTypeModalOpen] = useState(false);
  const [newTypeName, setNewTypeName] = useState("");
  const [addingType, setAddingType] = useState(false);

  // Form State
  const [name, setName] = useState(initialData?.name || "");
  const [type, setType] = useState(initialData?.type || "Sedan");
  const [seats, setSeats] = useState(initialData?.seats || "4 Passengers");
  const [ratePerKm, setRatePerKm] = useState(initialData?.ratePerKm ?? 12);
  const [driverCharge, setDriverCharge] = useState(initialData?.driverCharge ?? 400);
  const [airportPickupRate, setAirportPickupRate] = useState(initialData?.airportPickupRate ?? 999);
  const [nightHaltCharge, setNightHaltCharge] = useState(initialData?.nightHaltCharge ?? 0);
  const [minimumKmPerDay, setMinimumKmPerDay] = useState(initialData?.minimumKmPerDay ?? 250);
  const [extraKmRate, setExtraKmRate] = useState(initialData?.extraKmRate ?? 0);
  const [luggageCapacity, setLuggageCapacity] = useState(initialData?.luggageCapacity || "2 Large Bags");
  const [tollParkingNote, setTollParkingNote] = useState(
    initialData?.tollParkingNote || "State permits, toll taxes and parking charges are extra on actuals."
  );
  const [features, setFeatures] = useState(
    initialData?.features || ["Chilled AC", "Music System", "Clean Interiors", "Luggage Boot Space"]
  );
  const [image, setImage] = useState(
    initialData?.image || "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=600&q=80"
  );
  const [gallery, setGallery] = useState(initialData?.gallery || []);
  const [isAvailable, setIsAvailable] = useState(initialData?.isAvailable ?? true);
  const [order, setOrder] = useState(initialData?.order ?? 1);

  // UI State
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    async function loadTypes() {
      try {
        const res = await cabTypeService.getAll();
        if (res?.success && Array.isArray(res.data?.types)) {
          setCabTypes(res.data.types);
          if (!initialData?.type && res.data.types.length > 0) {
            setType(res.data.types[0].name);
          }
        }
      } catch {
        // Fallback default types
        setCabTypes([
          { name: "Sedan" },
          { name: "SUV" },
          { name: "Luxury" },
          { name: "Tempo Traveller" },
        ]);
      }
    }
    loadTypes();
  }, [initialData]);

  const handleCreateInlineType = async (e) => {
    e.preventDefault();
    if (!newTypeName.trim()) return;

    try {
      setAddingType(true);
      const res = await cabTypeService.create({ name: newTypeName.trim() });
      if (res.success && res.data?.cabType) {
        toast.success(`Cab type "${res.data.cabType.name}" created`);
        setCabTypes((prev) => [...prev, res.data.cabType]);
        setType(res.data.cabType.name);
        setIsAddTypeModalOpen(false);
        setNewTypeName("");
      } else {
        toast.error(res.message || "Failed to create cab type");
      }
    } catch {
      toast.error("Error creating cab type");
    } finally {
      setAddingType(false);
    }
  };

  const currentFormData = {
    name,
    type,
    seats,
    ratePerKm: Number(ratePerKm) || 12,
    driverCharge: Number(driverCharge) || 400,
    airportPickupRate: Number(airportPickupRate) || 999,
    nightHaltCharge: Number(nightHaltCharge) || 0,
    minimumKmPerDay: Number(minimumKmPerDay) || 250,
    extraKmRate: Number(extraKmRate) || 0,
    luggageCapacity,
    tollParkingNote,
    features,
    image,
    gallery,
    isAvailable,
    isActive: isAvailable,
    order: Number(order) || 1,
  };

  const handleDiscard = () => {
    if (initialData) {
      setName(initialData.name || "");
      setType(initialData.type || "Sedan");
      setSeats(initialData.seats || "4 Passengers");
      setRatePerKm(initialData.ratePerKm ?? 12);
      setDriverCharge(initialData.driverCharge ?? 400);
      setAirportPickupRate(initialData.airportPickupRate ?? 999);
      setNightHaltCharge(initialData.nightHaltCharge ?? 0);
      setMinimumKmPerDay(initialData.minimumKmPerDay ?? 250);
      setExtraKmRate(initialData.extraKmRate ?? 0);
      setLuggageCapacity(initialData.luggageCapacity || "2 Large Bags");
      setTollParkingNote(initialData.tollParkingNote || "State permits, toll taxes and parking charges extra.");
      setFeatures(initialData.features || []);
      setImage(initialData.image || "");
      setGallery(initialData.gallery || []);
      setIsAvailable(initialData.isAvailable ?? true);
      setOrder(initialData.order ?? 1);
    } else {
      setName("");
      setRatePerKm(12);
      setDriverCharge(400);
      setFeatures(["Chilled AC", "Clean Interiors"]);
      setImage("");
      setGallery([]);
    }
    setError("");
    setSuccessMsg("");
    toast.info("Changes reverted to saved version.");
  };

  const handleSave = async (publishStatus) => {
    setError("");
    setSuccessMsg("");

    if (!name.trim()) {
      setError("Please provide a vehicle name.");
      toast.error("Vehicle name is required.");
      return;
    }

    if (!image.trim()) {
      setError("Please provide an image of the vehicle.");
      toast.error("Vehicle photo is required.");
      return;
    }

    const payload = {
      name: name.trim(),
      type: type.trim() || "Sedan",
      seats: seats.trim(),
      ratePerKm: Number(ratePerKm) || 12,
      driverCharge: Number(driverCharge) || 400,
      airportPickupRate: Number(airportPickupRate) || 999,
      nightHaltCharge: Number(nightHaltCharge) || 0,
      minimumKmPerDay: Number(minimumKmPerDay) || 250,
      extraKmRate: Number(extraKmRate) || 0,
      luggageCapacity: luggageCapacity.trim(),
      tollParkingNote: tollParkingNote.trim(),
      features: features.filter(Boolean),
      image: image.trim(),
      gallery: gallery.filter(Boolean).slice(0, 6),
      isAvailable: Boolean(publishStatus),
      isActive: Boolean(publishStatus),
      order: Number(order) || 1,
    };

    setSaving(true);
    try {
      const result = await onSubmit(payload);
      if (result?.success) {
        setSuccessMsg(isEdit ? "Cab details updated!" : "Vehicle published to fleet!");
        toast.success(isEdit ? "Cab details updated!" : "Vehicle published to fleet!");
        setTimeout(() => {
          router.push("/ytc-admin/cabs");
        }, 800);
      } else {
        setError(result?.message || "Failed to save cab details.");
        toast.error(result?.message || "Failed to save cab details.");
      }
    } catch (err) {
      setError(err?.message || "An unexpected error occurred.");
      toast.error(err?.message || "An unexpected error occurred.");
    } finally {
      setSaving(false);
    }
  };

  const previewData = {
    ...currentFormData,
    id: initialData?.id || initialData?._id || "preview-cab",
  };

  const formContent = (
    <div className="space-y-6">
      {/* 1. Vehicle Information */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
          <Car className="w-4 h-4 text-amber-500" />
          <h3 className="font-heading font-black text-sm text-slate-900 tracking-tight">
            1. Cab Vehicle Information
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Vehicle Name / Models *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Sedan (Dzire / Etios / Aura)"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 font-bold focus:outline-none focus:ring-2 focus:ring-amber-400/40"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5 h-5">
              <label className="flex items-center text-xs font-bold text-slate-700 whitespace-nowrap">
                Category / Type *
              </label>
              <button
                type="button"
                onClick={() => setIsAddTypeModalOpen(true)}
                className="text-[10px] text-amber-600 hover:text-amber-700 font-bold flex items-center gap-0.5 cursor-pointer"
              >
                <Plus className="w-3 h-3" />
                <span>Add Type</span>
              </button>
            </div>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-amber-400/40 cursor-pointer"
            >
              {cabTypes.map((t) => (
                <option key={t.name || t} value={t.name || t}>
                  {t.name || t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="flex items-center text-xs font-bold text-slate-700 h-5 mb-1.5 whitespace-nowrap">
              Seating Capacity *
            </label>
            <input
              type="text"
              value={seats}
              onChange={(e) => setSeats(e.target.value)}
              placeholder="e.g. 4 Passengers, 6-7 Passengers"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400/40 font-semibold"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Luggage Capacity
            </label>
            <input
              type="text"
              value={luggageCapacity}
              onChange={(e) => setLuggageCapacity(e.target.value)}
              placeholder="e.g. 2 Large Bags + 2 Handbags"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400/40"
            />
          </div>
        </div>
      </div>

      {/* 2. Rates & Pricing (INR) */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
          <IndianRupee className="w-4 h-4 text-emerald-600" />
          <h3 className="font-heading font-black text-sm text-slate-900 tracking-tight">
            2. Rates &amp; Distance Rules (INR ₹)
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="flex items-center text-xs font-bold text-slate-700 h-5 mb-1.5 whitespace-nowrap">
              Rate per KM (₹) *
            </label>
            <input
              type="number"
              min="0"
              value={ratePerKm}
              onChange={(e) => setRatePerKm(e.target.value)}
              placeholder="12"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 font-bold focus:outline-none focus:ring-2 focus:ring-amber-400/40"
            />
          </div>

          <div>
            <label className="flex items-center text-xs font-bold text-slate-700 h-5 mb-1.5 whitespace-nowrap">
              Driver Allowance (₹)
            </label>
            <input
              type="number"
              min="0"
              value={driverCharge}
              onChange={(e) => setDriverCharge(e.target.value)}
              placeholder="400"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 font-bold focus:outline-none focus:ring-2 focus:ring-amber-400/40"
            />
          </div>

          <div>
            <label className="flex items-center text-xs font-bold text-slate-700 h-5 mb-1.5 whitespace-nowrap">
              Airport Pickup (₹)
            </label>
            <input
              type="number"
              min="0"
              value={airportPickupRate}
              onChange={(e) => setAirportPickupRate(e.target.value)}
              placeholder="999"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 font-bold focus:outline-none focus:ring-2 focus:ring-amber-400/40"
            />
          </div>

          <div>
            <label className="flex items-center text-xs font-bold text-slate-700 h-5 mb-1.5 whitespace-nowrap">
              Night Halt (₹/night)
            </label>
            <input
              type="number"
              min="0"
              value={nightHaltCharge}
              onChange={(e) => setNightHaltCharge(e.target.value)}
              placeholder="300"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 font-bold focus:outline-none focus:ring-2 focus:ring-amber-400/40"
            />
          </div>

          <div>
            <label className="flex items-center text-xs font-bold text-slate-700 h-5 mb-1.5 whitespace-nowrap">
              Min. KM / Day
            </label>
            <input
              type="number"
              min="0"
              value={minimumKmPerDay}
              onChange={(e) => setMinimumKmPerDay(e.target.value)}
              placeholder="250"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 font-bold focus:outline-none focus:ring-2 focus:ring-amber-400/40"
            />
          </div>

          <div>
            <label className="flex items-center text-xs font-bold text-slate-700 h-5 mb-1.5 whitespace-nowrap">
              Extra KM (₹/km)
            </label>
            <input
              type="number"
              min="0"
              value={extraKmRate}
              onChange={(e) => setExtraKmRate(e.target.value)}
              placeholder="14"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 font-bold focus:outline-none focus:ring-2 focus:ring-amber-400/40"
            />
          </div>

          <div className="sm:col-span-3">
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Toll &amp; Parking Customer Note
            </label>
            <input
              type="text"
              value={tollParkingNote}
              onChange={(e) => setTollParkingNote(e.target.value)}
              placeholder="State permits, toll taxes and parking charges are extra on actuals."
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400/40"
            />
          </div>
        </div>
      </div>

      {/* 3. Cover Photo & Gallery */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs space-y-6">
        <ImageUploader
          images={image ? [image] : []}
          onChange={(imgs) => setImage(imgs[0] || "")}
          maxImages={1}
          multiple={false}
          label="3A. Main Vehicle Photo *"
          description="Primary photo displayed on the vehicle card and search lists."
        />

        <div className="pt-4 border-t border-slate-100">
          <ImageUploader
            images={gallery}
            onChange={setGallery}
            maxImages={6}
            multiple={true}
            label="3B. Vehicle Gallery (Up to 6 Photos)"
            description="Interior, boot space, seats, and exterior angle shots."
          />
        </div>
      </div>

      {/* 4. Features & Amenities List */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs">
        <ListEditor
          items={features}
          onChange={setFeatures}
          label="4. Vehicle Amenities & Features"
          placeholder="e.g. Carrier Available, Sanitized, Water Bottles"
        />
      </div>

      {/* 5. Visibility & Availability */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <h3 className="font-heading font-black text-sm text-slate-900 tracking-tight">
            5. Availability &amp; Sorting
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-center">
            <ToggleSwitch
              checked={isAvailable}
              onChange={setIsAvailable}
              label="Fleet Availability"
              description="Visible and bookable on public Cabs page"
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

      {/* Inline Add Cab Type Modal */}
      {isAddTypeModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-sm w-full p-6 space-y-4 animate-in fade-in zoom-in-95 duration-150">
            <h3 className="font-heading font-black text-base text-slate-900">
              Add New Cab Type
            </h3>
            <p className="text-xs text-slate-500">
              Create a new category for vehicle classification.
            </p>
            <form onSubmit={handleCreateInlineType} className="space-y-4">
              <input
                type="text"
                required
                value={newTypeName}
                onChange={(e) => setNewTypeName(e.target.value)}
                placeholder="e.g. Hatchback, Electric Sedan"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold focus:outline-none focus:border-amber-400"
              />
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddTypeModalOpen(false)}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={addingType}
                  className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-xs disabled:opacity-50"
                >
                  {addingType ? "Adding..." : "Add Type"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );

  const previewContent = (
    <PreviewPane title="Cab Card Live Preview">
      <div className="py-2 flex justify-center">
        <div className="w-full max-w-sm">
          <PublicCabCard cab={previewData} isPreview={true} />
        </div>
      </div>
    </PreviewPane>
  );

  return (
    <SplitEditorLayout
      title={isEdit ? `Edit Cab: ${initialData?.name || name}` : "Add Cab to Fleet"}
      subtitle="Configure seating, per-km rates, night halt, gallery, and features. Public cab card renders live on the right."
      backHref="/ytc-admin/cabs"
      backLabel="Back to Cabs Fleet"
      initialData={initialData}
      currentData={currentFormData}
      isEdit={isEdit}
      itemName="Cab Vehicle"
      liveSiteUrl="/cabs"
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
