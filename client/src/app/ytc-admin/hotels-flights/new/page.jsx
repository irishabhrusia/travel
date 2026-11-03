"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import HotelDealForm from "@/app/component/admin/HotelDealForm";
import { hotelDealService } from "@/lib/adminService";
import { Skeleton } from "../../components";

function NewHotelDealInner() {
  const searchParams = useSearchParams();
  const defaultType = searchParams.get("type") === "flight" ? "flight" : "hotel";

  const handleCreate = async (payload) => {
    return hotelDealService.create(payload);
  };

  return <HotelDealForm isEdit={false} defaultType={defaultType} onSubmit={handleCreate} />;
}

export default function NewHotelDealPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-6 max-w-5xl mx-auto py-10">
          <Skeleton className="h-10 w-48" />
          <Skeleton className="h-64 w-full rounded-2xl" />
        </div>
      }
    >
      <NewHotelDealInner />
    </Suspense>
  );
}
