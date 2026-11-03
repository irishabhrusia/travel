"use client";

import React from "react";
import DestinationForm from "@/app/component/admin/DestinationForm";
import { destinationService } from "@/lib/adminService";

export default function NewDestinationPage() {
  const handleSubmit = async (data) => {
    return destinationService.create(data);
  };

  return <DestinationForm isEdit={false} onSubmit={handleSubmit} />;
}
