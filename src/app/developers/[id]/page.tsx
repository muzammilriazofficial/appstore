import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function DeveloperPage({ params }: Props) {
  const { id } = await params;

  const user = await prisma.user.findUnique({
    where: { id },
    include: {
      apps: {
        where: { status: "approved" },
        orderBy: { installs: "desc" },
      },
    },
  });

  if (!user) notFound();

  const totalInstalls = user.apps.reduce((sum, a) => sum + a.installs, 0);

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <Link href="/browse" className="inline-flex items-center gap-1 text-sm text-text-tertiary transition-colors hover:text-text-primary">
        <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5" /><polyline points="12 19 5 12 12 5" /></svg>
        Browse Apps
      </Link>

      <div className="mt-6 rounded-2xl border border-border bg-gradient-to-br from-primary-50 to-white p-8">
        <div className="flex items-center gap-5">
          <div className="flex size-20 items-center justify-center rounded-2xl bg-primary-100 text-3xl font-bold text-primary-700 shadow-lg shadow-primary-100/50">
            {(user.name || user.email).charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-text-primary">{user.name || "Developer"}</h1>
            <p className="mt-0.5 text-sm text-text-tertiary">{user.apps.length} apps &middot; {totalInstalls.toLocaleString()} total installs</p>
          </div>
        </div>
      </div>

      <h2 className="mt-10 mb-6 text-lg font-semibold text-text-primary">Published Apps</h2>

      {user.apps.length === 0 ? (
        <div className="rounded-2xl border border-border bg-surface p-12 text-center">
          <p className="text-sm text-text-tertiary">No published apps yet.</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {user.apps.map((app) => (
            <Link
              key={app.id}
              href={`/browse/${app.id}`}
              className="group rounded-xl border border-border bg-surface p-4 transition-all hover:shadow-md hover:-translate-y-0.5"
            >
              <div className="flex items-start gap-3">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary-100 text-lg font-bold text-primary-700">
                  {app.name.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-semibold text-text-primary group-hover:text-primary-600">{app.name}</h3>
                  <p className="mt-0.5 text-xs text-text-tertiary">{app.category}</p>
                  <p className="mt-1 text-xs text-text-tertiary">{app.installs.toLocaleString()} installs</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
