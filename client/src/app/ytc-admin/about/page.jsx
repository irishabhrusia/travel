"use client";

import React, { useEffect, useState } from "react";
import AboutForm from "@/app/component/admin/AboutForm";
import { aboutService } from "@/lib/adminService";
import { Skeleton, useToast } from "../components";

export default function AdminAboutPage() {
  const toast = useToast();
  const [aboutData, setAboutData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const fetchAbout = async () => {
      try {
        setLoading(true);
        const res = await aboutService.get();
        if (mounted) {
          if (res?.success && res?.data?.about) {
            setAboutData(res.data.about);
          } else {
            toast.error(res?.message || "Failed to load About Us configuration");
          }
        }
      } catch (err) {
        if (mounted) {
          toast.error(err?.message || "Error loading About Us data");
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchAbout();
    return () => {
      mounted = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="space-y-6 max-w-5xl mx-auto py-10">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-64 w-full rounded-2xl" />
        <Skeleton className="h-96 w-full rounded-2xl" />
      </div>
    );
  }

  const handleUpdate = async (payload) => {
    const res = await aboutService.update(payload);
    if (res?.success && res?.data?.about) {
      setAboutData(res.data.about);
    }
    return res;
  };

  return (
    <AboutForm
      key={aboutData?._id || "about-form"}
      initialData={aboutData}
      onSubmit={handleUpdate}
    />
  );
}

