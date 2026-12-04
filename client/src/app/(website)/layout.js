"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import Header from "../component/common/Header";
import Footer from "../component/common/Footer";
import FloatingWhatsApp from "../component/common/FloatingWhatsApp";
import { SettingsProvider } from "@/context/SettingsContext";

export default function Layout({ children }) {
  const router = useRouter();

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        router.refresh();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [router]);

  return (
    <SettingsProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
      <FloatingWhatsApp />
    </SettingsProvider>
  );
}
