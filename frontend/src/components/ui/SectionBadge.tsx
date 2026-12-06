import type { LucideIcon } from "lucide-react";

interface SectionBadgeProps {
  label: string;
  /** Dark pill with an emerald icon, or a light emerald pill with a live "ping" dot. */
  variant?: "dark" | "light";
  icon?: LucideIcon;
  className?: string;
}

export default function SectionBadge({ label, variant = "dark", icon: Icon, className = "mb-6" }: SectionBadgeProps) {
  if (variant === "light") {
    return (
      <div className={`inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-200/60 shadow-sm ${className}`}>
        <span className="relative flex h-2 w-2" aria-hidden="true">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
        </span>
        <span className="text-xs font-bold text-emerald-700 tracking-wider uppercase">{label}</span>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-gray-900 shadow-sm ${className}`}>
      {Icon && <Icon size={12} className="text-emerald-400" aria-hidden="true" />}
      <span className="text-xs font-bold text-white tracking-wider uppercase">{label}</span>
    </div>
  );
}
