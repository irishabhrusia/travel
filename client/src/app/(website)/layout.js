"use client";

import React from "react";
import Header from "../component/common/Header";
import Footer from "../component/common/Footer";
import { SettingsProvider } from "@/context/SettingsContext";

export default function Layout({ children }) {
  return (
    <SettingsProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </SettingsProvider>
  );
}
