import Link from "next/link";
import { notFound } from "next/navigation";
import RatingBadge from "@/components/RatingBadge";
import AppIcon from "@/components/AppIcon";
import Screenshots from "@/components/Screenshots";
import { getApp, apps } from "@/lib/data";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return apps.map((app) => ({ id: app.id }));
}

export default async function AppDetailPage({ params }: Props) {
  const { id } = await params;
  const app = getApp(id);
  if (!app) notFound();

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12">
      <nav className="mb-8 flex items-center gap-2 text-sm text-text-tertiary">
        <Link href="/" className="transition-colors hover:text-text-primary">Home</Link>
        <svg className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6" /></svg>
        <Link href={`/category/${app.category}`} className="capitalize transition-colors hover:text-text-primary">
          {app.category}
        </Link>
        <svg className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6" /></svg>
        <span className="font-medium text-text-primary">{app.name}</span>
      </nav>

      <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-card">
        <div className="bg-gradient-to-r from-primary-600 via-primary-500 to-purple-600 px-6 py-10 sm:px-10">
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <AppIcon icon={app.icon} size={96} className="shadow-xl shadow-black/30 ring-2 ring-white/20" />
            <div className="flex-1 text-white">
              <h1 className="text-3xl font-bold sm:text-4xl">{app.name}</h1>
              <p className="mt-1 text-white/70">{app.developer}</p>
              <div className="mt-2">
                <RatingBadge rating={app.rating} />
              </div>
              <button className="mt-4 cursor-pointer rounded-xl bg-white px-8 py-2.5 text-sm font-semibold text-primary-700 shadow-sm transition-all hover:bg-white/90 hover:shadow-md">
                <span className="flex items-center gap-2">
                  <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
                  Install
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-8 p-6 sm:p-10">
          <div>
            <h2 className="mb-3 text-lg font-semibold text-text-primary">Screenshots</h2>
            <Screenshots screenshots={app.screenshots} />
          </div>

          <div>
            <h2 className="mb-3 text-lg font-semibold text-text-primary">Description</h2>
            <p className="leading-relaxed text-text-secondary">{app.description}</p>
          </div>

          <div>
            <h2 className="mb-4 text-lg font-semibold text-text-primary">Details</h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { label: "Category", value: app.category.charAt(0).toUpperCase() + app.category.slice(1) },
                { label: "Version", value: `v${app.version}` },
                { label: "Size", value: app.size },
                { label: "Updated", value: app.updated },
              ].map((detail) => (
                <div key={detail.label} className="rounded-xl border border-border bg-surface-secondary p-4">
                  <p className="text-xs font-medium uppercase tracking-wider text-text-tertiary">{detail.label}</p>
                  <p className="mt-1 text-sm font-semibold text-text-primary">{detail.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
