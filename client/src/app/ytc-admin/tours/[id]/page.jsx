"use client";

import React, { useState, useEffect, use, Suspense } from "react";
import PackageForm from "@/app/component/admin/PackageForm";
import { tourService } from "@/lib/adminService";
import { Loader2 } from "lucide-react";

function EditPackageInner({ params }) {
  const unwrappedParams = use(params);
  const { id } = unwrappedParams;

  const [pkg, setPkg] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;
    tourService
      .getById(id)
      .then((res) => {
        if (isMounted) {
          if (res?.success && res?.data?.package) {
            setPkg(res.data.package);
          } else {
            setError(res?.message || "Package not found");
          }
        }
      })
      .catch((err) => {
        if (isMounted) setError(err.message || "Failed to load tour package");
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [id]);

  const handleSubmit = async (data) => {
    return tourService.update(id, data);
  };

  if (loading) {
    return (
      <div className="py-24 flex flex-col items-center justify-center text-slate-500 gap-3">
        <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
        <span className="text-xs font-bold">Loading package details...</span>
      </div>
    );
  }

  if (error || !pkg) {
    return (
      <div className="py-24 text-center text-rose-600 text-sm font-bold">
        {error || "Package not found"}
      </div>
    );
  }

  return <PackageForm initialData={pkg} isEdit={true} onSubmit={handleSubmit} />;
}

export default function EditPackagePage({ params }) {
  return (
    <Suspense
      fallback={
        <div className="py-24 flex items-center justify-center text-slate-400">
          <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
        </div>
      }
    >
      <EditPackageInner params={params} />
    </Suspense>
  );
}
