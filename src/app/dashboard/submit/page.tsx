"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

const CATEGORIES = [
  { id: "productivity", label: "Productivity" },
  { id: "entertainment", label: "Entertainment" },
  { id: "education", label: "Education" },
  { id: "utilities", label: "Utilities" },
];

const MAX_FILE_SIZE = 500 * 1024 * 1024; // 500MB
const ALLOWED_TYPES = [
  "application/vnd.android.package-archive", // .apk
  "application/octet-stream", // fallback for .apk/.ipa
  "application/x-ios-app", // .ipa (may vary)
];

export default function SubmitAppPage() {
  const [form, setForm] = useState({
    name: "",
    slug: "",
    description: "",
    longDescription: "",
    icon: "",
    category: "productivity",
    screenshots: "",
    website: "",
    price: "0",
    developer: "",
    version: "1.0.0",
  });
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) router.push("/login");
    });
  }, []);

  function update(field: string, value: string) {
    setForm((prev) => {
      const next = { ...prev, [field]: value };
      if (field === "name" && prev.slug === slugify(prev.name)) {
        next.slug = slugify(value);
      }
      return next;
    });
  }

  function slugify(s: string) {
    return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!file) {
      setError("Please select an APK or IPA file");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("File size must be under 500MB");
      return;
    }

    setSubmitting(true);

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { router.push("/login"); return; }

    const ext = file.name.split(".").pop();
    const storagePath = `${user.id}/${form.slug}.${ext}`;

    const uploadForm = new FormData();
    uploadForm.append("file", file);
    uploadForm.append("path", storagePath);

    const uploadRes = await fetch("/api/upload", { method: "POST", body: uploadForm });
    if (!uploadRes.ok) {
      const err = await uploadRes.json();
      setError(err.error || "Upload failed");
      setSubmitting(false);
      return;
    }

    const { url: uploadedUrl, size: uploadedSize } = await uploadRes.json();

    const res = await fetch("/api/apps", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        version: form.version || "1.0.0",
        fileUrl: uploadedUrl,
        fileSize: uploadedSize,
      }),
    });

    if (res.ok) {
      router.push("/dashboard");
    } else {
      const data = await res.json();
      setError(data.error || "Something went wrong");
      setSubmitting(false);
    }
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <div className="mb-8">
        <Link href="/dashboard" className="inline-flex items-center gap-1 text-sm text-text-tertiary transition-colors hover:text-text-primary">
          <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5" /><polyline points="12 19 5 12 12 5" /></svg>
          Back to Dashboard
        </Link>
        <h1 className="mt-4 text-2xl font-bold text-text-primary">
          Submit New App
        </h1>
        <p className="mt-1 text-sm text-text-tertiary">Fill in the details and upload your APK or IPA file</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-text-primary">
            App Name *
          </label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            required
            className="mt-1 w-full rounded-xl border border-border bg-white px-4 py-2.5 text-sm text-text-primary outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-text-primary">
            Slug *
          </label>
          <input
            type="text"
            value={form.slug}
            onChange={(e) => update("slug", e.target.value)}
            required
            className="mt-1 w-full rounded-xl border border-border bg-white px-4 py-2.5 text-sm text-text-primary outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
          />
          <p className="mt-1 text-xs text-text-tertiary">
            URL-friendly identifier (e.g. &quot;my-awesome-app&quot;)
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-primary">
            Short Description *
          </label>
          <input
            type="text"
            value={form.description}
            onChange={(e) => update("description", e.target.value)}
            required
            className="mt-1 w-full rounded-xl border border-border bg-white px-4 py-2.5 text-sm text-text-primary outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-text-primary">
            Long Description
          </label>
          <textarea
            rows={5}
            value={form.longDescription}
            onChange={(e) => update("longDescription", e.target.value)}
            className="mt-1 w-full rounded-xl border border-border bg-white px-4 py-2.5 text-sm text-text-primary outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-text-primary">
            Category *
          </label>
          <select
            value={form.category}
            onChange={(e) => update("category", e.target.value)}
            required
            className="mt-1 w-full rounded-xl border border-border bg-white px-4 py-2.5 text-sm text-text-primary outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
          >
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-primary">
            App File (APK/IPA) *
          </label>
          <input
            type="file"
            accept=".apk,.ipa"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            required
            className="mt-1 w-full rounded-xl border border-border bg-white px-4 py-2.5 text-sm text-text-primary outline-none file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-primary-50 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-primary-700 hover:file:bg-primary-100"
          />
          <p className="mt-1 text-xs text-text-tertiary">
            Max 500MB. APK (Android) or IPA (iOS).
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-primary">
            Icon URL
          </label>
          <input
            type="url"
            value={form.icon}
            onChange={(e) => update("icon", e.target.value)}
            className="mt-1 w-full rounded-xl border border-border bg-white px-4 py-2.5 text-sm text-text-primary outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-text-primary">
            Screenshots URL (comma-separated)
          </label>
          <input
            type="text"
            value={form.screenshots}
            onChange={(e) => update("screenshots", e.target.value)}
            className="mt-1 w-full rounded-xl border border-border bg-white px-4 py-2.5 text-sm text-text-primary outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-text-primary">
            Website
          </label>
          <input
            type="url"
            value={form.website}
            onChange={(e) => update("website", e.target.value)}
            className="mt-1 w-full rounded-xl border border-border bg-white px-4 py-2.5 text-sm text-text-primary outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
          />
        </div>

        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-text-primary">
              Version
            </label>
            <input
              type="text"
              value={form.version}
              onChange={(e) => update("version", e.target.value)}
              placeholder="1.0.0"
              className="mt-1 w-full rounded-xl border border-border bg-white px-4 py-2.5 text-sm text-text-primary outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
            />
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium text-text-primary">
              Price ($)
            </label>
            <input
              type="number"
              min="0"
              step="0.01"
              value={form.price}
              onChange={(e) => update("price", e.target.value)}
              className="mt-1 w-full rounded-xl border border-border bg-white px-4 py-2.5 text-sm text-text-primary outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-text-primary">
            Developer
          </label>
          <input
            type="text"
            value={form.developer}
            onChange={(e) => update("developer", e.target.value)}
            className="mt-1 w-full rounded-xl border border-border bg-white px-4 py-2.5 text-sm text-text-primary outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
          />
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="cursor-pointer rounded-xl bg-primary-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-700 disabled:opacity-50"
          >
            {submitting ? "Uploading..." : "Submit App"}
          </button>
          <Link
            href="/dashboard"
            className="rounded-xl border border-border px-6 py-2.5 text-sm font-medium text-text-secondary transition hover:bg-surface-tertiary"
          >
            Cancel
          </Link>
        </div>
      </form>
    </main>
  );
}
