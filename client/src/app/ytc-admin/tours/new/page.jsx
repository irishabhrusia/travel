"use client";

import React from "react";
import PackageForm from "@/app/component/admin/PackageForm";
import { tourService } from "@/lib/adminService";

export default function NewPackagePage() {
  const handleSubmit = async (data) => {
    return tourService.create(data);
  };

  return <PackageForm isEdit={false} onSubmit={handleSubmit} />;
}
