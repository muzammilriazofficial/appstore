import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          <div className="col-span-2 sm:col-span-1">
            <Link href="/" className="flex items-center gap-2.5">
              <svg width="28" height="28" viewBox="0 0 32 32" fill="none" className="shrink-0">
                <rect width="32" height="32" rx="8" fill="url(#logo-gradient-f)" />
                <path d="M16 8L20 12L16 16L12 12L16 8Z" fill="white" fillOpacity="0.9" />
                <path d="M16 16L20 20L16 24L12 20L16 16Z" fill="white" fillOpacity="0.6" />
                <path d="M8 12L12 16L8 20L4 16L8 12Z" fill="white" fillOpacity="0.4" />
                <path d="M24 12L28 16L24 20L20 16L24 12Z" fill="white" fillOpacity="0.7" />
                <defs>
                  <linearGradient id="logo-gradient-f" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#3b82f6" />
                    <stop offset="1" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>
              </svg>
              <span className="text-sm font-semibold text-text-primary">AppStore</span>
            </Link>
            <p className="mt-2 text-xs text-text-tertiary leading-relaxed max-w-xs">
              Discover the best apps for every aspect of your digital life.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-text-tertiary">Browse</h4>
            <ul className="mt-3 space-y-2">
              {["Productivity", "Games", "Education", "Tools"].map((item) => (
                <li key={item}>
                  <Link
                    href={`/category/${item.toLowerCase()}`}
                    className="text-sm text-text-secondary transition-colors hover:text-text-primary"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-text-tertiary">Company</h4>
            <ul className="mt-3 space-y-2">
              {["About", "Blog", "Careers", "Contact"].map((item) => (
                <li key={item}>
                  <span className="text-sm text-text-secondary transition-colors hover:text-text-primary cursor-pointer">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-text-tertiary">Legal</h4>
            <ul className="mt-3 space-y-2">
              {["Privacy", "Terms", "Cookies", "Licenses"].map((item) => (
                <li key={item}>
                  <span className="text-sm text-text-secondary transition-colors hover:text-text-primary cursor-pointer">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-border pt-6 text-center text-xs text-text-tertiary">
          &copy; {new Date().getFullYear()} AppStore. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
