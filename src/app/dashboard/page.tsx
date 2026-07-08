"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import type { AppSubmission } from "@prisma/client";
import { SkeletonDashboard } from "@/components/Skeleton";

export default function DashboardPage() {
  const [apps, setApps] = useState<AppSubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) { router.push("/login"); return; }
      setUser(user);
      fetch("/api/apps").then(r => r.json()).then(data => {
        setApps(Array.isArray(data) ? data : []);
        setLoading(false);
      });
    });
  }, []);

  async function handleDelete(id: string) {
    if (!confirm("Delete this app submission?")) return;
    await fetch(`/api/apps/${id}`, { method: "DELETE" });
    setApps(apps.filter(a => a.id !== id));
  }

  const statusConfig: Record<string, { color: string; label: string }> = {
    draft: { color: "bg-gray-100 text-gray-700", label: "Draft" },
    pending: { color: "bg-yellow-100 text-yellow-700", label: "Pending Review" },
    approved: { color: "bg-green-100 text-green-700", label: "Approved" },
    rejected: { color: "bg-red-100 text-red-700", label: "Rejected" },
  };

  if (!user) return null;

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Developer Dashboard</h1>
          <p className="mt-1 text-sm text-text-tertiary">Manage your app submissions</p>
        </div>
        <Link
          href="/dashboard/submit"
          className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:bg-primary-700 hover:shadow-md active:scale-[0.97]"
        >
          <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
          Submit New App
        </Link>
      </div>

      {loading ? (
        <SkeletonDashboard />
      ) : apps.length === 0 ? (
        <div className="rounded-2xl border border-border bg-surface p-16 text-center">
          <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-primary-50">
            <svg className="size-7 text-primary-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" /></svg>
          </div>
          <h3 className="mt-4 text-base font-semibold text-text-primary">No apps yet</h3>
          <p className="mt-1 text-sm text-text-tertiary">You haven&apos;t submitted any apps to the store.</p>
          <Link
            href="/dashboard/submit"
            className="mt-6 inline-flex items-center gap-1.5 rounded-xl bg-primary-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-700"
          >
            Submit your first app
          </Link>
        </div>
      ) : (
        <>
          <div className="mb-4 flex items-center gap-2 text-xs text-text-tertiary">
            <span>{apps.length} {apps.length === 1 ? "app" : "apps"} total</span>
            <span className="size-1 rounded-full bg-border" />
            <span>{apps.filter(a => a.status === "approved").length} approved</span>
            <span className="size-1 rounded-full bg-border" />
            <span>{apps.filter(a => a.status === "pending").length} pending</span>
          </div>
          <div className="space-y-3">
            {apps.map((app, i) => {
              const status = statusConfig[app.status] || statusConfig.draft;
              return (
                <div
                  key={app.id}
                  className="animate-fade-in flex items-center gap-4 rounded-xl border border-border bg-surface p-4 transition-all hover:shadow-sm"
                  style={{ animationDelay: `${i * 50}ms` }}
                >
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary-100 text-lg font-bold text-primary-700 shadow-sm">
                    {app.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-text-primary">{app.name}</p>
                    <p className="truncate text-xs text-text-tertiary">{app.slug}</p>
                  </div>
                  <span className={`hidden rounded-full px-3 py-1 text-xs font-medium sm:inline-block ${status.color}`}>
                    {status.label}
                  </span>
                  <div className="flex items-center gap-1">
                    <Link
                      href={`/dashboard/apps/${app.id}/edit`}
                      className="rounded-lg px-3 py-1.5 text-sm font-medium text-text-secondary transition-colors hover:bg-surface-tertiary hover:text-text-primary"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(app.id)}
                      className="cursor-pointer rounded-lg px-3 py-1.5 text-sm font-medium text-red-400 transition-colors hover:bg-red-50 hover:text-red-600"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </main>
  );
}
