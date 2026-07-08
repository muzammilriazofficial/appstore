import SearchBar from "./SearchBar";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-white py-20 sm:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary-50/50 via-transparent to-transparent" />

      <div className="relative mx-auto max-w-3xl px-4 text-center">
        <h1 className="mt-6 animate-slide-in text-4xl font-extrabold tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
          Discover{" "}
          <span className="inline-block bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
            Great Apps
          </span>
          <br />
          for Every Need
        </h1>

        <p className="mx-auto mt-4 max-w-xl animate-slide-in text-base text-text-secondary sm:text-lg">
          Explore thousands of curated apps across productivity, games, education, and tools. Find your next favorite today.
        </p>

        <div className="mt-8 animate-slide-in flex justify-center">
          <SearchBar large />
        </div>

        <div className="mt-8 flex animate-fade-in items-center justify-center gap-6 text-xs text-text-tertiary sm:text-sm">
          <span className="flex items-center gap-1.5">
            <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            4.8 Avg Rating
          </span>
          <span className="flex items-center gap-1.5">
            <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M22 21v-2a4 4 0 00-3-3.87" />
              <path d="M16 3.13a4 4 0 010 7.75" />
            </svg>
            10K+ Apps
          </span>
          <span className="flex items-center gap-1.5">
            <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <path d="M3 9h18" />
              <path d="M9 21V9" />
            </svg>
            Free to Browse
          </span>
        </div>
      </div>
    </section>
  );
}
