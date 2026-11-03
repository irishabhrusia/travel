"use client";

import React, { useState, useEffect, use, Suspense } from "react";
import DestinationForm from "@/app/component/admin/DestinationForm";
import { destinationService } from "@/lib/adminService";
import { Loader2 } from "lucide-react";

function EditDestinationInner({ params }) {
  const unwrappedParams = use(params);
  const { id } = unwrappedParams;

  const [destination, setDestination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;
    destinationService
      .getById(id)
      .then((res) => {
        if (isMounted) {
          if (res?.success && res?.data?.destination) {
            setDestination(res.data.destination);
          } else {
            setError(res?.message || "Destination not found");
          }
        }
      })
      .catch((err) => {
        if (isMounted) setError(err.message || "Failed to load destination");
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [id]);

  const handleSubmit = async (data) => {
    return destinationService.update(id, data);
  };

  if (loading) {
    return (
      <div className="py-24 flex flex-col items-center justify-center text-slate-500 gap-3">
        <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
        <span className="text-xs font-bold">Loading destination details...</span>
      </div>
    );
  }

  if (error || !destination) {
    return (
      <div className="py-24 text-center text-rose-600 text-sm font-bold">
        {error || "Destination not found"}
      </div>
    );
  }

  return (
    <DestinationForm
      initialData={destination}
      isEdit={true}
      onSubmit={handleSubmit}
    />
  );
}

export default function EditDestinationPage({ params }) {
  return (
    <Suspense
      fallback={
        <div className="py-24 flex items-center justify-center text-slate-400">
          <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
        </div>
      }
    >
      <EditDestinationInner params={params} />
    </Suspense>
  );
}
