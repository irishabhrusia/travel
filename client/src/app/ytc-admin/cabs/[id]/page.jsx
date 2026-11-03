"use client";

import React, { useEffect, useState, Suspense } from "react";
import { useParams, useRouter } from "next/navigation";
import CabForm from "@/app/component/admin/CabForm";
import { cabService } from "@/lib/adminService";
import { Skeleton, useToast } from "../../components";

function EditCabInner() {
  const params = useParams();
  const router = useRouter();
  const toast = useToast();
  const id = params?.id;

  const [cab, setCab] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const fetchCab = async () => {
      try {
        setLoading(true);
        const res = await cabService.getById(id);
        if (mounted) {
          if (res.success && res.data?.cab) {
            setCab(res.data.cab);
          } else {
            toast.error(res.message || "Cab vehicle not found");
            router.push("/ytc-admin/cabs");
          }
        }
      } catch (err) {
        if (mounted) {
          toast.error(err.message || "Error loading cab");
          router.push("/ytc-admin/cabs");
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };

    if (id) fetchCab();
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

  if (!cab) return null;

  const handleUpdate = async (payload) => {
    return cabService.update(id, payload);
  };

  return (
    <CabForm
      initialData={cab}
      isEdit={true}
      onSubmit={handleUpdate}
    />
  );
}

export default function EditCabPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-6 max-w-5xl mx-auto py-10">
          <Skeleton className="h-10 w-48" />
          <Skeleton className="h-64 w-full rounded-2xl" />
        </div>
      }
    >
      <EditCabInner />
    </Suspense>
  );
}

