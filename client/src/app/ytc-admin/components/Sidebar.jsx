"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Inbox,
  Compass,
  MapPin,
  Video,
  Car,
  Image as ImageIcon,
  Building,
  Mail,
  Settings,
  X,
  ExternalLink,
  ShieldCheck,
  ChevronRight,
  Users,
  PanelLeftClose,
  PanelLeftOpen,
  Info,
} from "lucide-react";

export const ADMIN_NAV_ITEMS = [
  { name: "Dashboard", href: "/ytc-admin", icon: LayoutDashboard },
  { name: "Inquiries (Leads)", href: "/ytc-admin/inquiries", icon: Inbox, key: "inquiries" },
  { name: "Tours & Packages", href: "/ytc-admin/tours", icon: Compass },
  { name: "Destinations", href: "/ytc-admin/destinations", icon: MapPin },
  { name: "Video Reviews", href: "/ytc-admin/video-reviews", icon: Video },
  { name: "Cabs Fleet", href: "/ytc-admin/cabs", icon: Car },
  { name: "Hero Section", href: "/ytc-admin/hero", icon: ImageIcon, adminOnly: true },
  { name: "Hotels & Flights", href: "/ytc-admin/hotels-flights", icon: Building },
  { name: "About Us Page", href: "/ytc-admin/about", icon: Info },
  { name: "Newsletter", href: "/ytc-admin/newsletter", icon: Mail },
  { name: "Admin Users", href: "/ytc-admin/users", icon: Users, adminOnly: true },
  { name: "Site Settings", href: "/ytc-admin/settings", icon: Settings, adminOnly: true },
];

export default function Sidebar({
  isOpen = false,
  onClose,
  unreadCount = 0,
  admin = null,
  isCollapsed = false,
  onToggleCollapse,
}) {
  const pathname = usePathname();

  const visibleNavItems = ADMIN_NAV_ITEMS.filter((item) => {
    if (item.adminOnly && admin?.role === "staff") return false;
    return true;
  });

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-40 md:hidden transition-opacity"
        />
      )}

      {/* Main Sidebar Element */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 bg-white border-r border-slate-200/90 flex flex-col transition-all duration-300 md:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } ${isCollapsed ? "w-72 md:w-20" : "w-72 md:w-72"}`}
      >
        {/* Brand Header */}
        <div
          className={`h-20 ${
            isCollapsed ? "px-3 md:px-2 justify-center" : "px-5 justify-between"
          } flex items-center border-b border-slate-100`}
        >
          {/* Desktop Collapsed state: Single clean Expand Button */}
          {isCollapsed ? (
            <div className="hidden md:flex items-center justify-center w-full">
              {onToggleCollapse && (
                <button
                  type="button"
                  onClick={onToggleCollapse}
                  className="p-2.5 rounded-xl text-slate-500 hover:text-amber-600 hover:bg-amber-500/10 border border-slate-200/80 hover:border-amber-400/40 transition-all cursor-pointer shadow-2xs"
                  title="Expand sidebar"
                  aria-label="Expand sidebar"
                >
                  <PanelLeftOpen className="w-5 h-5 text-slate-700 hover:text-amber-600" />
                </button>
              )}
            </div>
          ) : null}

          {/* Expanded Desktop state or Mobile Drawer */}
          <div
            className={`flex items-center justify-between w-full ${
              isCollapsed ? "md:hidden" : ""
            }`}
          >
            <Link
              href="/ytc-admin"
              className="flex items-center gap-3 group min-w-0"
              title="YTC Admin Hub"
            >
              <div className="w-10 h-10 rounded-2xl bg-amber-500/15 border border-amber-400/40 flex items-center justify-center text-amber-600 group-hover:bg-amber-500/25 transition-colors shadow-xs shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <span className="font-heading font-black text-base tracking-tight text-slate-900 block leading-tight truncate">
                  YTC Admin Hub
                </span>
                <span className="text-[10px] text-amber-600 font-extrabold uppercase tracking-widest block truncate">
                  Travel Management
                </span>
              </div>
            </Link>

            <div className="flex items-center gap-1">
              {/* Desktop Collapse Trigger in Header when expanded */}
              {onToggleCollapse && (
                <button
                  type="button"
                  onClick={onToggleCollapse}
                  className="hidden md:flex p-1.5 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
                  title="Collapse sidebar"
                  aria-label="Collapse sidebar"
                >
                  <PanelLeftClose className="w-4 h-4" />
                </button>
              )}

              {/* Mobile Drawer Close */}
              <button
                type="button"
                onClick={onClose}
                className="md:hidden p-1.5 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
                aria-label="Close sidebar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Navigation List */}
        <nav
          className={`flex-1 ${
            isCollapsed ? "px-2 md:px-2.5" : "px-4"
          } py-5 space-y-1.5 overflow-y-auto overflow-x-hidden`}
        >
          {visibleNavItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === "/ytc-admin"
                ? pathname === "/ytc-admin"
                : pathname?.startsWith(item.href);

            const isLeadTab = item.href === "/ytc-admin/inquiries";

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                title={item.name}
                className={`flex items-center ${
                  isCollapsed
                    ? "justify-between md:justify-center px-3.5 md:px-0 py-2.5 md:py-3"
                    : "justify-between px-3.5 py-2.5"
                } rounded-2xl text-xs font-bold tracking-tight transition-all group relative ${
                  isActive
                    ? "bg-amber-500 text-slate-950 shadow-sm shadow-amber-500/20"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80"
                }`}
              >
                <div
                  className={`flex items-center ${
                    isCollapsed ? "gap-3 md:gap-0 md:justify-center" : "gap-3"
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 transition-colors shrink-0 ${
                      isActive ? "text-slate-950" : "text-slate-400 group-hover:text-slate-700"
                    }`}
                  />
                  <span className={`${isCollapsed ? "md:hidden" : "inline"}`}>
                    {item.name}
                  </span>
                </div>

                {isLeadTab && unreadCount > 0 && (
                  <>
                    {/* Collapsed dot on desktop */}
                    {isCollapsed && (
                      <span
                        className="hidden md:block absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-amber-500 ring-2 ring-white animate-pulse"
                        title={`${unreadCount} new inquiries`}
                      />
                    )}
                    {/* Full count badge on expanded desktop or mobile */}
                    <span
                      className={`${
                        isCollapsed ? "md:hidden" : "inline-flex"
                      } px-2 py-0.5 rounded-full text-[10px] font-black tracking-wider ${
                        isActive
                          ? "bg-slate-950 text-amber-400"
                          : "bg-amber-500 text-slate-950"
                      }`}
                    >
                      {unreadCount}
                    </span>
                  </>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Public Site Quick Link & Profile Footer */}
        <div
          className={`${
            isCollapsed ? "p-3 md:p-2" : "p-4"
          } border-t border-slate-100 space-y-2.5 bg-slate-50/50`}
        >
          {/* Public Website */}
          {isCollapsed ? (
            <>
              <a
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                title="Open Public Website"
                className="hidden md:flex w-10 h-10 mx-auto rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-200/80 items-center justify-center transition-colors shadow-2xs relative"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 absolute top-2 right-2 ring-2 ring-white" />
                <ExternalLink className="w-4 h-4 text-slate-400" />
              </a>
              <a
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="md:hidden flex items-center justify-between px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100/80 text-slate-700 text-xs font-semibold border border-slate-200/80 transition-colors shadow-2xs"
              >
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span>Public Website</span>
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              </a>
            </>
          ) : (
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100/80 text-slate-700 text-xs font-semibold border border-slate-200/80 transition-colors shadow-2xs"
            >
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>Public Website</span>
              </span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
            </a>
          )}

          {/* Admin Profile */}
          {isCollapsed ? (
            <>
              <div
                title={`${admin?.name || "YTC Administrator"} (${admin?.role || "admin"})`}
                className="hidden md:flex w-10 h-10 mx-auto rounded-full bg-amber-500/15 text-amber-700 border border-amber-300/40 items-center justify-center font-black text-xs shrink-0 cursor-default shadow-xs"
              >
                {admin?.name?.[0]?.toUpperCase() || "A"}
              </div>
              <div className="md:hidden flex items-center gap-2.5 px-3 py-2 rounded-xl bg-white border border-slate-200/80">
                <div className="w-8 h-8 rounded-full bg-amber-500/15 text-amber-700 border border-amber-300/40 flex items-center justify-center font-black text-xs shrink-0">
                  {admin?.name?.[0]?.toUpperCase() || "A"}
                </div>
                <div className="overflow-hidden min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="block text-xs font-bold text-slate-800 truncate">
                      {admin?.name || "YTC Administrator"}
                    </span>
                    <span className="px-1.5 py-0.5 rounded text-[9px] font-extrabold uppercase tracking-wider bg-amber-100 text-amber-800 border border-amber-300">
                      {admin?.role || "admin"}
                    </span>
                  </div>
                  <span className="block text-[10px] text-slate-400 truncate">
                    {admin?.email || "admin@yougotravel.com"}
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-white border border-slate-200/80">
              <div className="w-8 h-8 rounded-full bg-amber-500/15 text-amber-700 border border-amber-300/40 flex items-center justify-center font-black text-xs shrink-0">
                {admin?.name?.[0]?.toUpperCase() || "A"}
              </div>
              <div className="overflow-hidden min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1">
                  <span className="block text-xs font-bold text-slate-800 truncate">
                    {admin?.name || "YTC Administrator"}
                  </span>
                  <span
                    className={`px-1.5 py-0.5 rounded text-[9px] font-extrabold uppercase tracking-wider ${
                      admin?.role === "staff"
                        ? "bg-slate-100 text-slate-600 border border-slate-200"
                        : "bg-amber-100 text-amber-800 border border-amber-300"
                    }`}
                  >
                    {admin?.role || "admin"}
                  </span>
                </div>
                <span className="block text-[10px] text-slate-400 truncate">
                  {admin?.email || "admin@yougotravel.com"}
                </span>
              </div>
            </div>
          )}

        </div>
      </aside>
    </>
  );
}

