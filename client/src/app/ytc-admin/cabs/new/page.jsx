"use client";

import React from "react";
import CabForm from "@/app/component/admin/CabForm";
import { cabService } from "@/lib/adminService";

export default function NewCabPage() {
  const handleCreate = async (payload) => {
    return cabService.create(payload);
  };

  return <CabForm isEdit={false} onSubmit={handleCreate} />;
}

