"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  Users,
  UserPlus,
  Shield,
  ShieldCheck,
  ShieldAlert,
  Trash2,
  Edit2,
  CheckCircle2,
  XCircle,
  KeyRound,
  Mail,
  User,
  Clock,
  AlertTriangle,
  Lock,
} from "lucide-react";
import { PageHeader, DataTable, ConfirmDialog, useToast } from "../components";
import { userService, authService } from "@/lib/adminService";

export default function AdminUsersPage() {
  const toast = useToast();
  const [users, setUsers] = useState([]);
  const [currentAdmin, setCurrentAdmin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  // Add User Modal
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [addForm, setAddForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "staff",
  });
  const [creating, setCreating] = useState(false);

  // Edit User Modal
  const [editingUser, setEditingUser] = useState(null);
  const [editForm, setEditForm] = useState({
    name: "",
    role: "staff",
    isActive: true,
    password: "",
  });
  const [updating, setUpdating] = useState(false);

  // Delete User Dialog
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const [userRes, meRes] = await Promise.all([
        userService.getAll(),
        authService.getMe().catch(() => null),
      ]);

      if (userRes?.success) {
        setUsers(userRes.data?.users || []);
      }
      if (meRes?.success) {
        setCurrentAdmin(meRes.data?.admin || null);
      }
    } catch {
      toast.error("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!addForm.name || !addForm.email || !addForm.password) {
      toast.error("Please fill in all required fields");
      return;
    }
    if (addForm.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    try {
      setCreating(true);
      const res = await userService.create(addForm);
      if (res.success) {
        toast.success(`User ${addForm.name} created successfully`);
        setIsAddOpen(false);
        setAddForm({ name: "", email: "", password: "", role: "staff" });
        fetchUsers();
      } else {
        toast.error(res.message || "Failed to create user");
      }
    } catch {
      toast.error("An error occurred creating user");
    } finally {
      setCreating(false);
    }
  };

  const handleOpenEdit = (user) => {
    setEditingUser(user);
    setEditForm({
      name: user.name || "",
      role: user.role || "staff",
      isActive: user.isActive !== false,
      password: "",
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!editingUser) return;
    const userId = editingUser._id || editingUser.id;

    try {
      setUpdating(true);
      const payload = {
        name: editForm.name,
        role: editForm.role,
        isActive: editForm.isActive,
      };
      if (editForm.password && editForm.password.trim().length >= 6) {
        payload.password = editForm.password.trim();
      }

      const res = await userService.update(userId, payload);
      if (res.success) {
        toast.success("User updated successfully");
        setEditingUser(null);
        fetchUsers();
      } else {
        toast.error(res.message || "Failed to update user");
      }
    } catch {
      toast.error("An error occurred updating user");
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (!toDelete) return;
    const deleteId = toDelete._id || toDelete.id;

    try {
      setDeleting(true);
      const res = await userService.delete(deleteId);
      if (res.success) {
        toast.success("User account deleted");
        setUsers((prev) => prev.filter((u) => (u._id || u.id) !== deleteId));
        setToDelete(null);
      } else {
        toast.error(res.message || "Failed to delete user");
      }
    } catch {
      toast.error("Error deleting user");
    } finally {
      setDeleting(false);
    }
  };

  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      const q = search.toLowerCase();
      return (
        u.name?.toLowerCase().includes(q) ||
        u.email?.toLowerCase().includes(q) ||
        u.role?.toLowerCase().includes(q)
      );
    });
  }, [users, search]);

  const isStaff = currentAdmin?.role === "staff";

  // Permission Guard for staff
  if (!loading && isStaff) {
    return (
      <div className="p-8 max-w-4xl mx-auto">
        <div className="bg-amber-500/10 border border-amber-300 rounded-3xl p-8 text-center space-y-4">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-500/20 text-amber-700 flex items-center justify-center">
            <Lock className="w-7 h-7" />
          </div>
          <h2 className="text-xl font-heading font-black text-slate-900">
            Admin Privileges Required
          </h2>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            User management is restricted to Super Administrators. As a staff member,
            you have full access to manage leads, bookings, and content, but cannot
            modify system accounts.
          </p>
        </div>
      </div>
    );
  }

  const columns = [
    {
      header: "User Details",
      render: (u) => {
        const isCurrent =
          (currentAdmin?._id && (u._id === currentAdmin._id || u.id === currentAdmin._id)) ||
          u.email === currentAdmin?.email;

        return (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/15 border border-amber-300/40 text-amber-800 flex items-center justify-center font-black text-sm shrink-0">
              {u.name?.[0]?.toUpperCase() || "U"}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-900 text-sm">{u.name}</span>
                {isCurrent && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-slate-900 text-amber-400">
                    You
                  </span>
                )}
              </div>
              <span className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                <Mail className="w-3 h-3 text-slate-400" />
                {u.email}
              </span>
            </div>
          </div>
        );
      },
    },
    {
      header: "Role & Permissions",
      render: (u) => {
        const isAdmin = u.role === "admin";
        return (
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider border ${
                isAdmin
                  ? "bg-amber-100 text-amber-900 border-amber-300"
                  : "bg-blue-50 text-blue-700 border-blue-200"
              }`}
            >
              {isAdmin ? (
                <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
              ) : (
                <Shield className="w-3.5 h-3.5 text-blue-500" />
              )}
              {isAdmin ? "Admin" : "Staff"}
            </span>
          </div>
        );
      },
    },
    {
      header: "Status",
      render: (u) => {
        const active = u.isActive !== false;
        return (
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
              active
                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                : "bg-rose-50 text-rose-700 border border-rose-200"
            }`}
          >
            {active ? (
              <>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Active
              </>
            ) : (
              <>
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                Suspended
              </>
            )}
          </span>
        );
      },
    },
    {
      header: "Created",
      render: (u) => (
        <span className="text-xs text-slate-500 flex items-center gap-1">
          <Clock className="w-3.5 h-3.5 text-slate-400" />
          {u.createdAt
            ? new Date(u.createdAt).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })
            : "Initial Setup"}
        </span>
      ),
    },
    {
      header: "Actions",
      className: "text-right",
      render: (u) => {
        const isCurrent =
          (currentAdmin?._id && (u._id === currentAdmin._id || u.id === currentAdmin._id)) ||
          u.email === currentAdmin?.email;

        return (
          <div className="flex items-center justify-end gap-2">
            <button
              onClick={() => handleOpenEdit(u)}
              className="p-2 rounded-xl text-slate-600 hover:text-slate-950 hover:bg-slate-100 transition-colors"
              title="Edit Role or Status"
            >
              <Edit2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setToDelete(u)}
              disabled={isCurrent}
              className={`p-2 rounded-xl transition-colors ${
                isCurrent
                  ? "text-slate-300 cursor-not-allowed"
                  : "text-rose-500 hover:bg-rose-50 hover:text-rose-700"
              }`}
              title={isCurrent ? "You cannot delete your own account" : "Delete user"}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        );
      },
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Admin Users & Roles"
        subtitle="Manage administrator and staff accounts with role-based access control."
        breadcrumbs={[
          { label: "Dashboard", href: "/ytc-admin" },
          { label: "Admin Users" },
        ]}
        actions={
          <button
            onClick={() => setIsAddOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs tracking-tight shadow-sm shadow-amber-500/20 transition-all cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            Add New User
          </button>
        }
      />

      {/* Info Card on Roles */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-2xl bg-amber-500/5 border border-amber-300/40 flex items-start gap-3">
          <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-700 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div className="text-xs">
            <h4 className="font-bold text-slate-900">Administrator Role</h4>
            <p className="text-slate-600 mt-0.5 leading-relaxed">
              Full control over website settings, hero section, user management, and
              permanent data deletion.
            </p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-blue-50/50 border border-blue-200/60 flex items-start gap-3">
          <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
            <Shield className="w-4 h-4" />
          </div>
          <div className="text-xs">
            <h4 className="font-bold text-slate-900">Staff Role</h4>
            <p className="text-slate-600 mt-0.5 leading-relaxed">
              Operational access: lead management, tour packages, destinations, reviews,
              and cabs fleet without destructive deletion rights.
            </p>
          </div>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={filteredUsers}
        loading={loading}
        searchPlaceholder="Search by name, email or role..."
        searchValue={search}
        onSearchChange={setSearch}
        emptyTitle="No team members found"
        emptyDescription="Create your first staff or admin user to share dashboard management."
      />

      {/* Add User Modal */}
      {isAddOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-md w-full overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-amber-500/15 text-amber-700 border border-amber-300/40 flex items-center justify-center">
                  <UserPlus className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-black text-base text-slate-900">
                    Add Team Member
                  </h3>
                  <p className="text-xs text-slate-500">
                    Create credentials for admin or staff access
                  </p>
                </div>
              </div>
            </div>

            <form onSubmit={handleCreate} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={addForm.name}
                    onChange={(e) => setAddForm({ ...addForm, name: e.target.value })}
                    placeholder="e.g. Ramesh Kumar"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-2xl border border-slate-200 text-xs font-semibold focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-500/20"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={addForm.email}
                    onChange={(e) => setAddForm({ ...addForm, email: e.target.value })}
                    placeholder="staff@yougotravel.com"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-2xl border border-slate-200 text-xs font-semibold focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-500/20"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={addForm.password}
                    onChange={(e) => setAddForm({ ...addForm, password: e.target.value })}
                    placeholder="Min. 6 characters"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-2xl border border-slate-200 text-xs font-semibold focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-500/20"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Role & Access Level
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <label
                    className={`flex items-center gap-2 p-3 rounded-2xl border text-xs font-bold cursor-pointer transition-all ${
                      addForm.role === "staff"
                        ? "border-amber-500 bg-amber-500/10 text-slate-900"
                        : "border-slate-200 hover:bg-slate-50 text-slate-600"
                    }`}
                  >
                    <input
                      type="radio"
                      name="role"
                      value="staff"
                      checked={addForm.role === "staff"}
                      onChange={(e) => setAddForm({ ...addForm, role: e.target.value })}
                      className="sr-only"
                    />
                    <Shield className="w-4 h-4 text-blue-500 shrink-0" />
                    <div>
                      <span>Staff</span>
                      <p className="text-[10px] font-normal text-slate-500">
                        Operational tasks
                      </p>
                    </div>
                  </label>

                  <label
                    className={`flex items-center gap-2 p-3 rounded-2xl border text-xs font-bold cursor-pointer transition-all ${
                      addForm.role === "admin"
                        ? "border-amber-500 bg-amber-500/10 text-slate-900"
                        : "border-slate-200 hover:bg-slate-50 text-slate-600"
                    }`}
                  >
                    <input
                      type="radio"
                      name="role"
                      value="admin"
                      checked={addForm.role === "admin"}
                      onChange={(e) => setAddForm({ ...addForm, role: e.target.value })}
                      className="sr-only"
                    />
                    <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0" />
                    <div>
                      <span>Admin</span>
                      <p className="text-[10px] font-normal text-slate-500">
                        Full control
                      </p>
                    </div>
                  </label>
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAddOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={creating}
                  className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs tracking-tight transition-all shadow-xs cursor-pointer disabled:opacity-50"
                >
                  {creating ? "Creating..." : "Create Account"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit User Modal */}
      {editingUser && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-md w-full overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-amber-500/15 text-amber-700 border border-amber-300/40 flex items-center justify-center">
                  <Edit2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-black text-base text-slate-900">
                    Edit User
                  </h3>
                  <p className="text-xs text-slate-500">{editingUser.email}</p>
                </div>
              </div>
            </div>

            <form onSubmit={handleUpdate} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-200 text-xs font-semibold focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Role
                </label>
                <select
                  value={editForm.role}
                  onChange={(e) => setEditForm({ ...editForm, role: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-200 text-xs font-semibold focus:outline-none focus:border-amber-400 bg-white"
                >
                  <option value="staff">Staff (Operational)</option>
                  <option value="admin">Administrator (Full Control)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Account Status
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editForm.isActive}
                    onChange={(e) =>
                      setEditForm({ ...editForm, isActive: e.target.checked })
                    }
                    className="w-4 h-4 text-amber-500 rounded border-slate-300 focus:ring-amber-500"
                  />
                  <span className="text-xs font-semibold text-slate-700">
                    Active (allow login)
                  </span>
                </label>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Reset Password (optional)
                </label>
                <input
                  type="password"
                  value={editForm.password}
                  onChange={(e) =>
                    setEditForm({ ...editForm, password: e.target.value })
                  }
                  placeholder="Leave blank to keep unchanged"
                  className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-200 text-xs font-semibold focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setEditingUser(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={updating}
                  className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs tracking-tight transition-all shadow-xs cursor-pointer disabled:opacity-50"
                >
                  {updating ? "Saving..." : "Update Account"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete User Confirm Dialog */}
      <ConfirmDialog
        isOpen={!!toDelete}
        title="Delete Team Member"
        message={`Are you sure you want to permanently delete the account for ${toDelete?.name} (${toDelete?.email})? This action cannot be undone.`}
        confirmText={deleting ? "Deleting..." : "Delete User"}
        confirmVariant="danger"
        onConfirm={handleDelete}
        onCancel={() => setToDelete(null)}
      />
    </div>
  );
}

