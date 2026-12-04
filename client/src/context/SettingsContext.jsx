"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { siteConfig } from "@/lib/siteConfig";
import { getPublicSettings } from "@/lib/api";

const SettingsContext = createContext({
  settings: siteConfig,
  loading: true,
  getWhatsAppLink: (msg) => "",
});

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(siteConfig);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function loadSettings() {
      try {
        const res = await getPublicSettings();
        if (mounted && res?.success && res.data?.settings) {
          const s = res.data.settings;
          setSettings({
            name: "YTC - YouGo Travel Company",
            tagline: s.footerTagline || "We Create Memories & Build Careers",
            footerTagline: s.footerTagline || "We Create Memories & Build Careers",
            whatsappNumber: s.whatsappNumber || siteConfig.whatsappNumber,
            defaultWhatsAppMessage: siteConfig.defaultWhatsAppMessage,
            phone: s.phone || siteConfig.phone,
            email: s.email || siteConfig.email,
            address: s.address || siteConfig.address,
            mapLink: s.mapLink || "https://maps.google.com/?q=Gwalior+Madhya+Pradesh",
            socialLinks: {
              facebook: s.socialLinks?.facebook || "",
              instagram: s.socialLinks?.instagram || "",
              youtube: s.socialLinks?.youtube || "",
              linkedin: s.socialLinks?.linkedin || "",
              twitter: s.socialLinks?.twitter || "",
            },
            announcement: {
              text: s.announcement?.text || "",
              link: s.announcement?.link || "",
              isActive: Boolean(s.announcement?.isActive),
            },
          });
        }
      } catch (err) {
        // graceful fallback to siteConfig
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadSettings();

    const handleVisibilityOrFocus = () => {
      if (document.visibilityState === "visible") {
        loadSettings();
      }
    };

    window.addEventListener("focus", handleVisibilityOrFocus);
    document.addEventListener("visibilitychange", handleVisibilityOrFocus);

    return () => {
      mounted = false;
      window.removeEventListener("focus", handleVisibilityOrFocus);
      document.removeEventListener("visibilitychange", handleVisibilityOrFocus);
    };
  }, []);

  const getWhatsAppLink = useCallback(
    (message) => {
      const num = settings.whatsappNumber || siteConfig.whatsappNumber;
      let clean = (num || "").replace(/[^0-9]/g, "");
      if (clean.length === 10) clean = `91${clean}`;
      const text = message || siteConfig.defaultWhatsAppMessage;
      return `https://api.whatsapp.com/send?phone=${clean}&text=${encodeURIComponent(text)}`;
    },
    [settings.whatsappNumber]
  );

  return (
    <SettingsContext.Provider value={{ settings, loading, getWhatsAppLink }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  return useContext(SettingsContext);
}

