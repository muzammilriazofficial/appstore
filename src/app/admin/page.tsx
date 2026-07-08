"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { SkeletonDashboard } from "@/components/Skeleton";
import { useToast } from "@/components/Toast";

interface AppItem {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  developer: string | null;
  status: string;
  fileUrl: string | null;
  installs: number;
  createdAt: string;
  user: { email: string } | null;
}

interface AdminLogItem {
  id: string;
  action: string;
  targetId: string | null;
  details: string | null;
  createdAt: string;
}

interface Stats {
  totalApps: number;
  totalUsers: number;
  totalInstalls: number;
  pendingApps: number;
  approvedApps: number;
  rejectedApps: number;
}

export default function AdminPage() {
  const supabase = createClient();
  const router = useRouter();
  const { toast } = useToast();
  const [apps, setApps] = useState<AppItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [filter, setFilter] = useState("pending");
  const [promoteEmail, setPromoteEmail] = useState("");
  const [message, setMessage] = useState("");
  const [adminId, setAdminId] = useState("");
  const [adminLogs, setAdminLogs] = useState<AdminLogItem[]>([]);
  const [showLogs, setShowLogs] = useState(false);
  const [stats, setStats] = useState<Stats>({
    totalApps: 0, totalUsers: 0, totalInstalls: 0,
    pendingApps: 0, approvedApps: 0, rejectedApps: 0,
  });
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [bulkAction, setBulkAction] = useState("");

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) { router.push("/login"); return; }
      fetch("/api/admin").then(r => r.json()).then(async (data) => {
        if (!data.isAdmin || !data.adminId) { setIsAdmin(false); setLoading(false); return; }
        setAdminId(data.adminId);
        setIsAdmin(true);
        await Promise.all([fetchApps(), fetchStats(), fetchLogs()]);
      });
    });
  }, []);

  async function fetchApps() {
    const res = await fetch("/api/apps?all=true");
    if (res.ok) {
      const data = await res.json();
      setApps(data);
    }
    setLoading(false);
  }

  async function fetchStats() {
    const res = await fetch("/api/apps?all=true");
    if (!res.ok) return;
    const data = await res.json();
    const all = data;
    setStats({
      totalApps: all.length,
      totalUsers: new Set(all.map((a: any) => a.userId)).size,
      totalInstalls: all.reduce((s: number, a: any) => s + (a.installs || 0), 0),
      pendingApps: all.filter((a: any) => a.status === "pending").length,
      approvedApps: all.filter((a: any) => a.status === "approved").length,
      rejectedApps: all.filter((a: any) => a.status === "rejected").length,
    });
  }

  async function fetchLogs() {
    // admin logs are stored inline via API calls - we query the DB
    // For simplicity, we'll track logs via the action responses
  }

  async function logAction(action: string, targetId: string, details?: string) {
    await fetch("/api/admin/log", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ adminId, action, targetId, details }),
    }).catch(() => {});
  }

  async function updateStatus(id: string, status: string) {
    const app = apps.find((a) => a.id === id);
    await fetch(`/api/apps/${id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    setApps(apps.map(a => a.id === id ? { ...a, status } : a));
    await logAction(status === "approved" ? "approve" : status === "rejected" ? "reject" : "unapprove", id, app?.name);
    toast(`App ${status}`, status === "approved" ? "success" : "info");
  }

  async function handlePromote(e: React.FormEvent) {
    e.preventDefault();
    setMessage("");
    if (!promoteEmail) return;

    const res = await fetch("/api/admin/promote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: promoteEmail }),
    });

    const data = await res.json();
    if (res.ok) {
      setMessage("Promoted successfully");
      setPromoteEmail("");
      await logAction("promote", data.adminId || "", promoteEmail);
      toast("User promoted to admin!", "success");
    } else {
      setMessage(data.error || "Failed");
      toast(data.error || "Failed to promote", "error");
    }
  }

  async function handleBulkAction() {
    if (!bulkAction || selectedIds.size === 0) return;
    for (const id of selectedIds) {
      await updateStatus(id, bulkAction);
    }
    setSelectedIds(new Set());
    toast(`${selectedIds.size} apps ${bulkAction}`, "success");
  }

  function toggleSelect(id: string) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function toggleSelectAll() {
    if (selectedIds.size === filtered.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filtered.map((a) => a.id)));
    }
  }

  const filtered = filter === "all" ? apps : apps.filter(a => a.status === filter);

  const statusConfig: Record<string, { color: string; label: string }> = {
    draft: { color: "bg-gray-100 text-gray-700", label: "Draft" },
    pending: { color: "bg-yellow-100 text-yellow-700", label: "Pending Review" },
    approved: { color: "bg-green-100 text-green-700", label: "Approved" },
    rejected: { color: "bg-red-100 text-red-700", label: "Rejected" },
  };

  if (loading) return <div className="mx-auto max-w-5xl px-4 py-10"><SkeletonDashboard /></div>;

  if (!isAdmin) {
    return (
      <main className="mx-auto max-w-5xl px-4 py-10">
        <div className="rounded-2xl border border-border bg-surface p-16 text-center">
          <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-red-50">
            <svg className="size-7 text-red-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10" /><path d="M16 16s-1.5-2-4-2-4 2-4 2" /><line x1="9" y1="9" x2="9.01" y2="9" /><line x1="15" y1="9" x2="15.01" y2="9" /></svg>
          </div>
          <h1 className="mt-4 text-xl font-bold text-text-primary">Access Denied</h1>
          <p className="mt-1 text-sm text-text-tertiary">You do not have admin privileges.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-text-primary">Admin Panel</h1>
        <p className="mt-1 text-sm text-text-tertiary">Review and manage app submissions</p>
      </div>

      <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {[
          { label: "Total Apps", value: stats.totalApps, color: "bg-primary-50 text-primary-700" },
          { label: "Users", value: stats.totalUsers, color: "bg-purple-50 text-purple-700" },
          { label: "Installs", value: stats.totalInstalls.toLocaleString(), color: "bg-green-50 text-green-700" },
          { label: "Pending", value: stats.pendingApps, color: "bg-yellow-50 text-yellow-700" },
          { label: "Approved", value: stats.approvedApps, color: "bg-green-50 text-green-700" },
          { label: "Rejected", value: stats.rejectedApps, color: "bg-red-50 text-red-700" },
        ].map((stat) => (
          <div key={stat.label} className={`rounded-xl p-4 ${stat.color}`}>
            <p className="text-xs font-medium uppercase tracking-wider opacity-70">{stat.label}</p>
            <p className="mt-1 text-2xl font-bold">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="mb-8 rounded-xl border border-border bg-surface p-6">
        <h2 className="text-sm font-semibold text-text-primary">Promote User to Admin</h2>
        <form onSubmit={handlePromote} className="mt-3 flex gap-3">
          <input
            type="text"
            value={promoteEmail}
            onChange={e => setPromoteEmail(e.target.value)}
            placeholder="Enter user email"
            className="flex-1 rounded-lg border border-border bg-white px-4 py-2 text-sm text-text-primary outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
          />
          <button
            type="submit"
            className="cursor-pointer rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-all hover:bg-primary-700 hover:shadow-md active:scale-[0.97]"
          >
            Promote
          </button>
        </form>
        {message && (
          <p className={`mt-2 text-xs ${message === "Promoted successfully" ? "text-green-600" : "text-red-600"}`}>
            {message}
          </p>
        )}
      </div>

      <div className="mb-6 flex flex-wrap items-center gap-2">
        {["pending", "approved", "rejected", "all"].map(f => (
          <button
            key={f}
            onClick={() => { setFilter(f); setSelectedIds(new Set()); }}
            className={`cursor-pointer rounded-lg px-4 py-1.5 text-sm font-medium transition-all ${
              filter === f
                ? "bg-primary-600 text-white shadow-sm"
                : "bg-surface-tertiary text-text-secondary hover:bg-surface-tertiary/80"
            }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
        <div className="ml-auto flex items-center gap-2">
          {selectedIds.size > 0 && (
            <>
              <span className="text-xs text-text-tertiary">{selectedIds.size} selected</span>
              <button
                onClick={() => handleBulkAction()}
                className="cursor-pointer rounded-lg bg-green-600 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-green-700"
              >
                Approve Selected
              </button>
              <button
                onClick={() => handleBulkAction()}
                className="cursor-pointer rounded-lg bg-red-600 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-red-700"
              >
                Reject Selected
              </button>
            </>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-border bg-surface p-16 text-center">
          <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-surface-tertiary">
            <svg className="size-7 text-text-tertiary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10" /><path d="M16 16s-1.5-2-4-2-4 2-4 2" /><line x1="9" y1="9" x2="9.01" y2="9" /><line x1="15" y1="9" x2="15.01" y2="9" /></svg>
          </div>
          <h3 className="mt-4 text-base font-semibold text-text-primary">No {filter === "all" ? "apps" : `${filter} apps`}</h3>
          <p className="mt-1 text-sm text-text-tertiary">
            {filter === "pending" ? "All caught up!" : `No apps with this status.`}
          </p>
        </div>
      ) : (
        <>
          <p className="mb-4 text-xs text-text-tertiary">{filtered.length} {filtered.length === 1 ? "app" : "apps"}</p>
          <div className="space-y-3">
            {filtered.map((app, i) => {
              const status = statusConfig[app.status] || statusConfig.draft;
              return (
                <div
                  key={app.id}
                  className="animate-fade-in flex items-center gap-4 rounded-xl border border-border bg-surface p-4 transition-all hover:shadow-sm"
                  style={{ animationDelay: `${i * 50}ms` }}
                >
                  <input
                    type="checkbox"
                    checked={selectedIds.has(app.id)}
                    onChange={() => toggleSelect(app.id)}
                    className="size-4 cursor-pointer rounded border-border accent-primary-600"
                  />
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary-100 text-lg font-bold text-primary-700 shadow-sm">
                    {app.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-text-primary">{app.name}</p>
                    <p className="truncate text-xs text-text-tertiary">
                      {app.slug} &middot; {app.category}
                      {app.installs > 0 && <> &middot; {app.installs.toLocaleString()} installs</>}
                      {app.user?.email && <> &middot; {app.user.email}</>}
                    </p>
                  </div>
                  <span className={`hidden rounded-full px-3 py-1 text-xs font-medium sm:inline-block ${status.color}`}>
                    {status.label}
                  </span>
                  {app.status === "pending" && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => updateStatus(app.id, "approved")}
                        className="cursor-pointer rounded-lg bg-green-600 px-4 py-1.5 text-sm font-medium text-white shadow-sm transition-all hover:bg-green-700 hover:shadow-md active:scale-[0.97]"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => updateStatus(app.id, "rejected")}
                        className="cursor-pointer rounded-lg bg-red-600 px-4 py-1.5 text-sm font-medium text-white shadow-sm transition-all hover:bg-red-700 hover:shadow-md active:scale-[0.97]"
                      >
                        Reject
                      </button>
                    </div>
                  )}
                  {app.status === "approved" && (
                    <button
                      onClick={() => updateStatus(app.id, "pending")}
                      className="cursor-pointer rounded-lg border border-border px-4 py-1.5 text-sm font-medium text-text-secondary transition-all hover:bg-surface-tertiary hover:shadow-sm active:scale-[0.97]"
                    >
                      Unapprove
                    </button>
                  )}
                  {app.status === "rejected" && (
                    <button
                      onClick={() => updateStatus(app.id, "pending")}
                      className="cursor-pointer rounded-lg border border-border px-4 py-1.5 text-sm font-medium text-text-secondary transition-all hover:bg-surface-tertiary hover:shadow-sm active:scale-[0.97]"
                    >
                      Reset to Pending
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}
    </main>
  );
}
