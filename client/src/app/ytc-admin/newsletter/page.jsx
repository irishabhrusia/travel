"use client";

import React, { useState, useEffect, useMemo } from "react";
import { Mail, Search, Download, Trash2, CheckCircle2, UserCheck } from "lucide-react";
import { PageHeader, DataTable, ConfirmDialog, useToast } from "../components";
import { newsletterService } from "@/lib/adminService";

export default function AdminNewsletterPage() {
  const toast = useToast();
  const [subscribers, setSubscribers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchSubscribers = async () => {
    try {
      setLoading(true);
      const res = await newsletterService.getAll();
      if (res.success) {
        setSubscribers(res.data.subscribers || []);
      }
    } catch {
      toast.error("Failed to load newsletter subscribers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubscribers();
  }, []);

  const handleExportCSV = async () => {
    try {
      const csv = await newsletterService.exportCSV();
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.setAttribute("href", url);
      link.setAttribute("download", `subscribers_${new Date().toISOString().slice(0, 10)}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      toast.success("Subscribers list exported as CSV");
    } catch {
      toast.error("Failed to export CSV");
    }
  };

  const handleDelete = async () => {
    if (!toDelete) return;
    const deleteId = toDelete.id || toDelete._id;
    try {
      setDeleting(true);
      const res = await newsletterService.delete(deleteId);
      if (res.success) {
        toast.success("Subscriber removed");
        setSubscribers((prev) => prev.filter((s) => (s.id || s._id) !== deleteId));
        setToDelete(null);
      } else {
        toast.error(res.message || "Failed to remove subscriber");
      }
    } catch {
      toast.error("Error removing subscriber");
    } finally {
      setDeleting(false);
    }
  };

  const filtered = useMemo(() => {
    if (!search.trim()) return subscribers;
    const q = search.toLowerCase();
    return subscribers.filter((s) => s.email?.toLowerCase().includes(q));
  }, [subscribers, search]);

  const columns = [
    {
      key: "email",
      label: "Subscriber Email",
      render: (row) => (
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold text-xs">
            <Mail className="w-4 h-4" />
          </div>
          <div>
            <span className="font-bold text-slate-900 text-sm block">{row.email}</span>
            <span className="text-[11px] text-slate-400">ID: {row.id || row._id}</span>
          </div>
        </div>
      ),
    },
    {
      key: "date",
      label: "Date Joined",
      render: (row) => (
        <span className="text-xs text-slate-600 font-medium">
          {row.subscribedAt ? new Date(row.subscribedAt).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
          }) : "Recent"}
        </span>
      ),
    },
    {
      key: "status",
      label: "Subscription Status",
      render: (row) => (
        <span
          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
            row.status === "subscribed"
              ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
              : "bg-slate-100 text-slate-500 border border-slate-200"
          }`}
        >
          <UserCheck className="w-3 h-3" />
          <span className="capitalize">{row.status}</span>
        </span>
      ),
    },
    {
      key: "actions",
      label: "Actions",
      className: "text-right",
      render: (row) => (
        <div className="flex items-center justify-end">
          <button
            onClick={() => setToDelete(row)}
            className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
            title="Remove subscriber"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Newsletter Subscribers"
        subtitle="Manage website travelers who signed up for seasonal travel deals and discounts."
        actions={
          <button
            onClick={handleExportCSV}
            className="btn-gold px-4 py-2.5 rounded-xl font-bold text-xs inline-flex items-center gap-2 shadow-sm cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Export Subscribers (.CSV)</span>
          </button>
        }
      />

      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by subscriber email..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
          />
        </div>
      </div>

      <DataTable
        columns={columns}
        data={filtered}
        loading={loading}
        emptyTitle="No subscribers yet"
        emptyDescription="Subscribers will appear here when visitors sign up through the website footer."
      />

      <ConfirmDialog
        isOpen={Boolean(toDelete)}
        title="Remove Subscriber?"
        message={`Are you sure you want to remove "${toDelete?.email}" from the newsletter list?`}
        confirmText="Remove"
        confirmVariant="danger"
        loading={deleting}
        onCancel={() => setToDelete(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}

