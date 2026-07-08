import Link from "next/link";
import AppGrid from "@/components/AppGrid";
import AppCard from "@/components/AppCard";
import AppIcon from "@/components/AppIcon";
import { getCategory, getAppsByCategory, categories } from "@/lib/data";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return categories.map((cat) => ({ id: cat.id }));
}

export default async function CategoryPage({ params }: Props) {
  const { id } = await params;
  const category = getCategory(id);
  if (!category) notFound();

  const hardcodedApps = getAppsByCategory(id);

  const communityApps = await prisma.appSubmission.findMany({
    where: { status: "approved", category: id },
    orderBy: { createdAt: "desc" },
  });

  const totalCount = hardcodedApps.length + communityApps.length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:py-12">
      <nav className="mb-8 flex items-center gap-2 text-sm text-text-tertiary">
        <Link href="/" className="transition-colors hover:text-text-primary">Home</Link>
        <svg className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6" /></svg>
        <span className="font-medium capitalize text-text-primary">{category.name}</span>
      </nav>

      <div className="mb-10 flex items-center gap-5">
        <AppIcon icon={category.id} size={64} className="shadow-xl shadow-black/20" />
        <div>
          <h1 className="text-3xl font-bold text-text-primary sm:text-4xl">{category.name}</h1>
          <p className="mt-1 text-text-tertiary">{category.description}</p>
          <p className="mt-0.5 text-sm text-text-tertiary">{totalCount} {totalCount === 1 ? "app" : "apps"}</p>
        </div>
      </div>

      {hardcodedApps.length > 0 && (
        <div className="mb-8">
          <h2 className="mb-4 text-lg font-semibold text-text-primary">Featured</h2>
          <AppGrid apps={hardcodedApps} />
        </div>
      )}

      {communityApps.length > 0 && (
        <div>
          <h2 className="mb-4 text-lg font-semibold text-text-primary">Community</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {communityApps.map((app) => (
              <AppCard
                key={app.id}
                app={{
                  id: app.id,
                  name: app.name,
                  icon: app.icon || app.category,
                  developer: app.developer || "Community",
                  category: app.category,
                  rating: app.rating,
                  description: app.description,
                  screenshots: app.screenshots?.split(",").filter(Boolean) || [],
                  version: "1.0",
                  size: app.fileSize > 0 ? `${(app.fileSize / 1024 / 1024).toFixed(1)} MB` : "N/A",
                  updated: new Date(app.createdAt).toISOString().split("T")[0],
                  featured: false,
                  topRated: false,
                }}
                href={`/browse/${app.id}`}
              />
            ))}
          </div>
        </div>
      )}

      {totalCount === 0 && (
        <div className="rounded-2xl border border-dashed border-border p-16 text-center">
          <p className="text-text-tertiary">No apps in this category yet.</p>
        </div>
      )}
    </div>
  );
}
