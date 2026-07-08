import {
  FileText, CheckSquare, Calendar, Sword, Car, Puzzle,
  Globe, Calculator, Telescope, Shield, Cloud, Folder,
  Layout, Gamepad2, BookOpen, Wrench,
} from "lucide-react";

const iconMap: Record<string, typeof FileText> = {
  note: FileText, task: CheckSquare, calendar: Calendar,
  sword: Sword, car: Car, puzzle: Puzzle,
  globe: Globe, calculator: Calculator, telescope: Telescope,
  shield: Shield, cloud: Cloud, folder: Folder,
  productivity: Layout, games: Gamepad2, education: BookOpen, tools: Wrench,
};

const gradients: Record<string, string> = {
  note: "from-blue-500 to-cyan-400",
  task: "from-emerald-500 to-teal-400",
  calendar: "from-indigo-500 to-violet-400",
  sword: "from-violet-500 to-purple-400",
  car: "from-orange-500 to-rose-400",
  puzzle: "from-amber-500 to-yellow-400",
  globe: "from-emerald-500 to-green-400",
  calculator: "from-teal-500 to-cyan-400",
  telescope: "from-purple-500 to-pink-400",
  shield: "from-slate-600 to-gray-500",
  cloud: "from-sky-500 to-blue-400",
  folder: "from-stone-500 to-neutral-400",
  productivity: "from-blue-500 to-cyan-500",
  games: "from-violet-500 to-purple-500",
  education: "from-emerald-500 to-teal-500",
  tools: "from-orange-500 to-rose-500",
};

interface Props {
  icon: string;
  size?: number;
  className?: string;
}

export default function AppIcon({ icon, size = 48, className = "" }: Props) {
  const IconComponent = iconMap[icon];
  const gradient = gradients[icon] || "from-primary-500 to-purple-500";

  if (!IconComponent) {
    return (
      <span
        className={`flex shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${gradient} shadow-lg shadow-black/20 ${className}`}
        style={{ width: size, height: size }}
      >
        <span className="text-white drop-shadow-sm" style={{ fontSize: size * 0.45 }}>
          ?
        </span>
      </span>
    );
  }

  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${gradient} shadow-lg shadow-black/20 ${className}`}
      style={{ width: size, height: size }}
    >
      <IconComponent
        size={size * 0.55}
        className="text-white drop-shadow-sm"
        strokeWidth={1.5}
      />
    </span>
  );
}
