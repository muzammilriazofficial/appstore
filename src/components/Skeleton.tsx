const cls = "animate-shimmer rounded-xl";

export function SkeletonCard() {
  return (
    <div className="rounded-xl border border-border bg-surface p-4">
      <div className="flex items-start gap-3">
        <div className={`${cls} size-12 shrink-0`} />
        <div className="min-w-0 flex-1 space-y-2">
          <div className={`${cls} h-4 w-3/4`} />
          <div className={`${cls} h-3 w-1/2`} />
          <div className={`${cls} h-3 w-1/4`} />
        </div>
      </div>
      <div className="mt-3 space-y-2">
        <div className={`${cls} h-3 w-full`} />
        <div className={`${cls} h-3 w-5/6`} />
      </div>
      <div className="mt-3 flex items-center gap-2">
        <div className={`${cls} h-5 w-16`} />
        <div className={`${cls} h-5 w-20`} />
      </div>
    </div>
  );
}

export function SkeletonDetail() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <div className={`${cls} mb-8 h-4 w-32`} />
      <div className="mt-6 flex items-start gap-6">
        <div className={`${cls} size-20 shrink-0 rounded-2xl`} />
        <div className="min-w-0 flex-1 space-y-3">
          <div className={`${cls} h-8 w-2/3`} />
          <div className={`${cls} h-4 w-1/3`} />
          <div className="flex gap-3">
            <div className={`${cls} h-6 w-20 rounded-full`} />
            <div className={`${cls} h-6 w-24`} />
          </div>
        </div>
      </div>
      <div className="mt-6 space-y-2">
        <div className={`${cls} h-4 w-full`} />
        <div className={`${cls} h-4 w-full`} />
        <div className={`${cls} h-4 w-3/4`} />
      </div>
      <div className={`${cls} mt-6 h-12 w-48 rounded-xl`} />
    </main>
  );
}

export function SkeletonDashboard() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <div className="mb-8 flex items-center justify-between">
        <div className="space-y-2">
          <div className={`${cls} h-8 w-64`} />
          <div className={`${cls} h-4 w-48`} />
        </div>
        <div className={`${cls} h-10 w-36 rounded-xl`} />
      </div>
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex items-center gap-4 rounded-xl border border-border bg-surface p-4">
            <div className={`${cls} size-12 shrink-0`} />
            <div className="min-w-0 flex-1 space-y-2">
              <div className={`${cls} h-4 w-48`} />
              <div className={`${cls} h-3 w-32`} />
            </div>
            <div className={`${cls} h-6 w-20 rounded-full`} />
            <div className={`${cls} h-6 w-12`} />
            <div className={`${cls} h-6 w-14`} />
          </div>
        ))}
      </div>
    </main>
  );
}

export function SkeletonForm() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <div className={`${cls} mb-8 h-4 w-32`} />
      <div className={`${cls} h-8 w-48`} />
      <div className="mt-10 space-y-5">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="space-y-2">
            <div className={`${cls} h-4 w-24`} />
            <div className={`${cls} h-11 w-full rounded-xl`} />
          </div>
        ))}
        <div className={`${cls} h-11 w-32 rounded-xl`} />
      </div>
    </main>
  );
}
