import AppIcon from "./AppIcon";

interface Props {
  screenshots: string[];
}

export default function Screenshots({ screenshots }: Props) {
  return (
    <div className="flex gap-4 overflow-x-auto pb-2">
      {screenshots.map((s, i) => (
        <div
          key={i}
          className="flex size-40 shrink-0 items-center justify-center rounded-xl border border-border bg-surface-secondary shadow-sm ring-1 ring-border/50"
        >
          <AppIcon icon={s} size={64} />
        </div>
      ))}
    </div>
  );
}
