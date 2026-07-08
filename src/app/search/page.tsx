import Link from "next/link";
import AppGrid from "@/components/AppGrid";
import SearchBar from "@/components/SearchBar";
import { searchApps } from "@/lib/data";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

interface Props {
  searchParams: Promise<{ q?: string }>;
}

export default async function SearchPage({ searchParams }: Props) {
  const { q } = await searchParams;

  const hardcodedResults = q ? searchApps(q) : [];
  const communityResults = q
    ? await prisma.appSubmission.findMany({
        where: {
          status: "approved",
          OR: [
            { name: { contains: q, mode: "insensitive" } },
            { description: { contains: q, mode: "insensitive" } },
            { developer: { contains: q, mode: "insensitive" } },
          ],
        },
        orderBy: { installs: "desc" },
        take: 20,
      })
    : [];

  const allResults = [
    ...communityResults.map((a) => ({
      id: a.id,
      name: a.name,
      icon: a.icon || a.category,
      developer: a.developer || "Community",
      category: a.category,
      rating: a.rating,
      description: a.description,
      screenshots: a.screenshots?.split(",").filter(Boolean) || [],
      version: a.version || "1.0",
      size: a.fileSize > 0 ? `${(a.fileSize / 1024 / 1024).toFixed(1)} MB` : "N/A",
      updated: new Date(a.createdAt).toISOString().split("T")[0],
      featured: false,
      topRated: false,
      href: `/browse/${a.id}`,
    })),
    ...hardcodedResults,
  ];

  const total = allResults.length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:py-12">
      <h1 className="text-3xl font-bold text-text-primary sm:text-4xl">Search</h1>
      <p className="mt-1 text-sm text-text-tertiary">Find the perfect app for your needs</p>

      <div className="mt-8 mb-10">
        <SearchBar large initialQuery={q || ""} />
      </div>

      {q && (
        <div className="mb-8 flex items-center gap-2 text-sm">
          <span className="text-text-tertiary">
            {total === 0
              ? `No results found for`
              : `Found ${total} ${total === 1 ? "result" : "results"} for`}
          </span>
          <span className="rounded-md bg-surface-tertiary px-2 py-0.5 font-medium text-text-primary">&ldquo;{q}&rdquo;</span>
        </div>
      )}

      {total > 0 && <AppGrid apps={allResults} />}

      {q && total === 0 && (
        <div className="rounded-2xl border border-dashed border-border p-16 text-center">
          <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-surface-tertiary">
            <svg className="size-7 text-text-tertiary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <path d="M16 16s-1.5-2-4-2-4 2-4 2" />
              <line x1="9" y1="9" x2="9.01" y2="9" />
              <line x1="15" y1="9" x2="15.01" y2="9" />
            </svg>
          </div>
          <p className="mt-4 text-base font-medium text-text-primary">No results found</p>
          <p className="mt-1 text-sm text-text-tertiary">Try adjusting your search terms or browse categories</p>
          <Link
            href="/"
            className="mt-4 inline-flex rounded-xl bg-primary-600 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-700"
          >
            Browse Home
          </Link>
        </div>
      )}

      {!q && (
        <div className="rounded-2xl border border-dashed border-border p-16 text-center">
          <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-surface-tertiary">
            <svg className="size-7 text-text-tertiary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </div>
          <p className="mt-4 text-base font-medium text-text-primary">Search thousands of apps</p>
          <p className="mt-1 text-sm text-text-tertiary">Type a keyword above to discover great apps</p>
        </div>
      )}
    </div>
  );
}
