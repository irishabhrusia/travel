"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Car,
  Plus,
  RefreshCw,
  Search,
  Edit,
  Trash2,
  Copy,
  ArrowUp,
  ArrowDown,
  CheckCircle2,
  XCircle,
  IndianRupee,
  Users,
  Layers,
  AlertTriangle,
  ExternalLink,
  ShieldAlert,
} from "lucide-react";
import {
  PageHeader,
  DataTable,
  ConfirmDialog,
  useToast,
  ToggleSwitch,
} from "../components";
import { cabService, cabTypeService } from "@/lib/adminService";
import { formatINR } from "@/lib/prices";

export default function AdminCabsPage() {
  const router = useRouter();
  const toast = useToast();

  const [activeTab, setActiveTab] = useState("fleet"); // "fleet" | "types"

  // Fleet State
  const [cabs, setCabs] = useState([]);
  const [types, setTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  // Actions State
  const [duplicatingId, setDuplicatingId] = useState(null);
  const [cabToDelete, setCabToDelete] = useState(null);
  const [isPermanentDelete, setIsPermanentDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  // Type Management State
  const [editingType, setEditingType] = useState(null);
  const [isAddTypeOpen, setIsAddTypeOpen] = useState(false);
  const [typeName, setTypeName] = useState("");
  const [typeToDelete, setTypeToDelete] = useState(null);
  const [savingType, setSavingType] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [cabsRes, typesRes] = await Promise.all([
        cabService.getAll(),
        cabTypeService.getAll().catch(() => null),
      ]);

      if (cabsRes?.success) {
        setCabs(cabsRes.data.cabs || []);
      }
      if (typesRes?.success) {
        setTypes(typesRes.data.types || []);
      }
    } catch (err) {
      toast.error(err.message || "Failed to fetch cab fleet data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // --- Cab Actions ---

  const handleToggleAvailable = async (cab) => {
    const cabId = cab.id || cab._id;
    const newVal = !cab.isAvailable;
    // Optimistic update
    setCabs((prev) =>
      prev.map((c) =>
        (c.id || c._id) === cabId
          ? { ...c, isAvailable: newVal, isActive: newVal }
          : c
      )
    );

    try {
      const res = await cabService.toggle(cabId, "isAvailable", newVal);
      if (res.success) {
        toast.success(
          newVal
            ? `${cab.name} is now Live on site`
            : `${cab.name} moved to drafts`
        );
      } else {
        toast.error("Failed to update status");
        fetchData();
      }
    } catch {
      toast.error("Network error while updating cab");
      fetchData();
    }
  };

  const handleMoveOrder = async (cabId, direction) => {
    const sorted = [...cabs].sort((a, b) => (a.order || 0) - (b.order || 0));
    const currentIndex = sorted.findIndex((c) => (c.id || c._id) === cabId);
    if (currentIndex === -1) return;

    const targetIndex = direction === "up" ? currentIndex - 1 : currentIndex + 1;
    if (targetIndex < 0 || targetIndex >= sorted.length) return;

    const [moved] = sorted.splice(currentIndex, 1);
    sorted.splice(targetIndex, 0, moved);

    const reorderPayload = sorted.map((c, idx) => ({
      id: c.id || c._id,
      order: idx + 1,
    }));

    setCabs(sorted.map((c, idx) => ({ ...c, order: idx + 1 })));

    try {
      await cabService.reorder(reorderPayload);
      toast.success("Fleet display order updated");
    } catch {
      toast.error("Failed to reorder cabs");
      fetchData();
    }
  };

  const handleDuplicate = async (cab) => {
    const cabId = cab.id || cab._id;
    try {
      setDuplicatingId(cabId);
      const res = await cabService.duplicate(cabId);
      if (res.success) {
        toast.success(`Cloned "${cab.name}" as draft!`);
        fetchData();
      } else {
        toast.error(res.message || "Failed to duplicate cab");
      }
    } catch (err) {
      toast.error(err.message || "Error duplicating cab");
    } finally {
      setDuplicatingId(null);
    }
  };

  const openDeleteModal = (cab) => {
    setCabToDelete(cab);
    // If cab is already inactive/draft, offer permanent deletion
    setIsPermanentDelete(!cab.isActive && !cab.isAvailable);
  };

  const handleDeleteCab = async () => {
    if (!cabToDelete) return;
    const cabId = cabToDelete.id || cabToDelete._id;

    try {
      setDeleting(true);
      const res = await cabService.delete(cabId, isPermanentDelete);
      if (res.success) {
        if (isPermanentDelete) {
          toast.success("Vehicle permanently deleted from fleet");
          setCabs((prev) => prev.filter((c) => (c.id || c._id) !== cabId));
        } else {
          toast.success("Vehicle moved to draft (unlisted from public site)");
          setCabs((prev) =>
            prev.map((c) =>
              (c.id || c._id) === cabId
                ? { ...c, isActive: false, isAvailable: false }
                : c
            )
          );
        }
        setCabToDelete(null);
      } else {
        toast.error(res.message || "Could not delete vehicle");
      }
    } catch (err) {
      toast.error(err.message || "Error deleting vehicle");
    } finally {
      setDeleting(false);
    }
  };

  // --- Cab Types Actions ---

  const handleSaveType = async (e) => {
    e.preventDefault();
    if (!typeName.trim()) {
      toast.error("Cab type name is required");
      return;
    }

    try {
      setSavingType(true);
      if (editingType) {
        const res = await cabTypeService.update(editingType._id || editingType.id, {
          name: typeName.trim(),
        });
        if (res.success) {
          toast.success(`Cab type updated to "${typeName.trim()}"`);
          setEditingType(null);
          setTypeName("");
          fetchData();
        } else {
          toast.error(res.message || "Failed to update type");
        }
      } else {
        const res = await cabTypeService.create({ name: typeName.trim() });
        if (res.success) {
          toast.success(`Cab type "${typeName.trim()}" created`);
          setIsAddTypeOpen(false);
          setTypeName("");
          fetchData();
        } else {
          toast.error(res.message || "Failed to create type");
        }
      }
    } catch (err) {
      toast.error(err.message || "Error saving cab type");
    } finally {
      setSavingType(false);
    }
  };

  const handleToggleTypeStatus = async (typeItem) => {
    const typeId = typeItem._id || typeItem.id;
    const newVal = !typeItem.isActive;
    setTypes((prev) =>
      prev.map((t) => ((t._id || t.id) === typeId ? { ...t, isActive: newVal } : t))
    );

    try {
      const res = await cabTypeService.update(typeId, { isActive: newVal });
      if (res.success) {
        toast.success(
          newVal ? `"${typeItem.name}" activated` : `"${typeItem.name}" deactivated`
        );
      } else {
        toast.error("Failed to update status");
        fetchData();
      }
    } catch {
      toast.error("Network error");
      fetchData();
    }
  };

  const handleMoveTypeOrder = async (typeId, direction) => {
    const sorted = [...types].sort((a, b) => (a.order || 0) - (b.order || 0));
    const currentIndex = sorted.findIndex((t) => (t._id || t.id) === typeId);
    if (currentIndex === -1) return;

    const targetIndex = direction === "up" ? currentIndex - 1 : currentIndex + 1;
    if (targetIndex < 0 || targetIndex >= sorted.length) return;

    const [moved] = sorted.splice(currentIndex, 1);
    sorted.splice(targetIndex, 0, moved);

    const reorderPayload = sorted.map((t, idx) => ({
      id: t._id || t.id,
      order: idx + 1,
    }));

    setTypes(sorted.map((t, idx) => ({ ...t, order: idx + 1 })));

    try {
      await cabTypeService.reorder(reorderPayload);
      toast.success("Cab types reordered");
    } catch {
      toast.error("Failed to reorder types");
      fetchData();
    }
  };

  const handleDeleteType = async () => {
    if (!typeToDelete) return;
    const typeId = typeToDelete._id || typeToDelete.id;

    try {
      const res = await cabTypeService.delete(typeId);
      if (res.success) {
        toast.success(`Cab type "${typeToDelete.name}" removed`);
        setTypes((prev) => prev.filter((t) => (t._id || t.id) !== typeId));
        setTypeToDelete(null);
      } else {
        toast.error(res.message || "Could not delete cab type");
      }
    } catch (err) {
      toast.error(err.message || "Error deleting cab type");
    }
  };

  // --- Filtering ---

  const filteredCabs = useMemo(() => {
    let list = [...cabs];
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (c) =>
          c.name?.toLowerCase().includes(q) ||
          c.type?.toLowerCase().includes(q) ||
          c.seats?.toLowerCase().includes(q)
      );
    }
    if (filterType !== "all") {
      list = list.filter((c) => c.type?.toLowerCase() === filterType.toLowerCase());
    }
    if (filterStatus === "live") {
      list = list.filter((c) => c.isActive && c.isAvailable);
    } else if (filterStatus === "draft") {
      list = list.filter((c) => !c.isActive || !c.isAvailable);
    }
    return list;
  }, [cabs, search, filterType, filterStatus]);

  // Combined type options from model + cab types
  const availableTypeOptions = useMemo(() => {
    const list = types.map((t) => t.name);
    cabs.forEach((c) => {
      if (c.type && !list.includes(c.type)) list.push(c.type);
    });
    return list;
  }, [types, cabs]);

  // --- Columns Definitions ---

  const cabColumns = [
    {
      key: "vehicle",
      label: "Vehicle & Class",
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="w-14 h-10 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200">
            {row.image ? (
              <img
                src={row.image}
                alt={row.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-slate-400">
                <Car className="w-5 h-5" />
              </div>
            )}
          </div>
          <div className="min-w-0">
            <span className="font-bold text-slate-900 block truncate text-sm">
              {row.name}
            </span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 border border-amber-200/60 inline-block">
                {row.type || "Cab"}
              </span>
              {row.gallery?.length > 0 && (
                <span className="text-[10px] text-slate-400 font-medium">
                  +{row.gallery.length} photos
                </span>
              )}
            </div>
          </div>
        </div>
      ),
    },
    {
      key: "seats",
      label: "Capacity",
      render: (row) => (
        <div className="text-xs text-slate-600 space-y-0.5">
          <div className="flex items-center gap-1 font-medium text-slate-800">
            <Users className="w-3.5 h-3.5 text-amber-500" />
            <span>{row.seats || "4 Passengers"}</span>
          </div>
          <p className="text-[11px] text-slate-400">{row.luggageCapacity || "2 Bags"}</p>
        </div>
      ),
    },
    {
      key: "rates",
      label: "Rates (INR ₹)",
      render: (row) => (
        <div className="text-xs">
          <div className="font-bold text-slate-900 flex items-center">
            <span>₹{row.ratePerKm || 12}</span>
            <span className="text-[10px] text-slate-400 font-normal ml-1">/ km</span>
          </div>
          <div className="text-[11px] text-slate-500">
            Driver: ₹{row.driverCharge || 400}/day
          </div>
          {row.nightHaltCharge > 0 && (
            <div className="text-[10px] text-amber-600">
              Night halt: ₹{row.nightHaltCharge}
            </div>
          )}
        </div>
      ),
    },
    {
      key: "isAvailable",
      label: "Publication Status",
      render: (row) => {
        const isLive = Boolean(row.isActive && row.isAvailable);
        return (
          <div className="flex items-center gap-2">
            <ToggleSwitch
              checked={isLive}
              onChange={() => handleToggleAvailable(row)}
              ariaLabel={`Toggle status for ${row.name}`}
            />
            <span
              className={`text-xs font-bold ${
                isLive ? "text-emerald-700" : "text-slate-400"
              }`}
            >
              {isLive ? "Live" : "Draft"}
            </span>
          </div>
        );
      },
    },
    {
      key: "order",
      label: "Order",
      render: (row, idx) => (
        <div className="flex items-center gap-1">
          <span className="text-xs font-bold text-slate-600 w-5 text-center">
            {row.order || idx + 1}
          </span>
          <div className="flex flex-col">
            <button
              onClick={() => handleMoveOrder(row.id || row._id, "up")}
              disabled={idx === 0}
              className="p-1 text-slate-400 hover:text-slate-900 disabled:opacity-20 disabled:cursor-not-allowed cursor-pointer"
              title="Move up"
            >
              <ArrowUp className="w-3 h-3" />
            </button>
            <button
              onClick={() => handleMoveOrder(row.id || row._id, "down")}
              disabled={idx === filteredCabs.length - 1}
              className="p-1 text-slate-400 hover:text-slate-900 disabled:opacity-20 disabled:cursor-not-allowed cursor-pointer"
              title="Move down"
            >
              <ArrowDown className="w-3 h-3" />
            </button>
          </div>
        </div>
      ),
    },
    {
      key: "actions",
      label: "Actions",
      className: "text-right",
      render: (row) => {
        const rowId = row.id || row._id;
        const isLive = Boolean(row.isActive && row.isAvailable);

        return (
          <div className="flex items-center justify-end gap-1.5">
            <Link
              href={`/ytc-admin/cabs/${rowId}`}
              className="p-2 rounded-xl text-slate-500 hover:text-amber-600 hover:bg-amber-50 transition-colors"
              title="Edit vehicle"
            >
              <Edit className="w-4 h-4" />
            </Link>

            <button
              onClick={() => handleDuplicate(row)}
              disabled={duplicatingId === rowId}
              className="p-2 rounded-xl text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors cursor-pointer disabled:opacity-50"
              title="Duplicate as draft"
            >
              <Copy className="w-4 h-4" />
            </button>

            <button
              onClick={() => openDeleteModal(row)}
              className={`p-2 rounded-xl transition-colors cursor-pointer ${
                isLive
                  ? "text-slate-400 hover:text-amber-700 hover:bg-amber-50"
                  : "text-rose-500 hover:text-rose-700 hover:bg-rose-50"
              }`}
              title={isLive ? "Unlist vehicle (Save as Draft)" : "Permanently delete vehicle"}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        );
      },
    },
  ];

  const typeColumns = [
    {
      key: "name",
      label: "Cab Type / Category",
      render: (t) => (
        <div>
          <span className="font-bold text-slate-900 text-sm block">{t.name}</span>
          <span className="text-[11px] text-slate-400 block font-mono">slug: {t.slug}</span>
        </div>
      ),
    },
    {
      key: "usage",
      label: "Assigned Vehicles",
      render: (t) => (
        <span
          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${
            (t.usageCount || 0) > 0
              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
              : "bg-slate-100 text-slate-500"
          }`}
        >
          <Car className="w-3 h-3" />
          <span>{t.usageCount || 0} Vehicle(s)</span>
        </span>
      ),
    },
    {
      key: "status",
      label: "Status",
      render: (t) => (
        <div className="flex items-center gap-2">
          <ToggleSwitch
            checked={Boolean(t.isActive !== false)}
            onChange={() => handleToggleTypeStatus(t)}
            ariaLabel={`Toggle status for ${t.name}`}
          />
          <span
            className={`text-xs font-bold ${
              t.isActive !== false ? "text-emerald-700" : "text-slate-400"
            }`}
          >
            {t.isActive !== false ? "Active" : "Inactive"}
          </span>
        </div>
      ),
    },
    {
      key: "order",
      label: "Order",
      render: (t, idx) => (
        <div className="flex items-center gap-1">
          <span className="text-xs font-bold text-slate-600 w-5 text-center">
            {t.order || idx + 1}
          </span>
          <div className="flex flex-col">
            <button
              onClick={() => handleMoveTypeOrder(t._id || t.id, "up")}
              disabled={idx === 0}
              className="p-1 text-slate-400 hover:text-slate-900 disabled:opacity-20 cursor-pointer"
              title="Move up"
            >
              <ArrowUp className="w-3 h-3" />
            </button>
            <button
              onClick={() => handleMoveTypeOrder(t._id || t.id, "down")}
              disabled={idx === types.length - 1}
              className="p-1 text-slate-400 hover:text-slate-900 disabled:opacity-20 cursor-pointer"
              title="Move down"
            >
              <ArrowDown className="w-3 h-3" />
            </button>
          </div>
        </div>
      ),
    },
    {
      key: "actions",
      label: "Actions",
      className: "text-right",
      render: (t) => (
        <div className="flex items-center justify-end gap-1.5">
          <button
            onClick={() => {
              setEditingType(t);
              setTypeName(t.name);
            }}
            className="p-2 rounded-xl text-slate-500 hover:text-amber-600 hover:bg-amber-50 transition-colors cursor-pointer"
            title="Edit type name"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={() => setTypeToDelete(t)}
            className="p-2 rounded-xl text-rose-500 hover:text-rose-700 hover:bg-rose-50 transition-colors cursor-pointer"
            title="Delete cab type"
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
        title="Cab Fleet & Rentals"
        subtitle="Full administrative control: configure vehicle tiers, rates, photos, and categories."
        actions={
          <div className="flex items-center gap-2">
            <button
              onClick={fetchData}
              className="p-2.5 rounded-2xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 shadow-xs cursor-pointer"
              title="Refresh list"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <Link
              href="/ytc-admin/cabs/new"
              className="btn-gold inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-black shadow-md shadow-amber-500/20 hover:scale-102 transition-transform cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Cab</span>
            </Link>
            <button
              onClick={() => {
                setTypeName("");
                setIsAddTypeOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold shadow-xs cursor-pointer transition-colors"
            >
              <Plus className="w-3.5 h-3.5 text-amber-500" />
              <span>Add Cab Type</span>
            </button>
          </div>
        }
      />

      {/* Tabs Switcher */}
      <div className="flex items-center gap-2 border-b border-slate-200">
        <button
          onClick={() => setActiveTab("fleet")}
          className={`flex items-center gap-2 px-5 py-3 text-xs font-bold border-b-2 transition-all cursor-pointer ${
            activeTab === "fleet"
              ? "border-amber-500 text-amber-600"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          <Car className="w-4 h-4" />
          <span>Vehicles Fleet</span>
          <span className="px-2 py-0.5 rounded-full text-[10px] bg-slate-100 text-slate-700">
            {cabs.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab("types")}
          className={`flex items-center gap-2 px-5 py-3 text-xs font-bold border-b-2 transition-all cursor-pointer ${
            activeTab === "types"
              ? "border-amber-500 text-amber-600"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Vehicle Types &amp; Categories</span>
          <span className="px-2 py-0.5 rounded-full text-[10px] bg-slate-100 text-slate-700">
            {types.length}
          </span>
        </button>
      </div>

      {activeTab === "fleet" && (
        <div className="space-y-4">
          {/* Filter and Search Bar */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by vehicle name, type, or seats..."
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none cursor-pointer"
              >
                <option value="all">All Vehicle Types</option>
                {availableTypeOptions.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>

              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none cursor-pointer"
              >
                <option value="all">All Statuses</option>
                <option value="live">Live Only</option>
                <option value="draft">Draft / Unlisted Only</option>
              </select>
            </div>
          </div>

          {/* Cabs Data Table */}
          <DataTable
            columns={cabColumns}
            data={filteredCabs}
            loading={loading}
            emptyTitle="No vehicles found in fleet"
            emptyDescription="Add a new cab or change your search filter."
          />
        </div>
      )}

      {activeTab === "types" && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200/70 text-xs text-amber-900 flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Dynamic Vehicle Types</p>
              <p className="text-amber-800/80 mt-0.5">
                Types added here dynamically populate the cab creation form and the public fleet filters. A cab type cannot be deleted if any active vehicles are assigned to it.
              </p>
            </div>
          </div>

          <DataTable
            columns={typeColumns}
            data={types}
            loading={loading}
            emptyTitle="No cab types defined"
            emptyDescription="Create your first vehicle category like Sedan, SUV, or Tempo Traveller."
          />
        </div>
      )}

      {/* Delete / Unlist Cab Confirmation Dialog */}
      <ConfirmDialog
        isOpen={Boolean(cabToDelete)}
        title={isPermanentDelete ? "Permanently Delete Vehicle?" : "Unlist Vehicle (Move to Draft)?"}
        message={
          isPermanentDelete
            ? `Are you sure you want to PERMANENTLY delete "${cabToDelete?.name}"? All details will be completely wiped from the database and cannot be recovered.`
            : `Are you sure you want to unlist "${cabToDelete?.name}"? It will be saved as Draft and hidden from the public website, but kept safely in your admin list.`
        }
        confirmText={isPermanentDelete ? "Delete Permanently" : "Move to Draft"}
        confirmVariant={isPermanentDelete ? "danger" : "warning"}
        loading={deleting}
        onCancel={() => setCabToDelete(null)}
        onConfirm={handleDeleteCab}
      />

      {/* Delete Cab Type Confirmation Dialog */}
      <ConfirmDialog
        isOpen={Boolean(typeToDelete)}
        title="Remove Cab Type?"
        message={
          (typeToDelete?.usageCount || 0) > 0
            ? `Cannot delete "${typeToDelete?.name}" because it is currently used by ${typeToDelete?.usageCount} vehicle(s). Please reassign those vehicles first, or deactivate this type instead.`
            : `Are you sure you want to remove cab type "${typeToDelete?.name}"? This action cannot be undone.`
        }
        confirmText={
          (typeToDelete?.usageCount || 0) > 0 ? "Understood" : "Delete Type"
        }
        confirmVariant={(typeToDelete?.usageCount || 0) > 0 ? "default" : "danger"}
        onCancel={() => setTypeToDelete(null)}
        onConfirm={
          (typeToDelete?.usageCount || 0) > 0
            ? () => setTypeToDelete(null)
            : handleDeleteType
        }
      />

      {/* Add / Edit Cab Type Modal */}
      {(isAddTypeOpen || Boolean(editingType)) && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-md w-full overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-amber-500/15 text-amber-700 border border-amber-300/40 flex items-center justify-center">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-black text-base text-slate-900">
                    {editingType ? "Edit Cab Type" : "Add New Cab Type"}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Vehicle category for fleet organization
                  </p>
                </div>
              </div>
            </div>

            <form onSubmit={handleSaveType} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Category Name *
                </label>
                <input
                  type="text"
                  required
                  value={typeName}
                  onChange={(e) => setTypeName(e.target.value)}
                  placeholder="e.g. Luxury Sedan, 7-Seater MUV"
                  className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-200 text-xs font-bold focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    setIsAddTypeOpen(false);
                    setEditingType(null);
                    setTypeName("");
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingType}
                  className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs tracking-tight transition-all shadow-xs cursor-pointer disabled:opacity-50"
                >
                  {savingType ? "Saving..." : editingType ? "Update Type" : "Create Type"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
