import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-md px-4 py-24 text-center">
      <div className="mx-auto flex size-20 items-center justify-center rounded-2xl bg-primary-50">
        <span className="text-4xl font-bold text-primary-400">404</span>
      </div>
      <h1 className="mt-6 text-2xl font-bold text-text-primary">Page Not Found</h1>
      <p className="mt-2 text-sm text-text-tertiary">The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-1.5 rounded-xl bg-primary-600 px-6 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:bg-primary-700 hover:shadow-md"
      >
        <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>
        Go Home
      </Link>
    </main>
  );
}
