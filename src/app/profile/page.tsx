"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { useToast } from "@/components/Toast";
import { SkeletonForm } from "@/components/Skeleton";

export default function ProfilePage() {
  const supabase = createClient();
  const router = useRouter();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [user, setUser] = useState<any>(null);
  const [name, setName] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [appCount, setAppCount] = useState(0);

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data: { user } }) => {
      if (!user) { router.push("/login"); return; }
      setUser(user);
      setName(user.user_metadata?.name || "");
      setAvatarUrl(user.user_metadata?.avatar_url || "");
      const res = await fetch("/api/apps");
      if (res.ok) {
        const apps = await res.json();
        setAppCount(Array.isArray(apps) ? apps.length : 0);
      }
      setLoading(false);
    });
  }, []);

  async function handleUpdateProfile(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const res = await fetch("/api/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, avatarUrl }),
    });
    if (res.ok) {
      await supabase.auth.updateUser({ data: { name, avatar_url: avatarUrl } });
      toast("Profile updated!", "success");
    } else {
      const err = await res.json();
      toast(err.error || "Failed to update", "error");
    }
    setSaving(false);
  }

  async function handleAvatarUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      toast("Image must be under 2MB", "error");
      return;
    }

    setUploadingAvatar(true);
    const ext = file.name.split(".").pop();
    const storagePath = `avatars/${user.id}.${ext}`;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("path", storagePath);

    const uploadRes = await fetch("/api/upload", { method: "POST", body: formData });
    if (!uploadRes.ok) {
      toast("Upload failed", "error");
      setUploadingAvatar(false);
      return;
    }

    const { url } = await uploadRes.json();
    setAvatarUrl(url);
    await supabase.auth.updateUser({ data: { avatar_url: url } });
    setUploadingAvatar(false);
    toast("Avatar uploaded!", "success");
  }

  if (loading) return <div className="mx-auto max-w-2xl px-4 py-10"><SkeletonForm /></div>;

  if (!user) return null;

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-2xl font-bold text-text-primary">Profile</h1>
      <p className="mt-1 text-sm text-text-tertiary">Manage your account settings</p>

      <div className="mt-8 space-y-6">
        <div className="rounded-2xl border border-border bg-surface p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-text-tertiary">Profile Picture</h2>
          <div className="mt-4 flex items-center gap-5">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt="Profile"
                className="size-20 rounded-full border-2 border-border object-cover shadow-sm"
              />
            ) : (
              <div className="flex size-20 items-center justify-center rounded-full bg-primary-100 text-2xl font-bold text-primary-700 ring-2 ring-border">
                {(user.user_metadata?.full_name ?? user.email ?? "U")
                  .split(" ")
                  .map((n: string) => n[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase()}
              </div>
            )}
            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleAvatarUpload}
                className="hidden"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={uploadingAvatar}
                className="cursor-pointer rounded-xl bg-surface-tertiary px-4 py-2 text-sm font-medium text-text-secondary transition-all hover:bg-surface-tertiary/80 hover:text-text-primary disabled:opacity-50"
              >
                {uploadingAvatar ? "Uploading..." : "Upload Photo"}
              </button>
              {avatarUrl && (
                <button
                  onClick={() => setAvatarUrl("")}
                  className="ml-2 cursor-pointer rounded-xl px-4 py-2 text-sm font-medium text-red-500 transition-colors hover:bg-red-50"
                >
                  Remove
                </button>
              )}
              <p className="mt-1 text-xs text-text-tertiary">Max 2MB</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-text-tertiary">Account Info</h2>
          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between rounded-xl bg-surface-secondary px-4 py-3">
              <span className="text-sm text-text-secondary">Email</span>
              <span className="text-sm font-medium text-text-primary">{user.email}</span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-surface-secondary px-4 py-3">
              <span className="text-sm text-text-secondary">Apps Submitted</span>
              <span className="text-sm font-medium text-text-primary">{appCount}</span>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-text-tertiary">Display Name</h2>
          <form onSubmit={handleUpdateProfile} className="mt-4">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your display name"
              className="w-full rounded-xl border border-border bg-white px-4 py-2.5 text-sm text-text-primary outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
            />
            <button
              type="submit"
              disabled={saving}
              className="mt-3 cursor-pointer rounded-xl bg-primary-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:bg-primary-700 hover:shadow-md active:scale-[0.97] disabled:opacity-50"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </form>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-text-tertiary">Security</h2>
          <div className="mt-4 space-y-3">
            <Link
              href="/forgot-password"
              className="inline-flex items-center gap-2 rounded-xl bg-surface-secondary px-4 py-3 text-sm font-medium text-primary-600 transition-colors hover:bg-surface-tertiary"
            >
              <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0110 0v4" /></svg>
              Change Password
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
