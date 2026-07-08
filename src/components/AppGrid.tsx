import AppCard from "./AppCard";
import type { App } from "@/lib/data";

interface Props {
  apps: App[];
}

export default function AppGrid({ apps }: Props) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {apps.map((app) => (
        <AppCard key={app.id} app={app} />
      ))}
    </div>
  );
}
