"use client";

import React, { useEffect, useState, Suspense } from "react";
import { useParams, useRouter } from "next/navigation";
import HotelDealForm from "@/app/component/admin/HotelDealForm";
import { hotelDealService } from "@/lib/adminService";
import { Skeleton, useToast } from "../../components";

function EditHotelDealInner() {
  const params = useParams();
  const router = useRouter();
  const toast = useToast();
  const id = params?.id;

  const [deal, setDeal] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const fetchDeal = async () => {
      try {
        setLoading(true);
        const res = await hotelDealService.getById(id);
        if (mounted) {
          if (res.success && res.data?.deal) {
            setDeal(res.data.deal);
          } else {
            toast.error(res.message || "Stay deal not found");
            router.push("/ytc-admin/hotels-flights");
          }
        }
      } catch (err) {
        if (mounted) {
          toast.error(err.message || "Error loading deal");
          router.push("/ytc-admin/hotels-flights");
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };

    if (id) fetchDeal();
    return () => {
      mounted = false;
    };
  }, [id, router, toast]);

  if (loading) {
    return (
      <div className="space-y-6 max-w-5xl mx-auto py-10">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-64 w-full rounded-2xl" />
        <Skeleton className="h-96 w-full rounded-2xl" />
      </div>
    );
  }

  if (!deal) return null;

  const handleUpdate = async (payload) => {
    return hotelDealService.update(id, payload);
  };

  return (
    <HotelDealForm
      initialData={deal}
      isEdit={true}
      onSubmit={handleUpdate}
    />
  );
}

export default function EditHotelDealPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-6 max-w-5xl mx-auto py-10">
          <Skeleton className="h-10 w-48" />
          <Skeleton className="h-64 w-full rounded-2xl" />
        </div>
      }
    >
      <EditHotelDealInner />
    </Suspense>
  );
}

