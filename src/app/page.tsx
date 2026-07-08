import Hero from "@/components/Hero";
import AppGrid from "@/components/AppGrid";
import AppCard from "@/components/AppCard";
import CategoryCard from "@/components/CategoryCard";
import { getFeaturedApps, getTopRatedApps, categories } from "@/lib/data";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const featured = getFeaturedApps();
  const topRated = getTopRatedApps();

  const communityApps = await prisma.appSubmission.findMany({
    where: { status: "approved" },
    orderBy: { installs: "desc" },
    take: 8,
  });

  return (
    <>
      <Hero />

      <div className="mx-auto max-w-6xl space-y-16 px-4 py-12 sm:py-16">
        <section className="animate-fade-in">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-text-primary sm:text-3xl">Featured Apps</h2>
              <p className="mt-1 text-sm text-text-tertiary">Handpicked apps you will love</p>
            </div>
          </div>
          <AppGrid apps={featured} />
        </section>

        {communityApps.length > 0 && (
          <section className="animate-fade-in">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-text-primary sm:text-3xl">Community Apps</h2>
                <p className="mt-1 text-sm text-text-tertiary">Apps submitted by our community</p>
              </div>
            </div>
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
          </section>
        )}

        <section className="animate-fade-in">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-text-primary sm:text-3xl">Categories</h2>
            <p className="mt-1 text-sm text-text-tertiary">Browse apps by category</p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((cat) => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
        </section>

        <section className="animate-fade-in">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-text-primary sm:text-3xl">Top Rated</h2>
              <p className="mt-1 text-sm text-text-tertiary">The highest-rated apps on AppStore</p>
            </div>
          </div>
          <AppGrid apps={topRated} />
        </section>
      </div>
    </>
  );
}
