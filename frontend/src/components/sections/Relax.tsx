import { CheckCircle, Clock } from "lucide-react";
import LottiePlayer from "@/components/LottiePlayer";
import SectionBadge from "@/components/ui/SectionBadge";

const relaxHighlights = [
  {
    icon: CheckCircle,
    title: "Guaranteed Quality",
    description: "Every piece of work goes through rigorous quality checks.",
  },
  {
    icon: Clock,
    title: "Always on Schedule",
    description: "We respect your deadlines so you never have to worry about late submissions.",
  },
];

export default function Relax() {
  return (
    <section
      id="relax-section"
      className="relative py-16 sm:py-24 lg:py-32 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #f8fafb 0%, #f1f5f4 100%)" }}
    >
      <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-50/50 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-emerald-50/30 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-20 items-center">
          <div
            id="relax-anim"
            className="order-1 flex justify-center items-center w-full pointer-events-none will-change-transform"
          >
            <LottiePlayer
              src="/animations/relaxing.json"
              className="w-full max-w-[380px] sm:max-w-[460px] lg:max-w-none lg:w-[150%] lg:-ml-[25%]"
              placeholderClassName="w-full min-h-[280px] sm:min-h-[380px] lg:min-h-[480px]"
            />
          </div>

          <div className="order-2 max-w-xl mx-auto lg:mx-0">
            <SectionBadge label="Your Peace of Mind" variant="light" />

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-5 sm:mb-6 text-gray-900 leading-[1.15]">
              Leave your work <br className="hidden sm:block" />
              <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
                in our hands.
              </span>
            </h2>

            <p className="text-base sm:text-lg text-gray-500 mb-8 leading-relaxed">
              Once you hand over your requirements, our experts take complete ownership. From initial research to the
              final polished draft, we ensure every detail meets your standards—leaving you free to relax and catch your
              breath.
            </p>

            <div className="space-y-4 sm:space-y-5 mb-2 lg:mb-10">
              {relaxHighlights.map(({ icon: Icon, title, description }) => (
                <div key={title} className="flex items-start gap-3.5">
                  <div className="flex-shrink-0 w-7 h-7 rounded-lg bg-emerald-100 flex items-center justify-center mt-0.5">
                    <Icon size={15} className="text-emerald-600" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 text-sm">{title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
