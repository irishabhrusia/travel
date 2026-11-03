"use client";

import React, { useEffect, useState } from "react";
import HeroForm from "@/app/component/admin/HeroForm";
import { heroService } from "@/lib/adminService";
import { Skeleton, useToast } from "../components";

export default function AdminHeroPage() {
  const toast = useToast();
  const [heroData, setHeroData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const fetchHero = async () => {
      try {
        setLoading(true);
        const res = await heroService.get();
        if (mounted) {
          if (res.success && res.data?.hero) {
            setHeroData(res.data.hero);
          } else {
            toast.error(res.message || "Failed to load hero configuration");
          }
        }
      } catch (err) {
        if (mounted) {
          toast.error(err.message || "Error loading hero data");
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchHero();
    return () => {
      mounted = false;
    };
  }, [toast]);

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
    const res = await heroService.update(payload);
    if (res?.success && res.data?.hero) {
      setHeroData(res.data.hero);
    }
    return res;
  };

  return (
    <HeroForm
      initialData={heroData}
      onSubmit={handleUpdate}
    />
  );
}

