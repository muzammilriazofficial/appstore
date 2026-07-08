import Link from "next/link";
import RatingBadge from "./RatingBadge";
import AppIcon from "./AppIcon";
import type { App } from "@/lib/data";

interface Props {
  app: App;
  href?: string;
}

export default function AppCard({ app, href }: Props) {
  return (
    <Link
      href={href || `/app/${app.id}`}
      className="group relative rounded-xl border border-border bg-surface p-4 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover"
    >
      <div className="flex items-start gap-3">
        <AppIcon icon={app.icon} size={48} />
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-semibold text-text-primary">{app.name}</h3>
          <p className="truncate text-xs text-text-tertiary">{app.developer}</p>
          <RatingBadge rating={app.rating} />
        </div>
      </div>
      <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-text-secondary">
        {app.description}
      </p>
      <div className="mt-3 flex items-center justify-between">
        <span className="inline-block rounded-md bg-primary-50 px-2 py-0.5 text-[10px] font-medium capitalize text-primary-700">
          {app.category}
        </span>
        <span className="text-[10px] font-medium text-text-tertiary group-hover:text-primary-600 transition-colors">
          View Details &rarr;
        </span>
      </div>
    </Link>
  );
}
