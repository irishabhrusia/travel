"use client";

import React, { useState, useEffect } from "react";
import { Sparkles, Image as ImageIcon, Link as LinkIcon, Type } from "lucide-react";
import {
  SplitEditorLayout,
  LaptopPreview,
  ImageUploader,
  useToast,
} from "../../ytc-admin/components";
import Hero from "../homesection/Hero";
import Header from "../common/Header";

function normalizeHeroData(data) {
  return {
    heading: data?.heading || "EXPLORE THE WORLD, YOUR WAY",
    subheading:
      data?.subheading ||
      "Custom domestic & international tours, verified hotels, luxury cabs, and 24/7 dedicated travel support crafted for unforgettable memories.",
    backgroundImage: data?.backgroundImage || "/hero-beach.jpg?v=3",
    ctaPrimaryText: data?.ctaPrimaryText || "Plan Your Trip",
    ctaPrimaryLink: data?.ctaPrimaryLink || "#destinations",
    ctaSecondaryText: data?.ctaSecondaryText || "Chat on WhatsApp",
    ctaSecondaryLink: data?.ctaSecondaryLink || "whatsapp",
    videoButtonText: data?.videoButtonText || "Watch Video",
    videoUrl: data?.videoUrl || "https://www.youtube.com/watch?v=ScMzIvxBSi4",
    isActive: data?.isActive ?? true,
  };
}

export default function HeroForm({
  initialData = null,
  onSubmit,
}) {
  const toast = useToast();

  const [savedBaseline, setSavedBaseline] = useState(() => normalizeHeroData(initialData));

  useEffect(() => {
    if (initialData) {
      setSavedBaseline(normalizeHeroData(initialData));
    }
  }, [initialData]);

  const [heading, setHeading] = useState(
    initialData?.heading || "EXPLORE THE WORLD, YOUR WAY"
  );
  const [subheading, setSubheading] = useState(
    initialData?.subheading ||
      "Custom domestic & international tours, verified hotels, luxury cabs, and 24/7 dedicated travel support crafted for unforgettable memories."
  );
  const [backgroundImage, setBackgroundImage] = useState(
    initialData?.backgroundImage || "/hero-beach.jpg?v=3"
  );
  const [ctaPrimaryText, setCtaPrimaryText] = useState(
    initialData?.ctaPrimaryText || "Plan Your Trip"
  );
  const [ctaPrimaryLink, setCtaPrimaryLink] = useState(
    initialData?.ctaPrimaryLink || "#destinations"
  );
  const [ctaSecondaryText, setCtaSecondaryText] = useState(
    initialData?.ctaSecondaryText || "Chat on WhatsApp"
  );
  const [ctaSecondaryLink, setCtaSecondaryLink] = useState(
    initialData?.ctaSecondaryLink || "whatsapp"
  );
  const [videoButtonText, setVideoButtonText] = useState(
    initialData?.videoButtonText || "Watch Video"
  );
  const [videoUrl, setVideoUrl] = useState(
    initialData?.videoUrl || "https://www.youtube.com/watch?v=ScMzIvxBSi4"
  );
  const [isActive, setIsActive] = useState(initialData?.isActive ?? true);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const currentFormData = {
    heading,
    subheading,
    backgroundImage,
    ctaPrimaryText,
    ctaPrimaryLink,
    ctaSecondaryText,
    ctaSecondaryLink,
    videoButtonText,
    videoUrl,
    isActive,
  };

  const handleDiscard = () => {
    const base = savedBaseline;
    if (base) {
      setHeading(base.heading || "");
      setSubheading(base.subheading || "");
      setBackgroundImage(base.backgroundImage || "/hero-beach.jpg?v=3");
      setCtaPrimaryText(base.ctaPrimaryText || "Plan Your Trip");
      setCtaPrimaryLink(base.ctaPrimaryLink || "#destinations");
      setCtaSecondaryText(base.ctaSecondaryText || "Chat on WhatsApp");
      setCtaSecondaryLink(base.ctaSecondaryLink || "whatsapp");
      setVideoButtonText(base.videoButtonText || "Watch Video");
      setVideoUrl(base.videoUrl || "https://www.youtube.com/watch?v=ScMzIvxBSi4");
      setIsActive(base.isActive ?? true);
    }
    setError("");
    setSuccessMsg("");
    toast.info("Changes reverted to saved version.");
  };

  const handleSave = async (publishStatus) => {
    setError("");
    setSuccessMsg("");

    if (!heading.trim()) {
      setError("Hero heading is required.");
      toast.error("Please enter a headline.");
      return;
    }

    if (!backgroundImage.trim()) {
      setError("Background image is required.");
      toast.error("Please provide a hero background.");
      return;
    }

    const payload = {
      ...currentFormData,
      isActive: Boolean(publishStatus),
    };

    try {
      setSaving(true);
      const res = await onSubmit(payload);
      if (res?.success) {
        setIsActive(Boolean(publishStatus));
        setSavedBaseline(normalizeHeroData({ ...payload, isActive: Boolean(publishStatus) }));
        const statusText = publishStatus ? "published live" : "saved as draft";
        setSuccessMsg(`Hero section ${statusText} successfully!`);
        toast.success(`Hero section ${statusText}`);
      } else {
        setError(res?.message || "Failed to save hero section.");
        toast.error(res?.message || "Failed to save.");
      }
    } catch (err) {
      setError(err?.message || "An unexpected error occurred while saving.");
      toast.error(err?.message || "Error saving hero section.");
    } finally {
      setSaving(false);
    }
  };

  const formContent = (
    <div className="space-y-6">
      {/* Main Headline */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
        <h2 className="font-heading font-black text-sm uppercase tracking-wider text-slate-800 flex items-center gap-2">
          <Type className="w-4 h-4 text-amber-500" />
          <span>Headlines & Copy</span>
        </h2>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
            Main Headline *
          </label>
          <textarea
            rows={2}
            value={heading}
            onChange={(e) => setHeading(e.target.value)}
            placeholder="DISCOVER NEW PLACES..."
            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
          />
          <p className="text-[11px] text-slate-400 mt-1">
            Keep it concise and impactful. Usually 4 to 8 words.
          </p>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
            Subheading / Tagline Description
          </label>
          <textarea
            rows={3}
            value={subheading}
            onChange={(e) => setSubheading(e.target.value)}
            placeholder="Your dream vacation is just a click away..."
            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 leading-relaxed"
          />
        </div>
      </div>

      {/* Background Imagery */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
        <h2 className="font-heading font-black text-sm uppercase tracking-wider text-slate-800 flex items-center gap-2">
          <ImageIcon className="w-4 h-4 text-amber-500" />
          <span>Hero Background Media</span>
        </h2>

        <ImageUploader
          value={backgroundImage}
          onChange={(url) => setBackgroundImage(url)}
          label="Hero Background Image *"
          hint="High-resolution landscape image (1920x1080 or 4K recommended). Tropical beach, mountain or exotic destination."
        />
      </div>

      {/* Call to Action Buttons */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-5">
        <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
          <LinkIcon className="w-4 h-4 text-amber-500" />
          <h2 className="font-heading font-black text-sm uppercase tracking-wider text-slate-800">
            Call to Action & Media Buttons
          </h2>
        </div>

        {/* 1. Primary CTA Button */}
        <div className="p-4 bg-slate-50/70 rounded-xl border border-slate-200/60 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-md border border-amber-200/60 inline-block">
              Primary Button (Gold CTA)
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-start">
            <div>
              <label className="flex items-center text-xs font-bold text-slate-700 uppercase tracking-wider h-5 mb-1.5 whitespace-nowrap">
                Button Text
              </label>
              <input
                type="text"
                value={ctaPrimaryText}
                onChange={(e) => setCtaPrimaryText(e.target.value)}
                placeholder="Plan Your Trip"
                className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
              />
              <span className="text-[11px] text-slate-400 mt-1 block h-4">
                Main button headline
              </span>
            </div>
            <div>
              <label className="flex items-center text-xs font-bold text-slate-700 uppercase tracking-wider h-5 mb-1.5 whitespace-nowrap">
                Target Link
              </label>
              <input
                type="text"
                value={ctaPrimaryLink}
                onChange={(e) => setCtaPrimaryLink(e.target.value)}
                placeholder="#destinations"
                className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
              />
              <span className="text-[11px] text-slate-400 mt-1 block h-4 truncate">
                Anchor (e.g. #destinations) or path (/tours)
              </span>
            </div>
          </div>
        </div>

        {/* 2. Secondary CTA Button */}
        <div className="p-4 bg-slate-50/70 rounded-xl border border-slate-200/60 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200/60 inline-block">
              Secondary Button (WhatsApp / Direct Action)
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-start">
            <div>
              <label className="flex items-center text-xs font-bold text-slate-700 uppercase tracking-wider h-5 mb-1.5 whitespace-nowrap">
                Button Text
              </label>
              <input
                type="text"
                value={ctaSecondaryText}
                onChange={(e) => setCtaSecondaryText(e.target.value)}
                placeholder="Chat on WhatsApp"
                className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
              />
              <span className="text-[11px] text-slate-400 mt-1 block h-4">
                Secondary action text
              </span>
            </div>
            <div>
              <label className="flex items-center text-xs font-bold text-slate-700 uppercase tracking-wider h-5 mb-1.5 whitespace-nowrap">
                Target Link
              </label>
              <input
                type="text"
                value={ctaSecondaryLink}
                onChange={(e) => setCtaSecondaryLink(e.target.value)}
                placeholder="whatsapp"
                className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
              />
              <span className="text-[11px] text-slate-400 mt-1 block h-4 truncate">
                Type <strong className="text-slate-600 font-mono">whatsapp</strong> or any link (/contact)
              </span>
            </div>
          </div>
        </div>

        {/* 3. Watch Video CTA */}
        <div className="p-4 bg-slate-50/70 rounded-xl border border-slate-200/60 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2.5 py-0.5 rounded-md border border-sky-200/60 inline-block">
              Watch Video Modal Button
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-start">
            <div>
              <label className="flex items-center text-xs font-bold text-slate-700 uppercase tracking-wider h-5 mb-1.5 whitespace-nowrap">
                Button Text
              </label>
              <input
                type="text"
                value={videoButtonText}
                onChange={(e) => setVideoButtonText(e.target.value)}
                placeholder="Watch Video"
                className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
              />
              <span className="text-[11px] text-slate-400 mt-1 block h-4">
                Video modal trigger label
              </span>
            </div>
            <div>
              <label className="flex items-center text-xs font-bold text-slate-700 uppercase tracking-wider h-5 mb-1.5 whitespace-nowrap">
                Video URL
              </label>
              <input
                type="text"
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=..."
                className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
              />
              <span className="text-[11px] text-slate-400 mt-1 block h-4 truncate">
                Supports YouTube, Shorts, Instagram & MP4
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const previewContent = (
    <LaptopPreview
      title="Live Hero Section Preview"
      url="https://yougotravel.com/#hero"
    >
      <div className="w-full relative">
        <div className="pointer-events-none">
          <Header />
        </div>
        <Hero
          heading={heading}
          subheading={subheading}
          backgroundImage={backgroundImage}
          ctaPrimaryText={ctaPrimaryText}
          ctaPrimaryLink={ctaPrimaryLink}
          ctaSecondaryText={ctaSecondaryText}
          ctaSecondaryLink={ctaSecondaryLink}
          videoButtonText={videoButtonText}
          videoUrl={videoUrl}
          isPreview={true}
        />
      </div>
    </LaptopPreview>
  );

  return (
    <SplitEditorLayout
      title="Hero Section Manager"
      subtitle="Customize the first impression of your website: main headline, background imagery, and CTA buttons."
      backHref="/ytc-admin"
      backLabel="Back to Dashboard"
      initialData={savedBaseline}
      currentData={currentFormData}
      isEdit={true}
      itemName="Hero Section"
      liveSiteUrl="/"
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
