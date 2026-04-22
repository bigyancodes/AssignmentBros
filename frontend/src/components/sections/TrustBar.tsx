import { trustMetrics } from "@/data/stats";

export default function TrustBar() {
  return (
    <section aria-label="Key guarantees and metrics" className="relative bg-gray-900 border-y border-gray-800 py-8 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {trustMetrics.map((metric) => (
            <div key={metric.label} className="text-center lg:text-left lg:border-l lg:first:border-l-0 lg:border-gray-800 lg:pl-8 lg:first:pl-0">
              <div className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
                {metric.value}
              </div>
              <div className="text-sm font-semibold text-white mt-1">{metric.label}</div>
              <div className="text-xs text-gray-400 mt-0.5">{metric.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
