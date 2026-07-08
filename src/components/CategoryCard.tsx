import Link from "next/link";
import AppIcon from "./AppIcon";
import type { Category } from "@/lib/data";
import { getCategoryAppCount } from "@/lib/data";

interface Props {
  category: Category;
}

export default function CategoryCard({ category }: Props) {
  const count = getCategoryAppCount(category.id);

  return (
    <Link
      href={`/category/${category.id}`}
      className="group relative overflow-hidden rounded-xl border border-border bg-surface p-5 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover"
    >
      <AppIcon icon={category.icon} size={48} className="shadow-lg shadow-black/15" />
      <h3 className="mt-3 text-sm font-semibold text-text-primary">{category.name}</h3>
      <p className="mt-0.5 text-xs text-text-tertiary">
        {count} {count === 1 ? "app" : "apps"}
      </p>
    </Link>
  );
}
