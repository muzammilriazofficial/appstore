"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { SkeletonDetail } from "@/components/Skeleton";
import { useToast } from "@/components/Toast";

interface AppDetail {
  id: string;
  name: string;
  slug: string;
  description: string;
  longDescription: string | null;
  icon: string | null;
  category: string;
  rating: number;
  installs: number;
  screenshots: string | null;
  fileUrl: string | null;
  fileSize: number;
  version: string;
  website: string | null;
  price: number;
  developer: string | null;
  userId: string;
  status: string;
  createdAt: string;
}

interface ReviewItem {
  id: string;
  rating: number;
  comment: string | null;
  createdAt: string;
  user: { name: string | null; email: string };
}

export default function BrowseAppDetailPage() {
  const params = useParams();
  const supabase = createClient();
  const { toast } = useToast();
  const [app, setApp] = useState<AppDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [installing, setInstalling] = useState(false);
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [userReview, setUserReview] = useState({ rating: 5, comment: "" });
  const [submittingReview, setSubmittingReview] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) setUserId(user.id);
    });
    fetch(`/api/apps/${params.id}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.error || data.status !== "approved") setApp(null);
        else setApp(data);
        setLoading(false);
      });
    fetch(`/api/apps/${params.id}/reviews`)
      .then((r) => r.json())
      .then(setReviews);
  }, []);

  async function handleInstall() {
    if (!app?.fileUrl) return;
    setInstalling(true);
    fetch(`/api/apps/${app.id}/install`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId }),
    }).catch(() => {});
    window.open(app.fileUrl, "_blank");
    setApp((prev) => prev ? { ...prev, installs: prev.installs + 1 } : prev);
    setTimeout(() => setInstalling(false), 2000);
  }

  async function handleReviewSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!userId) { toast("Please sign in to leave a review", "error"); return; }
    setSubmittingReview(true);
    const res = await fetch(`/api/apps/${params.id}/reviews`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, rating: userReview.rating, comment: userReview.comment }),
    });
    if (res.ok) {
      const review = await res.json();
      setReviews((prev) => [review, ...prev]);
      setUserReview({ rating: 5, comment: "" });
      toast("Review submitted!", "success");
    } else {
      const err = await res.json();
      toast(err.error || "Failed to submit review", "error");
    }
    setSubmittingReview(false);
  }

  const screenshotList = app?.screenshots?.split(",").filter(Boolean) || [];

  if (loading) return <SkeletonDetail />;

  if (!app) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-10">
        <div className="rounded-2xl border border-border bg-surface p-16 text-center">
          <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-red-50">
            <svg className="size-7 text-red-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10" /><path d="M16 16s-1.5-2-4-2-4 2-4 2" /><line x1="9" y1="9" x2="9.01" y2="9" /><line x1="15" y1="9" x2="15.01" y2="9" /></svg>
          </div>
          <h2 className="mt-4 text-lg font-semibold text-text-primary">App Not Found</h2>
          <p className="mt-1 text-sm text-text-tertiary">This app may have been removed or is not yet approved.</p>
          <Link href="/browse" className="mt-6 inline-flex items-center gap-1.5 rounded-xl bg-primary-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-700">
            <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5" /><polyline points="12 19 5 12 12 5" /></svg>
            Browse Apps
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <Link href="/browse" className="inline-flex items-center gap-1 text-sm text-text-tertiary transition-colors hover:text-text-primary">
        <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5" /><polyline points="12 19 5 12 12 5" /></svg>
        Browse all apps
      </Link>

      <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-start">
        <div className="flex size-24 shrink-0 items-center justify-center rounded-2xl bg-primary-100 text-4xl font-bold text-primary-700 shadow-lg shadow-primary-100/50">
          {app.name.charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0 flex-1">
          <h1 className="text-3xl font-bold text-text-primary">{app.name}</h1>
          <Link href={`/developers/${app.userId}`} className="mt-1 text-text-tertiary transition-colors hover:text-primary-600">
            {app.developer || "Unknown Developer"}
          </Link>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
            <span className="rounded-full bg-primary-50 px-3 py-1 font-medium text-primary-700">{app.category}</span>
            <span className="flex items-center gap-1.5 text-text-tertiary">
              <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
              {app.installs.toLocaleString()} installs
            </span>
            {app.rating > 0 && (
              <span className="flex items-center gap-1 text-amber-500">
                <svg className="size-4 fill-current" viewBox="0 0 24 24" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
                {app.rating}
              </span>
            )}
            {app.fileSize > 0 && (
              <span className="text-text-tertiary">
                {app.fileSize > 1024 * 1024
                  ? `${(app.fileSize / 1024 / 1024).toFixed(1)} MB`
                  : `${(app.fileSize / 1024).toFixed(0)} KB`}
              </span>
            )}
            <span className="text-text-tertiary">v{app.version || "1.0.0"}</span>
          </div>
        </div>
      </div>

      {screenshotList.length > 0 && (
        <div className="mt-8">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-text-tertiary">Screenshots</h2>
          <div className="mt-3 flex gap-3 overflow-x-auto pb-2">
            {screenshotList.map((url, i) => (
              <button
                key={i}
                onClick={() => setLightbox(url)}
                className="cursor-pointer shrink-0 overflow-hidden rounded-xl border border-border transition-all hover:shadow-md"
              >
                <img
                  src={url}
                  alt={`${app.name} screenshot ${i + 1}`}
                  className="h-48 w-auto object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      )}

      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={() => setLightbox(null)}
        >
          <img src={lightbox} alt="Screenshot" className="max-h-[90vh] max-w-full rounded-2xl shadow-2xl" />
        </div>
      )}

      <div className="mt-8 rounded-2xl border border-border bg-surface p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-text-tertiary">Description</h2>
        <p className="mt-3 text-text-secondary leading-relaxed">
          {app.longDescription || app.description}
        </p>
        {app.website && (
          <a
            href={app.website}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary-600 transition-colors hover:text-primary-700"
          >
            Visit Website
            <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7" /><path d="M7 7h10v10" /></svg>
          </a>
        )}
      </div>

      {app.fileUrl && (
        <div className="mt-8 rounded-2xl border border-border bg-gradient-to-br from-primary-50 to-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-text-primary">Ready to Install</h2>
              <p className="mt-0.5 text-sm text-text-tertiary">Download the APK directly to your device</p>
            </div>
            <button
              onClick={handleInstall}
              disabled={installing}
              className="cursor-pointer rounded-xl bg-primary-600 px-8 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-primary-700 hover:shadow-md active:scale-[0.97] disabled:opacity-60"
            >
              {installing ? (
                <span className="flex items-center gap-2">
                  <svg className="size-4 animate-spin" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="31.4 31.4" strokeLinecap="round" /></svg>
                  Starting...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
                  Download APK
                </span>
              )}
            </button>
          </div>
        </div>
      )}

      <div className="mt-8">
        <h2 className="text-lg font-semibold text-text-primary">
          Reviews ({reviews.length})
        </h2>

        {userId && (
          <form onSubmit={handleReviewSubmit} className="mt-4 rounded-xl border border-border bg-surface p-4">
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setUserReview((prev) => ({ ...prev, rating: star }))}
                  className={`cursor-pointer text-xl transition-colors ${
                    star <= userReview.rating ? "text-amber-400" : "text-gray-200"
                  }`}
                >
                  <svg className="size-6 fill-current" viewBox="0 0 24 24" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
                </button>
              ))}
            </div>
            <textarea
              value={userReview.comment}
              onChange={(e) => setUserReview((prev) => ({ ...prev, comment: e.target.value }))}
              placeholder="Share your thoughts (optional)"
              rows={3}
              className="mt-3 w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm text-text-primary outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
            />
            <button
              type="submit"
              disabled={submittingReview}
              className="mt-3 cursor-pointer rounded-lg bg-primary-600 px-5 py-2 text-sm font-medium text-white shadow-sm transition-all hover:bg-primary-700 disabled:opacity-50"
            >
              {submittingReview ? "Submitting..." : "Submit Review"}
            </button>
          </form>
        )}

        <div className="mt-4 space-y-3">
          {reviews.length === 0 && (
            <p className="py-6 text-center text-sm text-text-tertiary">No reviews yet.</p>
          )}
          {reviews.map((review) => (
            <div key={review.id} className="rounded-xl border border-border bg-surface p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-text-primary">
                  {review.user.name || review.user.email.split("@")[0]}
                </span>
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg
                      key={star}
                      className={`size-3.5 ${star <= review.rating ? "text-amber-400" : "text-gray-200"}`}
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      stroke="none"
                    >
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  ))}
                </div>
              </div>
              {review.comment && (
                <p className="mt-2 text-sm text-text-secondary">{review.comment}</p>
              )}
              <p className="mt-1.5 text-xs text-text-tertiary">
                {new Date(review.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
