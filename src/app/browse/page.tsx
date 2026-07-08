"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SkeletonCard } from "@/components/Skeleton";

interface AppItem {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string | null;
  category: string;
  installs: number;
  fileSize: number;
  fileUrl: string | null;
  developer: string | null;
  rating: number;
}

const CATEGORIES = [
  { id: "", label: "All Categories" },
  { id: "productivity", label: "Productivity" },
  { id: "entertainment", label: "Entertainment" },
  { id: "education", label: "Education" },
  { id: "utilities", label: "Utilities" },
];

export default function BrowsePage() {
  const [apps, setApps] = useState<AppItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("newest");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (sort) params.set("sort", sort);
    if (category) params.set("category", category);
    params.set("page", String(page));
    params.set("limit", "12");

    fetch(`/api/apps/browse?${params}`)
      .then((r) => r.json())
      .then((data) => {
        setApps(data.apps || []);
        setTotal(data.total || 0);
        setTotalPages(data.totalPages || 1);
        setLoading(false);
      });
  }, [q, sort, category, page]);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    setPage(1);
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (sort) params.set("sort", sort);
    if (category) params.set("category", category);
    params.set("page", "1");
    params.set("limit", "12");
    setLoading(true);
    fetch(`/api/apps/browse?${params}`)
      .then((r) => r.json())
      .then((data) => {
        setApps(data.apps || []);
        setTotal(data.total || 0);
        setTotalPages(data.totalPages || 1);
        setLoading(false);
      });
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Browse Apps</h1>
          <p className="mt-1 text-text-tertiary">Community-submitted mobile apps</p>
        </div>
      </div>

      <div className="mb-6 flex flex-col gap-4 sm:flex-row">
        <form onSubmit={handleSearch} className="flex flex-1 gap-2">
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search apps..."
            className="flex-1 rounded-xl border border-border bg-white px-4 py-2.5 text-sm text-text-primary outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
          />
          <button
            type="submit"
            className="cursor-pointer rounded-xl bg-primary-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:bg-primary-700"
          >
            <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
          </button>
        </form>
        <div className="flex gap-2">
          <select
            value={category}
            onChange={(e) => { setCategory(e.target.value); setPage(1); }}
            className="rounded-xl border border-border bg-white px-4 py-2.5 text-sm text-text-primary outline-none focus:border-primary-400"
          >
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>{c.label}</option>
            ))}
          </select>
          <select
            value={sort}
            onChange={(e) => { setSort(e.target.value); setPage(1); }}
            className="rounded-xl border border-border bg-white px-4 py-2.5 text-sm text-text-primary outline-none focus:border-primary-400"
          >
            <option value="newest">Newest</option>
            <option value="popular">Most Popular</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : apps.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-border bg-surface p-16 text-center">
          <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-primary-50">
            <svg className="size-7 text-primary-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" /></svg>
          </div>
          <h3 className="mt-4 text-base font-semibold text-text-primary">No apps found</h3>
          <p className="mt-1 text-sm text-text-tertiary">
            {q ? `No results for "${q}". Try different keywords.` : "No apps available yet."}
          </p>
          {!q && (
            <Link href="/dashboard/submit" className="mt-6 inline-flex items-center gap-1.5 rounded-xl bg-primary-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-700">
              Submit your first app
            </Link>
          )}
        </div>
      ) : (
        <>
          <p className="mb-4 text-xs text-text-tertiary">{total} {total === 1 ? "app" : "apps"} found</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {apps.map((app) => (
              <div
                key={app.id}
                className="group rounded-xl border border-border bg-surface p-4 transition-all hover:shadow-md hover:-translate-y-0.5"
              >
                <Link href={`/browse/${app.id}`} className="block">
                  <div className="flex items-start gap-3">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary-100 text-lg font-bold text-primary-700">
                      {app.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate font-semibold text-text-primary group-hover:text-primary-600">
                        {app.name}
                      </h3>
                      <p className="mt-0.5 text-xs text-text-tertiary">
                        {app.developer || "Unknown"}
                      </p>
                      <p className="mt-1 line-clamp-2 text-sm text-text-secondary">
                        {app.description}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-3 text-xs text-text-tertiary">
                    <span className="rounded-full bg-primary-50 px-2 py-0.5 font-medium text-primary-700">
                      {app.category}
                    </span>
                    {app.fileSize > 0 && (
                      <span>
                        {app.fileSize > 1024 * 1024
                          ? `${(app.fileSize / 1024 / 1024).toFixed(1)} MB`
                          : `${(app.fileSize / 1024).toFixed(0)} KB`}
                      </span>
                    )}
                    {app.installs > 0 && <span>{app.installs.toLocaleString()} installs</span>}
                  </div>
                </Link>
                {app.fileUrl && (
                  <a
                    href={app.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-700"
                  >
                    <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
                    Download APK
                  </a>
                )}
              </div>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="mt-8 flex items-center justify-center gap-2">
              <button
                onClick={() => setPage(Math.max(1, page - 1))}
                disabled={page <= 1}
                className="cursor-pointer rounded-lg border border-border px-4 py-2 text-sm font-medium text-text-secondary transition-all hover:bg-surface-tertiary disabled:opacity-40"
              >
                Previous
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`cursor-pointer rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                    p === page
                      ? "bg-primary-600 text-white shadow-sm"
                      : "border border-border text-text-secondary hover:bg-surface-tertiary"
                  }`}
                >
                  {p}
                </button>
              ))}
              <button
                onClick={() => setPage(Math.min(totalPages, page + 1))}
                disabled={page >= totalPages}
                className="cursor-pointer rounded-lg border border-border px-4 py-2 text-sm font-medium text-text-secondary transition-all hover:bg-surface-tertiary disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </main>
  );
}
