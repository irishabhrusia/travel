"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { ToastProvider } from "./Toast";
import { authService, inquiryService, pushNotificationService } from "@/lib/adminService";
import { Loader2 } from "lucide-react";

export default function AdminShell({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const isLoginPage = pathname === "/ytc-admin/login" || pathname === "/admin/login";

  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(!isLoginPage);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Restore sidebar collapsed preference from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("ytc_admin_sidebar_collapsed");
      if (saved === "true") setSidebarCollapsed(true);
    } catch (_) {}
  }, []);

  const handleToggleCollapse = useCallback(() => {
    setSidebarCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("ytc_admin_sidebar_collapsed", String(next));
      } catch (_) {}
      return next;
    });
  }, []);

  // Notifications State
  const [unreadCount, setUnreadCount] = useState(0);
  const [latestInquiries, setLatestInquiries] = useState([]);
  const prevUnreadRef = useRef(0);

  // Authenticate user on mount
  useEffect(() => {
    if (isLoginPage) return;

    // 1. Instant check: If no token in localStorage, immediately redirect to login
    const token = typeof window !== "undefined" ? localStorage.getItem("ytc_admin_token") : null;
    if (!token) {
      setAdmin(null);
      setLoading(true);
      router.replace("/ytc-admin/login");
      return;
    }

    // 2. Token exists: Verify session with backend API
    let isMounted = true;
    authService
      .getMe()
      .then((res) => {
        if (isMounted) {
          if (res?.success && res?.data?.admin) {
            setAdmin(res.data.admin);
            setLoading(false);
          } else {
            setAdmin(null);
            router.replace("/ytc-admin/login");
          }
        }
      })
      .catch(() => {
        if (isMounted) {
          setAdmin(null);
          router.replace("/ytc-admin/login");
        }
      });

    return () => {
      isMounted = false;
    };
  }, [isLoginPage, router]);

  // Polling for new inquiries (every 15 seconds)
  const pollUnread = useCallback(async () => {
    if (isLoginPage) return;
    try {
      const res = await inquiryService.getUnreadCount();
      if (res?.success && res?.data) {
        const count = res.data.unreadCount || 0;
        const latest = res.data.latest || res.data.latestUnread || [];
        setUnreadCount(count);
        setLatestInquiries(latest);

        // Notify if new lead arrived while open
        if (count > prevUnreadRef.current && prevUnreadRef.current !== 0) {
          // 1. Gentle Web Audio API Chime Tone (Ding-Dong)
          try {
            const ctx = new (window.AudioContext || window.webkitAudioContext)();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
            osc.frequency.setValueAtTime(880, ctx.currentTime + 0.12); // A5
            gain.gain.setValueAtTime(0.2, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + 0.5);
          } catch (_) {}

          // 2. Native Chrome Desktop Notification
          if (
            typeof window !== "undefined" &&
            "Notification" in window &&
            Notification.permission === "granted"
          ) {
            try {
              const latestLead = latest[0] || {};
              const notif = new Notification("🚀 New Travel Lead Received!", {
                body: `${latestLead.name || "A customer"} inquired about ${latestLead.destination || latestLead.packageTitle || "a custom trip"}${latestLead.phone ? ` • ${latestLead.phone}` : ""}`,
                icon: "/icon.png",
                badge: "/icon.png",
                tag: "ytc-lead-" + (latestLead._id || Date.now()),
              });
              notif.onclick = () => {
                window.focus();
                router.push("/ytc-admin/inquiries");
              };
            } catch (_) {}
          }
        }
        prevUnreadRef.current = count;
      }
    } catch (_) {}
  }, [isLoginPage, router]);

  useEffect(() => {
    if (isLoginPage) return;
    pollUnread();
    const interval = setInterval(pollUnread, 15000);

    // If notification permission was already granted, ensure push subscription is registered
    if (
      typeof window !== "undefined" &&
      "Notification" in window &&
      Notification.permission === "granted"
    ) {
      pushNotificationService.registerAndSubscribe().catch(() => {});
    }

    return () => clearInterval(interval);
  }, [pollUnread, isLoginPage]);

  const handleLogout = async () => {
    try {
      await authService.logout();
    } catch (_) {}
    router.replace("/ytc-admin/login");
  };

  if (isLoginPage) {
    return <ToastProvider>{children}</ToastProvider>;
  }

  // If session is verifying OR user is unauthenticated, show loader — NEVER flash dashboard
  if (loading || !admin) {
    return (
      <ToastProvider>
        <div className="min-h-screen bg-[#faf7f2] flex items-center justify-center text-slate-800">
          <div className="flex flex-col items-center gap-3">
            <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
            <span className="text-xs uppercase font-extrabold tracking-widest text-slate-500">
              Verifying Admin Session...
            </span>
          </div>
          {/* Render segment in hidden container so Next.js static / instant analysis does not drop it */}
          <div className="hidden" aria-hidden="true">
            {children}
          </div>
        </div>
      </ToastProvider>
    );
  }

  return (
    <ToastProvider>
      <div className="min-h-screen bg-[#f8fafc] text-slate-900 flex flex-col md:flex-row antialiased font-sans">
        {/* Left Sidebar */}
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          unreadCount={unreadCount}
          admin={admin}
          isCollapsed={sidebarCollapsed}
          onToggleCollapse={handleToggleCollapse}
        />

        {/* Right Main Content Area */}
        <div
          className={`flex-1 flex flex-col min-h-screen transition-all duration-300 ${
            sidebarCollapsed ? "md:pl-20" : "md:pl-72"
          }`}
        >
          <Topbar
            onOpenSidebar={() => setSidebarOpen(true)}
            unreadCount={unreadCount}
            latestInquiries={latestInquiries}
            admin={admin}
            onLogout={handleLogout}
          />

          <main className="flex-1 p-4 sm:p-8 bg-[#f8fafc] overflow-x-hidden">
            <div className="max-w-7xl mx-auto">{children}</div>
          </main>
        </div>
      </div>
    </ToastProvider>
  );
}

