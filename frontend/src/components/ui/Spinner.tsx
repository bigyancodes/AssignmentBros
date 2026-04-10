interface SpinnerProps {
  /** Tailwind classes for the wrapper (size / min-height). */
  className?: string;
  tone?: "gray" | "emerald";
}

const toneClasses: Record<NonNullable<SpinnerProps["tone"]>, string> = {
  gray: "border-gray-300 border-t-gray-600",
  emerald: "border-emerald-300 border-t-emerald-600",
};

export default function Spinner({ className = "w-full h-[400px]", tone = "gray" }: SpinnerProps) {
  return (
    <div className={`${className} flex items-center justify-center`} role="status">
      <div className={`w-10 h-10 border-2 rounded-full animate-spin ${toneClasses[tone]}`} />
      <span className="sr-only">Loading…</span>
    </div>
  );
}
