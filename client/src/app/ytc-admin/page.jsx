"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Inbox,
  CalendarCheck,
  CheckCircle,
  Compass,
  Video,
  Mail,
  ArrowUpRight,
  TrendingUp,
  Clock,
  Phone,
  Eye,
  Loader2,
  Download,
  RefreshCw,
  BarChart3,
  Users,
  Car,
  Building,
  Plane,
  Plus,
  MapPin,
} from "lucide-react";
import { dashboardService, inquiryService } from "@/lib/adminService";
import { PageHeader, StatusBadge, SkeletonCards, useToast } from "./components";

export default function AdminDashboardPage() {
  const toast = useToast();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [exporting, setExporting] = useState(false);

  const handleExportCSV = async () => {
    try {
      setExporting(true);
      await inquiryService.exportCSV();
      toast.success("Inquiries exported successfully as CSV");
    } catch (err) {
      toast.error(err?.message || "Failed to export CSV");
    } finally {
      setExporting(false);
    }
  };

  const loadDashboard = async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);

    try {
      const res = await dashboardService.getOverviewMetrics();
      if (res?.success && res?.data) {
        setData(res.data);
      }
    } catch (err) {
      console.error("Dashboard metrics error:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const stats = data?.stats || {
    newInquiries: 0,
    weekInquiries: 0,
    bookedTrips: 0,
    activeTours: 0,
    activeVideoReviews: 0,
    newsletterSubscribers: 0,
  };

  const chartData = data?.chartData || [];
  const maxInquiryCount = Math.max(...chartData.map((d) => d.count), 0);
  const maxChartCount = Math.max(maxInquiryCount, 5);
  const recentInquiries = data?.recentInquiries || [];

  return (
    <div className="space-y-8">
      {/* Top Banner & Quick Actions */}
      <PageHeader
        title="Dashboard Overview"
        subtitle="Welcome back! Here is what's happening across your travel website inquiries and content today."
        actions={
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => loadDashboard(true)}
              disabled={refreshing}
              className="p-2.5 rounded-2xl bg-white border border-slate-200/90 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors cursor-pointer shadow-xs"
              title="Refresh leads and metrics"
            >
              <RefreshCw className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`} />
            </button>

            <button
              type="button"
              onClick={handleExportCSV}
              disabled={exporting}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200/90 text-xs font-bold transition-colors cursor-pointer shadow-xs disabled:opacity-50"
              title="Download inquiries CSV"
            >
              <Download className={`w-4 h-4 text-amber-500 ${exporting ? "animate-bounce" : ""}`} />
              <span>{exporting ? "Exporting..." : "Export CSV"}</span>
            </button>

            <Link
              href="/ytc-admin/inquiries"
              className="btn-gold inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-black shadow-md shadow-amber-500/20 hover:scale-102 transition-transform cursor-pointer"
            >
              <Inbox className="w-4 h-4" />
              <span>Manage Inquiries</span>
            </Link>
          </div>
        }
      />

      {/* Quick Add Actions Bar */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs font-bold text-slate-600 uppercase tracking-wider flex items-center gap-1.5">
          <Plus className="w-4 h-4 text-amber-500" />
          <span>Quick Add Menu:</span>
        </span>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/ytc-admin/hotels-flights/new?type=flight"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold shadow-xs transition-all"
          >
            <Plane className="w-3.5 h-3.5" />
            <span>+ Add Flight Deal</span>
          </Link>
          <Link
            href="/ytc-admin/hotels-flights/new?type=hotel"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-amber-400 text-xs font-bold shadow-xs transition-all"
          >
            <Building className="w-3.5 h-3.5" />
            <span>+ Add Hotel Stay</span>
          </Link>
          <Link
            href="/ytc-admin/cabs/new"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-all"
          >
            <Car className="w-3.5 h-3.5 text-amber-600" />
            <span>+ Add Cab</span>
          </Link>
          <Link
            href="/ytc-admin/tours/new"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-all"
          >
            <Compass className="w-3.5 h-3.5 text-slate-600" />
            <span>+ Add Tour</span>
          </Link>
          <Link
            href="/ytc-admin/destinations/new"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-all"
          >
            <MapPin className="w-3.5 h-3.5 text-slate-600" />
            <span>+ Add Destination</span>
          </Link>
        </div>
      </div>

      {/* 6 Key Metric Cards */}
      {loading ? (
        <SkeletonCards count={6} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {/* Card 1: New Inquiries */}
          <Link
            href="/ytc-admin/inquiries?status=new"
            className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-xs hover:border-amber-400 hover:shadow-md transition-all group block"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                New Leads
              </span>
              <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <Inbox className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3">
              <span className="font-heading font-black text-2xl sm:text-3xl text-slate-900">
                {stats.newInquiries}
              </span>
              <p className="text-[11px] text-amber-600 font-semibold mt-0.5">
                Require follow-up
              </p>
            </div>
          </Link>

          {/* Card 2: Total This Week */}
          <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                This Week
              </span>
              <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
                <TrendingUp className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3">
              <span className="font-heading font-black text-2xl sm:text-3xl text-slate-900">
                {stats.weekInquiries}
              </span>
              <p className="text-[11px] text-slate-500 font-medium mt-0.5">
                Inquiries last 7 days
              </p>
            </div>
          </div>

          {/* Card 3: Booked Trips */}
          <Link
            href="/ytc-admin/inquiries?status=booked"
            className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-xs hover:border-emerald-400 hover:shadow-md transition-all group block"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Booked Trips
              </span>
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <CheckCircle className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3">
              <span className="font-heading font-black text-2xl sm:text-3xl text-emerald-600">
                {stats.bookedTrips}
              </span>
              <p className="text-[11px] text-slate-500 font-medium mt-0.5">
                Confirmed vacations
              </p>
            </div>
          </Link>

          {/* Card 4: Active Tours */}
          <Link
            href="/ytc-admin/tours"
            className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-xs hover:border-purple-400 hover:shadow-md transition-all group block"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Active Tours
              </span>
              <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                <Compass className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3">
              <span className="font-heading font-black text-2xl sm:text-3xl text-slate-900">
                {stats.activeTours}
              </span>
              <p className="text-[11px] text-purple-600 font-semibold mt-0.5">
                Live packages
              </p>
            </div>
          </Link>

          {/* Card 5: Active Video Reviews */}
          <Link
            href="/ytc-admin/video-reviews"
            className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-xs hover:border-rose-400 hover:shadow-md transition-all group block"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Video Reviews
              </span>
              <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
                <Video className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3">
              <span className="font-heading font-black text-2xl sm:text-3xl text-slate-900">
                {stats.activeVideoReviews}
              </span>
              <p className="text-[11px] text-rose-600 font-semibold mt-0.5">
                Active Shorts / Reels
              </p>
            </div>
          </Link>

          {/* Card 6: Newsletter Subscribers */}
          <Link
            href="/ytc-admin/newsletter"
            className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-xs hover:border-blue-400 hover:shadow-md transition-all group block"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Subscribers
              </span>
              <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <Mail className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3">
              <span className="font-heading font-black text-2xl sm:text-3xl text-slate-900">
                {stats.newsletterSubscribers}
              </span>
              <p className="text-[11px] text-blue-600 font-semibold mt-0.5">
                Newsletter audience
              </p>
            </div>
          </Link>
        </div>
      )}

      {/* 7-Day Inquiries Activity Chart */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-7 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shadow-xs">
              <BarChart3 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-heading font-black text-base sm:text-lg text-slate-900 tracking-tight">
                7-Day Inquiries Activity
              </h2>
              <p className="text-xs text-slate-500">
                Daily volume of traveler booking inquiries received over the past week
              </p>
            </div>
          </div>

          {/* Color Indicators Legend */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 text-[11px] font-bold">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200/70 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
              0 (No Inquiries)
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200/70 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              1-2 (Low)
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-sky-50 text-sky-700 border border-sky-200/70 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-sky-500" />
              3-4 (Moderate)
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/70 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Peak / High
            </span>
          </div>
        </div>

        {/* Bar Chart Container */}
        <div className="h-56 flex items-end justify-between gap-2 sm:gap-6 pt-6 px-2 sm:px-6">
          {chartData.map((item, idx) => {
            const count = Number(item.count || 0);
            const isZero = count === 0;
            const isPeak = !isZero && ((count === maxInquiryCount && count >= 3) || count >= 5);
            const isModerate = !isZero && !isPeak && count >= 3;

            // Dynamic Color Selection:
            // 🔴 Red: 0 inquiries (User requested: "jis din koi bhi query nahi ati hai to waha red colour ho")
            // 🟢 Green: Peak / High / Max (User requested: "agar queries jyada yaa graph full ho jaye uss mm green")
            // 🔵 Blue: Moderate (3-4 inquiries)
            // 🟠 Amber: Low (1-2 inquiries)
            let barGradient = "from-amber-500 to-amber-400 group-hover:from-amber-600 group-hover:to-amber-500";
            let barShadow = "shadow-amber-500/25";
            let textColor = "text-amber-600";
            let trackBg = "bg-amber-50/40 border-amber-100/60";
            let dayHighlight = "text-slate-600";

            if (isZero) {
              barGradient = "from-rose-500 to-red-400 group-hover:from-rose-600 group-hover:to-red-500";
              barShadow = "shadow-rose-500/25";
              textColor = "text-rose-500";
              trackBg = "bg-rose-50/50 border-rose-100/80";
              dayHighlight = "text-rose-600/80";
            } else if (isPeak) {
              barGradient = "from-emerald-500 to-teal-400 group-hover:from-emerald-600 group-hover:to-teal-500";
              barShadow = "shadow-emerald-500/35";
              textColor = "text-emerald-600";
              trackBg = "bg-emerald-50/50 border-emerald-200/80";
              dayHighlight = "text-emerald-700";
            } else if (isModerate) {
              barGradient = "from-sky-500 to-blue-500 group-hover:from-sky-600 group-hover:to-blue-600";
              barShadow = "shadow-sky-500/25";
              textColor = "text-sky-600";
              trackBg = "bg-sky-50/50 border-sky-100/80";
              dayHighlight = "text-sky-700";
            } else {
              barGradient = "from-amber-500 to-orange-400 group-hover:from-amber-600 group-hover:to-orange-500";
              barShadow = "shadow-amber-500/25";
              textColor = "text-amber-600";
              trackBg = "bg-amber-50/40 border-amber-100/60";
              dayHighlight = "text-amber-700";
            }

            const heightPercent = isZero ? 7 : Math.max(Math.round((count / maxChartCount) * 100), 14);

            return (
              <div
                key={idx}
                className="flex-1 flex flex-col items-center gap-2 group h-full justify-end relative"
              >
                {/* Count Tooltip & Label */}
                <div className="flex flex-col items-center gap-0.5">
                  <span
                    className={`text-[12px] font-black ${textColor} group-hover:scale-125 transition-transform duration-200`}
                  >
                    {count}
                  </span>
                  {isPeak && (
                    <span className="hidden sm:inline-block text-[8px] font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-100/80 px-1.5 py-0.5 rounded-full">
                      Peak
                    </span>
                  )}
                </div>

                {/* Animated Bar with Colored Track */}
                <div
                  className={`w-full max-w-[48px] ${trackBg} border rounded-t-xl overflow-hidden h-full flex items-end transition-all`}
                >
                  <div
                    style={{ height: `${heightPercent}%` }}
                    className={`w-full bg-gradient-to-t ${barGradient} rounded-t-xl transition-all duration-500 shadow-md ${barShadow}`}
                  />
                </div>

                {/* Day Label */}
                <span className={`text-[11px] font-extrabold uppercase tracking-wider ${dayHighlight}`}>
                  {item.day}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Inquiries Table */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-7 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-slate-100">
          <div>
            <h2 className="font-heading font-black text-base sm:text-lg text-slate-900 tracking-tight">
              Recent Inquiries (Leads)
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Latest inquiries received directly from website forms
            </p>
          </div>

          <Link
            href="/ytc-admin/inquiries"
            className="text-xs text-amber-600 hover:text-amber-700 font-bold inline-flex items-center gap-1 group"
          >
            <span>View All Leads</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

        {recentInquiries.length === 0 ? (
          <div className="py-12 text-center text-slate-400 text-xs">
            No inquiries recorded yet. When travelers submit website forms, they will show up here.
          </div>
        ) : (
          <div className="overflow-x-auto -mx-6 px-6">
            <table className="w-full text-left text-xs whitespace-nowrap">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/70 text-slate-500 uppercase tracking-wider text-[10px] font-bold">
                  <th className="py-3 px-3">Customer</th>
                  <th className="py-3 px-3">Contact</th>
                  <th className="py-3 px-3">Destination / Tour</th>
                  <th className="py-3 px-3">Travel Date</th>
                  <th className="py-3 px-3">Source</th>
                  <th className="py-3 px-3">Status</th>
                  <th className="py-3 px-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentInquiries.map((inq) => (
                  <tr key={inq._id || inq.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-amber-50 text-amber-700 font-bold text-xs flex items-center justify-center shrink-0 border border-amber-200/60">
                          {inq.name?.[0]?.toUpperCase() || "T"}
                        </div>
                        <div>
                          <span className="font-bold text-slate-900 block">
                            {inq.name}
                          </span>
                          <span className="text-[10px] text-slate-400 block">
                            {new Date(inq.createdAt).toLocaleDateString([], {
                              month: "short",
                              day: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                        </div>
                      </div>
                    </td>

                    <td className="py-3 px-3">
                      <a
                        href={`tel:${inq.phone}`}
                        className="font-semibold text-slate-700 hover:text-amber-600 flex items-center gap-1.5"
                      >
                        <Phone className="w-3 h-3 text-slate-400" />
                        <span>{inq.phone}</span>
                      </a>
                    </td>

                    <td className="py-3 px-3">
                      <span className="font-semibold text-slate-800 block truncate max-w-[180px]">
                        {inq.destination || inq.packageTitle || "Custom Tour"}
                      </span>
                    </td>

                    <td className="py-3 px-3 text-slate-600 font-medium">
                      {inq.travelDate || "Flexible"}
                    </td>

                    <td className="py-3 px-3">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600 capitalize">
                        {inq.source?.replace("-", " ") || "Website"}
                      </span>
                    </td>

                    <td className="py-3 px-3">
                      <StatusBadge status={inq.status} />
                    </td>

                    <td className="py-3 px-3 text-right">
                      <Link
                        href={`/ytc-admin/inquiries?id=${inq._id || inq.id}`}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-amber-500 hover:text-slate-950 text-slate-700 text-xs font-bold transition-all shadow-2xs"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View</span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
