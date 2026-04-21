import type { LucideIcon } from "lucide-react";
import SectionBadge from "./SectionBadge";

interface SectionHeadingProps {
  badge: string;
  badgeIcon?: LucideIcon;
  title: string;
  highlight: string;
  description?: string;
  className?: string;
}

/**
 * Centered section header: badge, two-tone title and supporting copy.
 */
export default function SectionHeading({
  badge,
  badgeIcon,
  title,
  highlight,
  description,
  className = "mb-12 sm:mb-16 lg:mb-20",
}: SectionHeadingProps) {
  return (
    <div className={`section-header text-center ${className}`}>
      <SectionBadge label={badge} icon={badgeIcon} className="mb-4 sm:mb-6" />
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4 sm:mb-5 text-gray-900 leading-[1.15]">
        {title}{" "}
        <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">{highlight}</span>
      </h2>
      {description && (
        <p className="text-gray-500 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto leading-relaxed">{description}</p>
      )}
    </div>
  );
}
