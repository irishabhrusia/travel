"use client";

import React, { useState, useEffect } from "react";
import {
  Settings,
  Phone,
  Mail,
  MapPin,
  Megaphone,
  Share2,
  FileText,
  Lock,
  ExternalLink,
  MessageCircle,
  User,
  Eye,
  EyeOff,
  ShieldCheck,
  KeyRound,
} from "lucide-react";
import {
  SplitEditorLayout,
  LaptopPreview,
  ToggleSwitch,
  Skeleton,
  useToast,
} from "../components";
import WhatsAppIcon from "@/app/component/common/WhatsAppIcon";
import { settingService, authService } from "@/lib/adminService";

export default function AdminSettingsPage() {
  const toast = useToast();

  const [loading, setLoading] = useState(true);
  const [initialSettings, setInitialSettings] = useState(null);

  // Form Fields
  const [phone, setPhone] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [mapLink, setMapLink] = useState("");

  const [instagram, setInstagram] = useState("");
  const [facebook, setFacebook] = useState("");
  const [youtube, setYoutube] = useState("");
  const [linkedin, setLinkedin] = useState("");

  const [announcementText, setAnnouncementText] = useState("");
  const [announcementLink, setAnnouncementLink] = useState("");
  const [announcementActive, setAnnouncementActive] = useState(true);

  const [footerTagline, setFooterTagline] = useState("");

  // Saving state
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Populate from service
  const populateFields = (data) => {
    setPhone(data?.phone || "+91 9876543210");
    setWhatsappNumber(data?.whatsappNumber || "+91 9876543210");
    setEmail(data?.email || "contact@yougotravel.com");
    setAddress(data?.address || "123 Travel Lane, Gwalior, MP 474001, India");
    setMapLink(data?.mapLink || "https://maps.google.com/?q=Gwalior+Madhya+Pradesh");

    setInstagram(data?.socialLinks?.instagram || "https://instagram.com/yougotravel");
    setFacebook(data?.socialLinks?.facebook || "https://facebook.com/yougotravel");
    setYoutube(data?.socialLinks?.youtube || "https://youtube.com/@yougotravel");
    setLinkedin(data?.socialLinks?.linkedin || "https://linkedin.com/company/yougotravel");

    setAnnouncementText(
      data?.announcement?.text ||
        "Flat ₹2,000 OFF on all Kashmir & Kerala family tour packages this month! Use code: YTCFAMILY"
    );
    setAnnouncementLink(data?.announcement?.link || "/tours/domestic");
    setAnnouncementActive(data?.announcement?.isActive ?? true);

    setFooterTagline(data?.footerTagline || "We Create Memories & Build Careers");
  };

  // Admin Account & Password States
  const [adminUsername, setAdminUsername] = useState("");
  const [adminName, setAdminName] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrentPass, setShowCurrentPass] = useState(false);
  const [showNewPass, setShowNewPass] = useState(false);
  const [changingAccount, setChangingAccount] = useState(false);
  const [accountError, setAccountError] = useState("");
  const [accountSuccess, setAccountSuccess] = useState("");

  const handleChangeAccountCredentials = async (e) => {
    e.preventDefault();
    setAccountError("");
    setAccountSuccess("");

    if (!currentPassword) {
      setAccountError("Current password is required to authorize changes.");
      return;
    }

    if (!adminUsername.trim()) {
      setAccountError("Username or Email address cannot be empty.");
      return;
    }

    if (newPassword) {
      if (newPassword.length < 8) {
        setAccountError("New password must be at least 8 characters long.");
        return;
      }
      if (newPassword !== confirmPassword) {
        setAccountError("New password and confirm password do not match.");
        return;
      }
    }

    try {
      setChangingAccount(true);
      const res = await settingService.changePassword({
        currentPassword,
        email: adminUsername.trim(),
        name: adminName.trim(),
        newPassword: newPassword || undefined,
      });

      if (res?.success) {
        setAccountSuccess(res.message || "Account credentials updated successfully!");
        toast.success(res.message || "Account credentials updated successfully!");
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
        if (res.data?.admin?.email) {
          setAdminUsername(res.data.admin.email);
        }
        if (res.data?.admin?.name) {
          setAdminName(res.data.admin.name);
        }
      } else {
        setAccountError(res?.message || "Failed to update account.");
        toast.error(res?.message || "Failed to update account.");
      }
    } catch (err) {
      setAccountError(err?.message || "An unexpected error occurred.");
      toast.error(err?.message || "Error updating account.");
    } finally {
      setChangingAccount(false);
    }
  };

  useEffect(() => {
    let mounted = true;
    const fetchData = async () => {
      try {
        setLoading(true);
        const [settingsRes, meRes] = await Promise.all([
          settingService.get().catch(() => null),
          authService.getMe().catch(() => null),
        ]);

        if (mounted) {
          if (settingsRes?.success && settingsRes.data?.settings) {
            setInitialSettings(settingsRes.data.settings);
            populateFields(settingsRes.data.settings);
          }
          if (meRes?.success && meRes.data?.admin) {
            setAdminUsername(meRes.data.admin.email || "");
            setAdminName(meRes.data.admin.name || "");
          }
        }
      } catch (err) {
        if (mounted) toast.error("Failed to load site settings");
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchData();
    return () => {
      mounted = false;
    };
  }, []);

  const currentFormData = {
    phone,
    whatsappNumber,
    email,
    address,
    mapLink,
    socialLinks: {
      instagram,
      facebook,
      youtube,
      linkedin,
    },
    announcement: {
      text: announcementText,
      link: announcementLink,
      isActive: announcementActive,
    },
    footerTagline,
  };

  const handleDiscard = () => {
    if (initialSettings) {
      populateFields(initialSettings);
    }
    setError("");
    setSuccessMsg("");
    toast.info("Settings restored to previous saved version.");
  };

  const handleSave = async () => {
    setError("");
    setSuccessMsg("");

    if (!whatsappNumber.trim()) {
      setError("Official WhatsApp number is required for direct inquiries.");
      toast.error("WhatsApp number is required.");
      return;
    }

    if (!email.trim()) {
      setError("Support email is required.");
      toast.error("Email is required.");
      return;
    }

    try {
      setSaving(true);
      const res = await settingService.update(currentFormData);
      if (res.success) {
        setInitialSettings(JSON.parse(JSON.stringify(currentFormData)));
        setSuccessMsg("Site settings successfully updated!");
        toast.success("Site settings updated!");
      } else {
        setError(res.message || "Failed to update settings.");
        toast.error(res.message || "Failed to save.");
      }
    } catch (err) {
      setError(err.message || "An unexpected error occurred.");
      toast.error(err.message || "Error saving settings.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6 max-w-5xl mx-auto py-10">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-64 w-full rounded-2xl" />
        <Skeleton className="h-96 w-full rounded-2xl" />
      </div>
    );
  }

  const formContent = (
    <div className="space-y-6">
      {/* 1. Announcement Banner */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Megaphone className="w-4 h-4 text-amber-500" />
            <h2 className="font-heading font-black text-sm uppercase tracking-wider text-slate-800">
              Top Announcement Banner
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500">Show on Site:</span>
            <ToggleSwitch
              checked={announcementActive}
              onChange={(val) => setAnnouncementActive(val)}
              ariaLabel="Toggle announcement banner visibility"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
            Announcement Text / Offer
          </label>
          <input
            type="text"
            value={announcementText}
            onChange={(e) => setAnnouncementText(e.target.value)}
            placeholder="Flat ₹2,000 OFF on all family packages..."
            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
            Call to Action Link (Optional)
          </label>
          <input
            type="text"
            value={announcementLink}
            onChange={(e) => setAnnouncementLink(e.target.value)}
            placeholder="/tours/domestic"
            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
          />
        </div>
      </div>

      {/* 2. Official Contact Information */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
        <h2 className="font-heading font-black text-sm uppercase tracking-wider text-slate-800 flex items-center gap-2 pb-3 border-b border-slate-100">
          <Phone className="w-4 h-4 text-amber-500" />
          <span>Official Contacts & Support</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="flex items-center text-xs font-bold text-slate-700 uppercase tracking-wider h-5 mb-1.5 whitespace-nowrap">
              WhatsApp Number *
            </label>
            <input
              type="text"
              value={whatsappNumber}
              onChange={(e) => setWhatsappNumber(e.target.value)}
              placeholder="+91 9876543210"
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="flex items-center text-xs font-bold text-slate-700 uppercase tracking-wider h-5 mb-1.5 whitespace-nowrap">
              Support Phone
            </label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 9876543210"
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
            Support Email *
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="contact@yougotravel.com"
            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
            Registered Office Address
          </label>
          <textarea
            rows={2}
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="123 Travel Lane, Gwalior, Madhya Pradesh..."
            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
            Google Maps Link
          </label>
          <input
            type="text"
            value={mapLink}
            onChange={(e) => setMapLink(e.target.value)}
            placeholder="https://maps.google.com/?q=..."
            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
          />
        </div>
      </div>

      {/* 3. Social Media Links */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
        <h2 className="font-heading font-black text-sm uppercase tracking-wider text-slate-800 flex items-center gap-2 pb-3 border-b border-slate-100">
          <Share2 className="w-4 h-4 text-amber-500" />
          <span>Social Media Profiles</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="flex items-center text-xs font-bold text-slate-700 uppercase tracking-wider h-5 mb-1.5 whitespace-nowrap">
              Instagram Profile URL
            </label>
            <input
              type="text"
              value={instagram}
              onChange={(e) => setInstagram(e.target.value)}
              placeholder="https://instagram.com/yougotravel"
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
            />
          </div>

          <div>
            <label className="flex items-center text-xs font-bold text-slate-700 uppercase tracking-wider h-5 mb-1.5 whitespace-nowrap">
              Facebook Page URL
            </label>
            <input
              type="text"
              value={facebook}
              onChange={(e) => setFacebook(e.target.value)}
              placeholder="https://facebook.com/yougotravel"
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
            />
          </div>

          <div>
            <label className="flex items-center text-xs font-bold text-slate-700 uppercase tracking-wider h-5 mb-1.5 whitespace-nowrap">
              YouTube Channel URL
            </label>
            <input
              type="text"
              value={youtube}
              onChange={(e) => setYoutube(e.target.value)}
              placeholder="https://youtube.com/@yougotravel"
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
            />
          </div>

          <div>
            <label className="flex items-center text-xs font-bold text-slate-700 uppercase tracking-wider h-5 mb-1.5 whitespace-nowrap">
              LinkedIn Company URL
            </label>
            <input
              type="text"
              value={linkedin}
              onChange={(e) => setLinkedin(e.target.value)}
              placeholder="https://linkedin.com/company/yougotravel"
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
            />
          </div>
        </div>
      </div>

      {/* 4. Footer Tagline */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
        <h2 className="font-heading font-black text-sm uppercase tracking-wider text-slate-800 flex items-center gap-2 pb-3 border-b border-slate-100">
          <FileText className="w-4 h-4 text-amber-500" />
          <span>Footer Tagline & Branding</span>
        </h2>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
            Footer Tagline
          </label>
          <input
            type="text"
            value={footerTagline}
            onChange={(e) => setFooterTagline(e.target.value)}
            placeholder="We Create Memories & Build Careers"
            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
          />
        </div>
      </div>

      {/* 5. Admin Account Credentials & Password */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-heading font-black text-sm uppercase tracking-wider text-slate-900 leading-tight">
                Admin Account & Login Credentials
              </h2>
              <p className="text-[11px] text-slate-500 font-medium">
                Update login username, email & password
              </p>
            </div>
          </div>
        </div>

        {accountError && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs font-semibold">
            {accountError}
          </div>
        )}

        {accountSuccess && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-semibold">
            {accountSuccess}
          </div>
        )}

        <form onSubmit={handleChangeAccountCredentials} className="space-y-4">
          {/* Username / Email & Name */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-start">
            <div className="space-y-1.5">
              <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 uppercase tracking-wider h-5 whitespace-nowrap">
                <User className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span>Username / Email *</span>
              </label>
              <input
                type="text"
                required
                value={adminUsername}
                onChange={(e) => setAdminUsername(e.target.value)}
                placeholder="e.g. admin or admin@yougotravel.com"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
              />
              <p className="text-[10px] text-slate-400 leading-tight h-4">
                Username or email used to sign in.
              </p>
            </div>

            <div className="space-y-1.5">
              <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 uppercase tracking-wider h-5 whitespace-nowrap">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span>Display Name</span>
              </label>
              <input
                type="text"
                value={adminName}
                onChange={(e) => setAdminName(e.target.value)}
                placeholder="e.g. Admin"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
              />
              <p className="text-[10px] text-slate-400 leading-tight h-4">
                Name shown in topbar &amp; profile.
              </p>
            </div>
          </div>

          {/* Current Password Verification */}
          <div className="pt-2 border-t border-slate-100 space-y-1.5">
            <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 uppercase tracking-wider h-5">
              <KeyRound className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span>Current Password * (Required to save changes)</span>
            </label>
            <div className="relative">
              <input
                type={showCurrentPass ? "text" : "password"}
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Enter current password to authorize changes"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 pr-10"
              />
              <button
                type="button"
                onClick={() => setShowCurrentPass(!showCurrentPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                {showCurrentPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <p className="text-[10px] text-slate-400 leading-tight">
              Required for security verification before updating username or password.
            </p>
          </div>

          {/* New Password & Confirm Password (Optional) */}
          <div className="pt-2 border-t border-slate-100 space-y-2">
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span>Change Password (Optional)</span>
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-start">
              <div className="space-y-1.5">
                <label className="flex items-center text-[11px] font-bold uppercase tracking-wider text-slate-600 h-5 whitespace-nowrap">
                  <span>New Password (min 8 chars)</span>
                </label>
                <div className="relative">
                  <input
                    type={showNewPass ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Leave blank to keep current password"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPass(!showNewPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showNewPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="flex items-center text-[11px] font-bold uppercase tracking-wider text-slate-600 h-5 whitespace-nowrap">
                  <span>Confirm New Password</span>
                </label>
                <input
                  type={showNewPass ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter new password"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                />
              </div>
            </div>
          </div>

          <div className="pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="text-[11px] text-slate-500">
              💡 You can update username, password, or both at the same time.
            </span>
            <button
              type="submit"
              disabled={changingAccount}
              className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all disabled:opacity-50 cursor-pointer shadow-sm hover:shadow"
            >
              {changingAccount ? "Updating Account..." : "Save Account Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  const previewContent = (
    <LaptopPreview
      title="Global Site Elements Desktop Preview"
      url="https://yougotravel.com"
    >
      <div className="w-full bg-[#081420] text-white flex flex-col min-h-[900px] relative select-none">
        {/* Real Top Header with Live Announcement Bar */}
        <header className="sticky top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md shadow-md border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-6 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img src="/logo-dark.png" alt="YTC" className="h-10 w-auto object-contain" />
            </div>
            <nav className="flex items-center gap-6 text-sm font-semibold text-slate-800">
              <span className="text-amber-600 font-bold">Home</span>
              <span className="hover:text-amber-600">Destinations</span>
              <span className="hover:text-amber-600">Tours</span>
              <span className="hover:text-amber-600">Hotels &amp; Flights</span>
              <span className="hover:text-amber-600">Cabs</span>
              <span className="hover:text-amber-600">About Us</span>
              <span className="hover:text-amber-600">Contact</span>
            </nav>
            <div className="btn-gold px-5 py-2 rounded-full text-xs font-bold shadow-xs">
              Plan Your Trip
            </div>
          </div>

          {/* Live Announcement Bar */}
          {announcementActive && (
            <div className="bg-gradient-to-r from-amber-500 via-amber-600 to-amber-500 text-slate-950 text-xs font-bold py-2.5 px-4 shadow-sm flex items-center justify-center gap-2">
              <span className="p-1 bg-black/10 rounded-full shrink-0">
                <Megaphone className="w-3.5 h-3.5 text-slate-950 animate-bounce" />
              </span>
              <span>{announcementText || "Special seasonal holiday deals are now live!"}</span>
              {announcementLink && (
                <span className="underline ml-1 font-extrabold">Explore Offer &rarr;</span>
              )}
            </div>
          )}
        </header>

        {/* Hero / Page Preview Content */}
        <div className="relative py-28 px-8 flex-1 flex flex-col justify-center items-center text-center bg-gradient-to-b from-slate-900 via-slate-800 to-[#081420] overflow-hidden">
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:16px_16px]" />
          <span className="font-script text-3xl text-amber-300 mb-2 drop-shadow">We Create Memories &amp; Build Careers</span>
          <h1 className="font-heading font-black text-4xl sm:text-5xl text-white uppercase tracking-tight max-w-2xl leading-tight drop-shadow-md">
            YTC - YOUGO TRAVEL COMPANY
          </h1>
          <p className="text-slate-300 text-base max-w-xl mt-4 leading-relaxed font-normal">
            {footerTagline ? footerTagline.replace(/#/g, "") : "We Create Memories & Build Careers"}
          </p>
          <div className="mt-8 flex items-center gap-6 text-xs text-amber-400 font-bold bg-white/5 border border-white/10 px-6 py-2.5 rounded-full backdrop-blur-sm">
            <span>24/7 Helpline: {phone || "+91 9876543210"}</span>
            <span>•</span>
            <span>Email: {email || "contact@yougotravel.com"}</span>
          </div>
        </div>

        {/* Live Floating WhatsApp Button */}
        <div className="fixed bottom-6 right-8 z-50 flex items-center gap-2.5 select-none pointer-events-none">
          <div className="px-3.5 py-1.5 rounded-xl bg-slate-900/95 text-white text-xs font-semibold shadow-xl border border-white/10">
            Chat with us ({whatsappNumber || "+91 9876543210"})
          </div>
          <div className="w-12 h-12 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-2xl">
            <WhatsAppIcon className="w-6 h-6 fill-current" />
          </div>
        </div>

        {/* Live Footer */}
        <footer className="bg-[#050e18] border-t border-white/10 py-12 px-8">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 text-left">
            <div className="space-y-3">
              <img src="/logo-white.png" alt="YTC" className="h-10 w-auto" />
              <p className="text-slate-400 text-xs leading-relaxed">
                <strong className="text-white">YTC (YouGo Travel Company)</strong> — {footerTagline ? footerTagline.replace(/#/g, "") : "We Create Memories & Build Careers"}
              </p>
            </div>
            <div>
              <h4 className="text-amber-400 font-bold text-xs uppercase tracking-wider mb-2">Direct Contact</h4>
              <p className="text-slate-300 text-xs">{phone || "+91 9876543210"}</p>
              <p className="text-slate-300 text-xs mt-1">{email || "contact@yougotravel.com"}</p>
            </div>
            <div>
              <h4 className="text-amber-400 font-bold text-xs uppercase tracking-wider mb-2">Head Office</h4>
              <p className="text-slate-300 text-xs">{address || "Gwalior, Madhya Pradesh, India"}</p>
            </div>
            <div>
              <h4 className="text-amber-400 font-bold text-xs uppercase tracking-wider mb-2">Official Channels</h4>
              <div className="flex items-center gap-3 text-xs text-slate-300">
                {facebook && <span className="hover:text-amber-400">Facebook</span>}
                {instagram && <span className="hover:text-amber-400">Instagram</span>}
                {youtube && <span className="hover:text-amber-400">YouTube</span>}
                {linkedin && <span className="hover:text-amber-400">LinkedIn</span>}
              </div>
            </div>
          </div>
          <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-500">
            <span>© 2026 YTC - YouGo Travel Company. All rights reserved.</span>
            <span>Live Settings Synchronized</span>
          </div>
        </footer>
      </div>
    </LaptopPreview>
  );

  return (
    <SplitEditorLayout
      title="Global Site Settings"
      subtitle="Manage WhatsApp support numbers, emergency phones, top announcement banner, and social channels."
      backHref="/ytc-admin"
      backLabel="Back to Dashboard"
      initialData={initialSettings}
      currentData={currentFormData}
      isEdit={true}
      isSettings={true}
      itemName="Site Settings"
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
