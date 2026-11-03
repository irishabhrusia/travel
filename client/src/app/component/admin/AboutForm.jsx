"use client";

import React, { useState, useEffect } from "react";
import {
  Sparkles,
  Image as ImageIcon,
  Award,
  ShieldCheck,
  Globe,
  Heart,
  BarChart3,
  BookOpen,
  Trash2,
  Plus,
  Megaphone,
} from "lucide-react";
import {
  SplitEditorLayout,
  LaptopPreview,
  ImageUploader,
  useToast,
} from "../../ytc-admin/components";

const DEFAULT_STATS = [
  { label: "Happy Travelers", value: "25,000+" },
  { label: "Destinations Covered", value: "150+" },
  { label: "Years of Experience", value: "12+" },
  { label: "Customer Rating", value: "4.9 / 5" },
];

const DEFAULT_STORY_IMAGES = [
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80",
];

const DEFAULT_VALUES = [
  {
    icon: "Globe",
    title: "Handcrafted Itineraries",
    desc: "Every journey is customized by our travel specialists to match your budget and preferences.",
  },
  {
    icon: "ShieldCheck",
    title: "100% Safe & Verified",
    desc: "Verified hotels, certified drivers, and round-the-clock ground support wherever you go.",
  },
  {
    icon: "Award",
    title: "Best Price Guarantee",
    desc: "Direct partnerships with airlines and luxury hotels ensure you always get unmatched value.",
  },
  {
    icon: "Heart",
    title: "24/7 Concierge Support",
    desc: "From initial booking to your flight back home, our dedicated support team is just a call away.",
  },
];

export default function AboutForm({ initialData = null, onSubmit }) {
  const toast = useToast();

  const [savedBaseline, setSavedBaseline] = useState(initialData);

  useEffect(() => {
    if (initialData) {
      setSavedBaseline(initialData);
    }
  }, [initialData]);

  // Tab State: "banner" | "stats" | "story" | "values" | "cta"
  const [activeTab, setActiveTab] = useState("banner");

  // 1. Header Banner
  const [headerTagline, setHeaderTagline] = useState(
    initialData?.headerTagline || "WHO WE ARE"
  );
  const [headerTitle, setHeaderTitle] = useState(
    initialData?.headerTitle || "ABOUT YTC TRAVEL"
  );
  const [headerDescription, setHeaderDescription] = useState(
    initialData?.headerDescription ||
      "We are passionate explorers, destination experts, and storytellers dedicated to creating life-enriching travel experiences across India and around the globe."
  );
  const [bannerImage, setBannerImage] = useState(
    initialData?.bannerImage ||
      "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=2400&q=80"
  );

  // 2. Stats Counters (Dynamic array)
  const [stats, setStats] = useState(
    Array.isArray(initialData?.stats) && initialData.stats.length > 0
      ? initialData.stats
      : DEFAULT_STATS
  );

  // 3. Story & Mission
  const [storyBadge, setStoryBadge] = useState(
    initialData?.storyBadge || "OUR MISSION & VISION"
  );
  const [storyHeading, setStoryHeading] = useState(
    initialData?.storyHeading ||
      "MAKING EXTRAORDINARY TRAVEL SIMPLE, RELIABLE & ACCESSIBLE"
  );
  const [storyParagraph1, setStoryParagraph1] = useState(
    initialData?.storyParagraph1 ||
      "Founded with a love for discovery, YTC (YouGo Travel Company) has grown into a full-service travel partner offering domestic & international tours, hotel & flight bookings, and reliable cab services with the promise: We Create Memories & Build Careers."
  );
  const [storyParagraph2, setStoryParagraph2] = useState(
    initialData?.storyParagraph2 ||
      "Whether you're planning a relaxing family vacation in Kerala, a romantic getaway to the Maldives, an adventurous trek in the Himalayas, or a corporate tour in Dubai, we handle every detail with precision and care."
  );
  const [storyImages, setStoryImages] = useState(
    Array.isArray(initialData?.storyImages) && initialData.storyImages.length > 0
      ? initialData.storyImages
      : DEFAULT_STORY_IMAGES
  );

  // 4. Core Values (Dynamic array)
  const [valuesBadge, setValuesBadge] = useState(
    initialData?.valuesBadge || "WHY TRAVEL WITH US"
  );
  const [valuesHeading, setValuesHeading] = useState(
    initialData?.valuesHeading || "COMMITTED TO EXCELLENCE"
  );
  const [valuesDescription, setValuesDescription] = useState(
    initialData?.valuesDescription ||
      "We go the extra mile so you can enjoy worry-free vacations anywhere in the world."
  );
  const [values, setValues] = useState(
    Array.isArray(initialData?.values) && initialData.values.length > 0
      ? initialData.values
      : DEFAULT_VALUES
  );

  // 5. Call to Action Banner
  const [ctaBadge, setCtaBadge] = useState(
    initialData?.ctaBadge || "START YOUR JOURNEY"
  );
  const [ctaTitle, setCtaTitle] = useState(
    initialData?.ctaTitle || "READY TO PLAN YOUR DREAM VACATION?"
  );
  const [ctaDescription, setCtaDescription] = useState(
    initialData?.ctaDescription ||
      "Connect with our destination specialists today and let us craft an unforgettable itinerary tailored to your dreams and budget."
  );
  const [ctaPrimaryText, setCtaPrimaryText] = useState(
    initialData?.ctaPrimaryText || "Plan Your Trip"
  );
  const [ctaPrimaryLink, setCtaPrimaryLink] = useState(
    initialData?.ctaPrimaryLink || "/contact"
  );
  const [ctaWhatsAppText, setCtaWhatsAppText] = useState(
    initialData?.ctaWhatsAppText || "Chat on WhatsApp"
  );

  // Sync state if initialData changes
  useEffect(() => {
    if (!initialData) return;
    if (initialData.headerTagline !== undefined) setHeaderTagline(initialData.headerTagline);
    if (initialData.headerTitle !== undefined) setHeaderTitle(initialData.headerTitle);
    if (initialData.headerDescription !== undefined) setHeaderDescription(initialData.headerDescription);
    if (initialData.bannerImage !== undefined) setBannerImage(initialData.bannerImage);
    if (Array.isArray(initialData.stats) && initialData.stats.length > 0) setStats(initialData.stats);
    if (initialData.storyBadge !== undefined) setStoryBadge(initialData.storyBadge);
    if (initialData.storyHeading !== undefined) setStoryHeading(initialData.storyHeading);
    if (initialData.storyParagraph1 !== undefined) setStoryParagraph1(initialData.storyParagraph1);
    if (initialData.storyParagraph2 !== undefined) setStoryParagraph2(initialData.storyParagraph2);
    if (Array.isArray(initialData.storyImages) && initialData.storyImages.length > 0) setStoryImages(initialData.storyImages);
    if (initialData.valuesBadge !== undefined) setValuesBadge(initialData.valuesBadge);
    if (initialData.valuesHeading !== undefined) setValuesHeading(initialData.valuesHeading);
    if (initialData.valuesDescription !== undefined) setValuesDescription(initialData.valuesDescription);
    if (Array.isArray(initialData.values) && initialData.values.length > 0) setValues(initialData.values);
    if (initialData.ctaBadge !== undefined) setCtaBadge(initialData.ctaBadge);
    if (initialData.ctaTitle !== undefined) setCtaTitle(initialData.ctaTitle);
    if (initialData.ctaDescription !== undefined) setCtaDescription(initialData.ctaDescription);
    if (initialData.ctaPrimaryText !== undefined) setCtaPrimaryText(initialData.ctaPrimaryText);
    if (initialData.ctaPrimaryLink !== undefined) setCtaPrimaryLink(initialData.ctaPrimaryLink);
    if (initialData.ctaWhatsAppText !== undefined) setCtaWhatsAppText(initialData.ctaWhatsAppText);
  }, [initialData]);

  // Form Submission States
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const currentFormData = {
    headerTagline,
    headerTitle,
    headerDescription,
    bannerImage,
    stats,
    storyBadge,
    storyHeading,
    storyParagraph1,
    storyParagraph2,
    storyImages,
    valuesBadge,
    valuesHeading,
    valuesDescription,
    values,
    ctaBadge,
    ctaTitle,
    ctaDescription,
    ctaPrimaryText,
    ctaPrimaryLink,
    ctaWhatsAppText,
  };

  // Stats Handlers
  const handleStatChange = (index, field, val) => {
    setStats((prev) => {
      const copy = [...prev];
      copy[index] = { ...copy[index], [field]: val };
      return copy;
    });
  };

  const handleAddStat = () => {
    setStats((prev) => [...prev, { label: "New Stat", value: "100+" }]);
  };

  const handleDeleteStat = (index) => {
    if (stats.length <= 1) {
      toast.error("At least one stat counter is required.");
      return;
    }
    setStats((prev) => prev.filter((_, i) => i !== index));
  };

  // Story Images Handlers
  const handleStoryImageChange = (index, url) => {
    setStoryImages((prev) => {
      const copy = [...prev];
      copy[index] = url;
      return copy;
    });
  };

  const handleAddStoryImage = () => {
    setStoryImages((prev) => [
      ...prev,
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
    ]);
  };

  const handleDeleteStoryImage = (index) => {
    if (storyImages.length <= 1) {
      toast.error("At least one showcase image is required.");
      return;
    }
    setStoryImages((prev) => prev.filter((_, i) => i !== index));
  };

  // Values Handlers
  const handleValueChange = (index, field, val) => {
    setValues((prev) => {
      const copy = [...prev];
      copy[index] = { ...copy[index], [field]: val };
      return copy;
    });
  };

  const handleAddValue = () => {
    setValues((prev) => [
      ...prev,
      {
        icon: "Globe",
        title: "New Feature",
        desc: "Feature description explaining why travelers choose YTC.",
      },
    ]);
  };

  const handleDeleteValue = (index) => {
    if (values.length <= 1) {
      toast.error("At least one value card is required.");
      return;
    }
    setValues((prev) => prev.filter((_, i) => i !== index));
  };

  // Discard Handlers
  const handleDiscard = () => {
    if (initialData) {
      setHeaderTagline(initialData.headerTagline || "WHO WE ARE");
      setHeaderTitle(initialData.headerTitle || "ABOUT YTC TRAVEL");
      setHeaderDescription(initialData.headerDescription || "");
      setBannerImage(initialData.bannerImage || "");
      if (initialData.stats) setStats(initialData.stats);
      setStoryBadge(initialData.storyBadge || "OUR MISSION & VISION");
      setStoryHeading(initialData.storyHeading || "");
      setStoryParagraph1(initialData.storyParagraph1 || "");
      setStoryParagraph2(initialData.storyParagraph2 || "");
      if (initialData.storyImages) setStoryImages(initialData.storyImages);
      setValuesBadge(initialData.valuesBadge || "WHY TRAVEL WITH US");
      setValuesHeading(initialData.valuesHeading || "");
      setValuesDescription(initialData.valuesDescription || "");
      if (initialData.values) setValues(initialData.values);
      setCtaBadge(initialData.ctaBadge || "START YOUR JOURNEY");
      setCtaTitle(initialData.ctaTitle || "READY TO PLAN YOUR DREAM VACATION?");
      setCtaDescription(initialData.ctaDescription || "");
      setCtaPrimaryText(initialData.ctaPrimaryText || "Plan Your Trip");
      setCtaPrimaryLink(initialData.ctaPrimaryLink || "/contact");
      setCtaWhatsAppText(initialData.ctaWhatsAppText || "Chat on WhatsApp");
    }
    setError("");
    setSuccessMsg("");
    toast.info("Changes reverted to saved version.");
  };

  // Save / Update Handler
  const handleSave = async () => {
    setError("");
    setSuccessMsg("");

    if (!headerTitle.trim()) {
      setError("Header title is required.");
      toast.error("Please enter a header title.");
      return;
    }

    if (!bannerImage.trim()) {
      setError("Banner background image is required.");
      toast.error("Please provide a banner image.");
      return;
    }

    const payload = {
      headerTagline: headerTagline.trim(),
      headerTitle: headerTitle.trim(),
      headerDescription: headerDescription.trim(),
      bannerImage: bannerImage.trim(),
      stats: stats.filter((s) => s.label && s.value),
      storyBadge: storyBadge.trim(),
      storyHeading: storyHeading.trim(),
      storyParagraph1: storyParagraph1.trim(),
      storyParagraph2: storyParagraph2.trim(),
      storyImages: storyImages.filter(Boolean),
      valuesBadge: valuesBadge.trim(),
      valuesHeading: valuesHeading.trim(),
      valuesDescription: valuesDescription.trim(),
      values: values.filter((v) => v.title && v.desc),
      ctaBadge: ctaBadge.trim(),
      ctaTitle: ctaTitle.trim(),
      ctaDescription: ctaDescription.trim(),
      ctaPrimaryText: ctaPrimaryText.trim(),
      ctaPrimaryLink: ctaPrimaryLink.trim(),
      ctaWhatsAppText: ctaWhatsAppText.trim(),
    };

    try {
      setSaving(true);
      const res = await onSubmit(payload);
      if (res?.success) {
        setSavedBaseline(payload);
        setSuccessMsg("About Us page content successfully updated!");
        toast.success("About Us page updated successfully!");
      } else {
        setError(res?.message || "Failed to update About Us content.");
        toast.error(res?.message || "Failed to save changes.");
      }
    } catch (err) {
      setError(err?.message || "Error saving changes.");
      toast.error(err?.message || "Something went wrong.");
    } finally {
      setSaving(false);
    }
  };

  const getIconComponent = (name) => {
    switch (name) {
      case "ShieldCheck":
        return <ShieldCheck className="w-5 h-5 text-amber-500" />;
      case "Award":
        return <Award className="w-5 h-5 text-amber-500" />;
      case "Heart":
        return <Heart className="w-5 h-5 text-amber-500" />;
      case "Globe":
      default:
        return <Globe className="w-5 h-5 text-amber-500" />;
    }
  };

  // 1. LEFT PANE: FORM CONTENT
  const formContent = (
    <div className="space-y-6">
      {/* Navigation Tabs */}
      <div className="flex items-center gap-1.5 p-1.5 bg-slate-100/90 rounded-2xl border border-slate-200/80 overflow-x-auto no-scrollbar">
        {[
          { id: "banner", label: "Hero Banner", icon: ImageIcon },
          { id: "stats", label: `Stats (${stats.length})`, icon: BarChart3 },
          { id: "story", label: "Our Story", icon: BookOpen },
          { id: "values", label: `Values (${values.length})`, icon: Sparkles },
          { id: "cta", label: "Bottom CTA", icon: Megaphone },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                active
                  ? "bg-white text-slate-900 shadow-sm border border-slate-200/60"
                  : "text-slate-600 hover:text-slate-900 hover:bg-white/50"
              }`}
            >
              <Icon className={`w-3.5 h-3.5 shrink-0 ${active ? "text-amber-500" : ""}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: HERO BANNER */}
      {activeTab === "banner" && (
        <div className="space-y-5 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
          <h3 className="font-heading font-black text-sm uppercase tracking-wider text-slate-800 flex items-center gap-2">
            <ImageIcon className="w-4 h-4 text-amber-500" />
            <span>Hero Header Banner</span>
          </h3>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Top Tagline
            </label>
            <input
              type="text"
              value={headerTagline}
              onChange={(e) => setHeaderTagline(e.target.value)}
              placeholder="e.g. WHO WE ARE"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Main Heading *
            </label>
            <input
              type="text"
              value={headerTitle}
              onChange={(e) => setHeaderTitle(e.target.value)}
              placeholder="e.g. ABOUT YTC TRAVEL"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-amber-500 font-bold"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Intro Paragraph / Subtitle
            </label>
            <textarea
              rows={3}
              value={headerDescription}
              onChange={(e) => setHeaderDescription(e.target.value)}
              placeholder="Brief description introducing your travel agency..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Banner Background Image URL *
            </label>
            <input
              type="text"
              value={bannerImage}
              onChange={(e) => setBannerImage(e.target.value)}
              placeholder="https://..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-amber-500 mb-3"
            />
            <ImageUploader
              value={bannerImage ? [bannerImage] : []}
              onChange={(urls) => setBannerImage(urls[0] || "")}
              multiple={false}
              folder="about"
              label="Or upload a high-resolution banner image"
            />
          </div>
        </div>
      )}

      {/* TAB 2: STATS BAR */}
      {activeTab === "stats" && (
        <div className="space-y-5 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            <h3 className="font-heading font-black text-sm uppercase tracking-wider text-slate-800 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-amber-500" />
              <span>Key Achievement Statistics ({stats.length})</span>
            </h3>
            <button
              type="button"
              onClick={handleAddStat}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold transition-all cursor-pointer shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Counter</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3 relative group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase font-black text-amber-600 block">
                    Stat Counter #{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleDeleteStat(idx)}
                    className="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                    title="Delete this stat"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    Display Value (e.g. 25,000+)
                  </label>
                  <input
                    type="text"
                    value={stat.value}
                    onChange={(e) => handleStatChange(idx, "value", e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-xl px-3 py-1.5 text-sm font-black text-slate-900 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    Stat Label (e.g. Happy Travelers)
                  </label>
                  <input
                    type="text"
                    value={stat.label}
                    onChange={(e) => handleStatChange(idx, "label", e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-700 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: OUR STORY & MISSION */}
      {activeTab === "story" && (
        <div className="space-y-5 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
          <h3 className="font-heading font-black text-sm uppercase tracking-wider text-slate-800 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-amber-500" />
            <span>Our Story & Mission Section</span>
          </h3>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Section Badge
            </label>
            <input
              type="text"
              value={storyBadge}
              onChange={(e) => setStoryBadge(e.target.value)}
              placeholder="e.g. OUR MISSION & VISION"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Story Heading *
            </label>
            <input
              type="text"
              value={storyHeading}
              onChange={(e) => setStoryHeading(e.target.value)}
              placeholder="e.g. MAKING EXTRAORDINARY TRAVEL SIMPLE..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-900 font-bold focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              First Paragraph
            </label>
            <textarea
              rows={3}
              value={storyParagraph1}
              onChange={(e) => setStoryParagraph1(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Second Paragraph
            </label>
            <textarea
              rows={3}
              value={storyParagraph2}
              onChange={(e) => setStoryParagraph2(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-xs font-bold text-slate-700">
                Showcase Gallery Images ({storyImages.length})
              </label>
              <button
                type="button"
                onClick={handleAddStoryImage}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 text-amber-700 hover:bg-amber-100 text-xs font-bold transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Image</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
              {storyImages.map((img, i) => (
                <div key={i} className="p-3 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-500">Image #{i + 1}</span>
                    <button
                      type="button"
                      onClick={() => handleDeleteStoryImage(i)}
                      className="text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                      title="Remove image"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={img}
                    onChange={(e) => handleStoryImageChange(i, e.target.value)}
                    placeholder="Image URL..."
                    className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-xs text-slate-800"
                  />
                  {img && (
                    <div className="w-full h-24 rounded-lg overflow-hidden border border-slate-200">
                      <img src={img} alt={`Story ${i + 1}`} className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <ImageUploader
              value={storyImages}
              onChange={(urls) => setStoryImages(urls)}
              multiple={true}
              maxFiles={8}
              folder="about"
              label="Or upload multiple photos to replace gallery"
            />
          </div>
        </div>
      )}

      {/* TAB 4: CORE VALUES */}
      {activeTab === "values" && (
        <div className="space-y-5 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            <h3 className="font-heading font-black text-sm uppercase tracking-wider text-slate-800 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Core Values & Features ({values.length})</span>
            </h3>
            <button
              type="button"
              onClick={handleAddValue}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold transition-all cursor-pointer shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Feature Card</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="flex items-center text-xs font-bold text-slate-700 h-5 mb-1.5 whitespace-nowrap">
                Section Badge
              </label>
              <input
                type="text"
                value={valuesBadge}
                onChange={(e) => setValuesBadge(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="flex items-center text-xs font-bold text-slate-700 h-5 mb-1.5 whitespace-nowrap">
                Section Heading *
              </label>
              <input
                type="text"
                value={valuesHeading}
                onChange={(e) => setValuesHeading(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs sm:text-sm text-slate-900 font-bold focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Section Subtitle
            </label>
            <input
              type="text"
              value={valuesDescription}
              onChange={(e) => setValuesDescription(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-amber-500"
            />
          </div>

          <div className="space-y-3 pt-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {values.map((val, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5 relative group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase text-amber-600">
                      Card #{idx + 1}
                    </span>
                    <div className="flex items-center gap-2">
                      <select
                        value={val.icon}
                        onChange={(e) => handleValueChange(idx, "icon", e.target.value)}
                        className="text-xs bg-white border border-slate-200 rounded-lg px-2 py-1 font-bold text-slate-700 cursor-pointer"
                      >
                        <option value="Globe">🌐 Globe</option>
                        <option value="ShieldCheck">🛡️ ShieldCheck</option>
                        <option value="Award">🏆 Award</option>
                        <option value="Heart">❤️ Heart</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => handleDeleteValue(idx)}
                        className="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                        title="Remove card"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">
                      Title
                    </label>
                    <input
                      type="text"
                      value={val.title}
                      onChange={(e) => handleValueChange(idx, "title", e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-bold text-slate-900 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">
                      Description
                    </label>
                    <textarea
                      rows={2}
                      value={val.desc}
                      onChange={(e) => handleValueChange(idx, "desc", e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3 py-1.5 text-xs text-slate-700 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: BOTTOM CTA BANNER */}
      {activeTab === "cta" && (
        <div className="space-y-5 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
          <h3 className="font-heading font-black text-sm uppercase tracking-wider text-slate-800 flex items-center gap-2">
            <Megaphone className="w-4 h-4 text-amber-500" />
            <span>Bottom Call-to-Action (CTA) Banner</span>
          </h3>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              CTA Top Badge
            </label>
            <input
              type="text"
              value={ctaBadge}
              onChange={(e) => setCtaBadge(e.target.value)}
              placeholder="e.g. START YOUR JOURNEY"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              CTA Main Headline
            </label>
            <input
              type="text"
              value={ctaTitle}
              onChange={(e) => setCtaTitle(e.target.value)}
              placeholder="e.g. READY TO PLAN YOUR DREAM VACATION?"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-900 font-bold focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              CTA Subtitle / Description
            </label>
            <textarea
              rows={3}
              value={ctaDescription}
              onChange={(e) => setCtaDescription(e.target.value)}
              placeholder="Brief encouragement for travelers..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-amber-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="flex items-center text-xs font-bold text-slate-700 h-5 mb-1.5 whitespace-nowrap">
                Primary Button Text
              </label>
              <input
                type="text"
                value={ctaPrimaryText}
                onChange={(e) => setCtaPrimaryText(e.target.value)}
                placeholder="e.g. Plan Your Trip"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-amber-500 font-bold"
              />
            </div>

            <div>
              <label className="flex items-center text-xs font-bold text-slate-700 h-5 mb-1.5 whitespace-nowrap">
                Primary Button Link
              </label>
              <input
                type="text"
                value={ctaPrimaryLink}
                onChange={(e) => setCtaPrimaryLink(e.target.value)}
                placeholder="e.g. /contact or /tours"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              WhatsApp Button Text
            </label>
            <input
              type="text"
              value={ctaWhatsAppText}
              onChange={(e) => setCtaWhatsAppText(e.target.value)}
              placeholder="e.g. Chat on WhatsApp"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-amber-500"
            />
          </div>
        </div>
      )}
    </div>
  );

  // 2. RIGHT PANE: PREVIEW CONTENT
  const previewContent = (
    <LaptopPreview title="Live Preview: About Us Page" url="https://yougotravel.com/about">
      <div className="w-full bg-white overflow-hidden text-slate-900 select-none pointer-events-none scale-90 sm:scale-100 origin-top">
        {/* 1. Header Banner */}
        <div className="relative pt-10 pb-8 bg-[#07192b] text-white overflow-hidden px-4 text-center">
          {bannerImage && (
            <div className="absolute inset-0 z-0 opacity-20">
              <img src={bannerImage} alt="Banner" className="w-full h-full object-cover" />
            </div>
          )}
          <div className="relative z-10 space-y-1.5 max-w-md mx-auto">
            <span className="text-amber-400 font-extrabold text-[10px] tracking-widest uppercase">
              {headerTagline}
            </span>
            <h1 className="font-heading font-black text-xl tracking-tight uppercase">
              {headerTitle}
            </h1>
            <p className="text-white/80 text-[11px] leading-relaxed line-clamp-2">
              {headerDescription}
            </p>
          </div>
        </div>

        {/* 2. Stats Bar */}
        <div className="bg-amber-500 py-3 text-slate-950 px-4">
          <div className={`grid grid-cols-${Math.min(stats.length, 4)} gap-2 text-center`}>
            {stats.slice(0, 4).map((s, i) => (
              <div key={i}>
                <div className="font-heading font-black text-sm">{s.value}</div>
                <div className="text-[8px] font-bold uppercase text-slate-900/80 truncate">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Story Section */}
        <div className="py-6 px-4 bg-[#fbf8f3]">
          <div className="space-y-3 max-w-md mx-auto">
            <span className="text-amber-500 font-extrabold text-[10px] tracking-widest uppercase block">
              {storyBadge}
            </span>
            <h2 className="font-heading font-black text-base text-slate-900 leading-snug">
              {storyHeading}
            </h2>
            <p className="text-slate-600 text-[11px] leading-relaxed line-clamp-2">
              {storyParagraph1}
            </p>
            <div className="grid grid-cols-4 gap-1.5 pt-1">
              {storyImages.slice(0, 4).map((img, i) => (
                <div key={i} className="h-14 rounded-lg overflow-hidden bg-slate-200">
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 4. Core Values */}
        <div className="py-6 px-4 bg-white">
          <div className="text-center space-y-1 mb-4">
            <span className="text-amber-500 font-extrabold text-[9px] tracking-widest uppercase">
              {valuesBadge}
            </span>
            <h3 className="font-heading font-black text-sm text-slate-900">
              {valuesHeading}
            </h3>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {values.slice(0, 4).map((v, i) => (
              <div key={i} className="p-2.5 rounded-xl bg-[#faf7f2] border border-slate-100 space-y-1">
                <div className="w-6 h-6 rounded-md bg-amber-100/70 flex items-center justify-center">
                  {getIconComponent(v.icon)}
                </div>
                <h4 className="font-bold text-[10px] text-slate-900 truncate">{v.title}</h4>
                <p className="text-slate-600 text-[9px] leading-tight line-clamp-2">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 5. Bottom CTA Banner Preview */}
        <div className="py-6 px-4 bg-gradient-to-r from-[#07192b] to-[#0a233b] text-white text-center">
          <span className="text-amber-400 font-bold text-[9px] uppercase tracking-wider block mb-1">
            {ctaBadge}
          </span>
          <h4 className="font-heading font-black text-sm uppercase text-white mb-1">
            {ctaTitle}
          </h4>
          <p className="text-white/70 text-[10px] max-w-xs mx-auto mb-3 line-clamp-2">
            {ctaDescription}
          </p>
          <div className="inline-block px-4 py-1.5 rounded-full btn-gold text-[10px] font-bold">
            {ctaPrimaryText}
          </div>
        </div>
      </div>
    </LaptopPreview>
  );

  return (
    <SplitEditorLayout
      title="About Us Content Editor"
      subtitle="Customize your story, mission, statistics, showcase images, core values, and CTA shown on the public /about page."
      backHref="/ytc-admin"
      backLabel="Back to Dashboard"
      initialData={savedBaseline}
      currentData={currentFormData}
      isEdit={true}
      isSettings={true}
      itemName="About Us Page"
      liveSiteUrl="/about"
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
