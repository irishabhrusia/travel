"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  Menu,
  LogOut,
  Phone,
  Clock,
  User,
  ShieldCheck,
  ChevronDown,
} from "lucide-react";
import { pushNotificationService } from "@/lib/adminService";
import { useToast } from "./Toast";

export default function Topbar({
  onOpenSidebar,
  unreadCount = 0,
  latestInquiries = [],
  admin = null,
  onLogout,
}) {
  const pathname = usePathname();
  const toast = useToast();
  const [bellOpen, setBellOpen] = useState(false);
  const bellRef = useRef(null);

  // Chrome Push Notification State
  const [notifPerm, setNotifPerm] = useState("default");
  const [enablingNotif, setEnablingNotif] = useState(false);
  const [testingNotif, setTestingNotif] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && "Notification" in window) {
      setNotifPerm(Notification.permission);
    }
  }, [bellOpen]);

  const handleEnablePush = async () => {
    try {
      setEnablingNotif(true);
      await pushNotificationService.registerAndSubscribe();
      setNotifPerm("granted");
      toast.success("Chrome desktop alerts enabled successfully!");
    } catch (err) {
      if (typeof window !== "undefined" && "Notification" in window) {
        setNotifPerm(Notification.permission);
      }
      toast.error(err?.message || "Failed to enable notifications");
    } finally {
      setEnablingNotif(false);
    }
  };

  const handleSendTestPush = async () => {
    try {
      setTestingNotif(true);
      // Play local sound chime immediately
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(587.33, ctx.currentTime);
        osc.frequency.setValueAtTime(880, ctx.currentTime + 0.12);
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.5);
      } catch (_) {}

      // Trigger test push from backend
      await pushNotificationService.sendTestAlert();
      toast.success("Test notification sent! Check your Chrome / Desktop.");
    } catch (err) {
      toast.error(err?.message || "Failed to trigger test notification");
    } finally {
      setTestingNotif(false);
    }
  };

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e) {
      if (bellRef.current && !bellRef.current.contains(e.target)) {
        setBellOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Compute Page Title from Pathname
  const getPageTitle = () => {
    if (pathname === "/ytc-admin" || pathname === "/admin") return "Dashboard Overview";
    if (pathname?.includes("/inquiries")) return "Inquiries & Leads";
    if (pathname?.includes("/tours")) return "Tours & Packages";
    if (pathname?.includes("/destinations")) return "Destinations Catalog";
    if (pathname?.includes("/video-reviews")) return "Video Reviews";
    if (pathname?.includes("/cabs")) return "Cabs Fleet";
    if (pathname?.includes("/hero")) return "Hero Section Manager";
    if (pathname?.includes("/hotels-flights")) return "Hotels & Flights Deals";
    if (pathname?.includes("/newsletter")) return "Newsletter Subscribers";
    if (pathname?.includes("/users")) return "Admin Users & Roles";
    if (pathname?.includes("/settings")) return "Site Settings & Contact";
    return "YTC Admin Hub";
  };

  return (
    <header className="h-20 bg-white/95 backdrop-blur-md border-b border-slate-200/90 px-4 sm:px-8 flex items-center justify-between sticky top-0 z-30 shadow-2xs">
      {/* Left: Mobile Menu Trigger / Desktop Collapse Toggle & Page Title */}
      <div className="flex items-center gap-3">
        {/* Mobile menu trigger */}
        <button
          onClick={onOpenSidebar}
          className="md:hidden p-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
          aria-label="Open navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>


        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-amber-600 block">
            YouGo Travel Company
          </span>
          <h2 className="text-base sm:text-lg font-heading font-black text-slate-900 tracking-tight">
            {getPageTitle()}
          </h2>
        </div>
      </div>

      {/* Right: Notification Bell & Admin Actions */}
      <div className="flex items-center gap-3">
        {/* Notification Bell Dropdown */}
        <div className="relative" ref={bellRef}>
          <button
            onClick={() => setBellOpen(!bellOpen)}
            className="relative p-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200/80 text-slate-700 border border-slate-200 transition-colors cursor-pointer"
            aria-label="View notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-amber-500 text-slate-950 font-black text-[10px] flex items-center justify-center shadow-xs animate-pulse">
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            )}
          </button>

          {/* Notification Popover Dropdown */}
          {bellOpen && (
            <div className="absolute right-0 mt-3 w-80 sm:w-96 bg-white border border-slate-200 rounded-3xl shadow-2xl p-4 z-50 animate-in fade-in zoom-in-95 duration-150">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <span className="font-heading font-black text-sm text-slate-900">
                    New Inquiries
                  </span>
                  {unreadCount > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-bold text-[10px]">
                      {unreadCount} unread
                    </span>
                  )}
                </div>
                <Link
                  href="/ytc-admin/inquiries"
                  onClick={() => setBellOpen(false)}
                  className="text-xs text-amber-600 hover:underline font-bold"
                >
                  View all
                </Link>
              </div>

              <div className="py-2 divide-y divide-slate-100 max-h-80 overflow-y-auto">
                {latestInquiries.length === 0 ? (
                  <div className="py-8 text-center text-slate-400 text-xs">
                    No new inquiries yet.
                  </div>
                ) : (
                  latestInquiries.map((inq) => (
                    <Link
                      key={inq._id || inq.id}
                      href={`/ytc-admin/inquiries?id=${inq._id || inq.id}`}
                      onClick={() => setBellOpen(false)}
                      className="block py-3 px-2 rounded-xl hover:bg-slate-50 transition-colors group"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-800 group-hover:text-amber-600 transition-colors">
                          {inq.name}
                        </span>
                        <span className="text-[10px] text-slate-400">
                          {new Date(inq.createdAt).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-600 truncate mt-0.5">
                        {inq.destination || inq.packageTitle || "Custom travel plan"}
                      </p>
                      <div className="flex items-center gap-2 mt-1.5 text-[10px] text-slate-500">
                        <span className="inline-flex items-center gap-1 font-medium">
                          <Phone className="w-3 h-3 text-slate-400" />
                          {inq.phone}
                        </span>
                        <span>•</span>
                        <span className="capitalize text-amber-700 font-semibold">
                          {inq.source?.replace("-", " ")}
                        </span>
                      </div>
                    </Link>
                  ))
                )}
              </div>

              {/* Chrome Notifications Quick Control Bar */}
              <div className="pt-2.5 mt-1 border-t border-slate-100">
                {notifPerm === "granted" ? (
                  <div className="flex items-center justify-between bg-emerald-50/80 border border-emerald-200/80 rounded-2xl px-3 py-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-800">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      Chrome Alerts Active
                    </span>
                    <button
                      onClick={handleSendTestPush}
                      disabled={testingNotif}
                      className="text-[10px] text-amber-600 hover:text-amber-700 font-black hover:underline cursor-pointer disabled:opacity-50"
                    >
                      {testingNotif ? "Sending..." : "Send Test Alert"}
                    </button>
                  </div>
                ) : notifPerm === "denied" ? (
                  <div className="bg-rose-50 border border-rose-200/80 rounded-2xl px-3 py-2 text-[10px] text-rose-700 font-semibold leading-relaxed">
                    ⚠️ Notifications blocked in Chrome. Click the tune/lock icon 🔒 in the URL bar to allow.
                  </div>
                ) : (
                  <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200/90 rounded-2xl p-2.5 flex items-center justify-between gap-2 shadow-2xs">
                    <div className="flex items-center gap-2">
                      <Bell className="w-4 h-4 text-amber-600 shrink-0" />
                      <div className="text-left">
                        <span className="text-[11px] font-black text-slate-800 block">
                          Enable Chrome Alerts
                        </span>
                        <span className="text-[9px] text-slate-500 block leading-tight">
                          Get sound & desktop popups for new leads
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={handleEnablePush}
                      disabled={enablingNotif}
                      className="btn-gold px-3 py-1.5 rounded-xl text-[10px] font-black shrink-0 cursor-pointer shadow-xs disabled:opacity-50"
                    >
                      {enablingNotif ? "Enabling..." : "Enable"}
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* User / Sign Out */}
        <button
          onClick={onLogout}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-slate-100 hover:bg-rose-50 hover:text-rose-600 text-slate-700 border border-slate-200 text-xs font-bold transition-colors cursor-pointer"
          title="Sign out of admin"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Sign Out</span>
        </button>
      </div>
    </header>
  );
}

