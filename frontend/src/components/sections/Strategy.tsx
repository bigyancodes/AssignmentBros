import { Shield, Sparkles, Users, Zap } from "lucide-react";
import LottiePlayer from "@/components/LottiePlayer";
import SectionBadge from "@/components/ui/SectionBadge";

const strategyPillars = [
  {
    icon: Users,
    title: "Subject-Matter Experts",
    description: "Your work is handled by specialists in their respective fields.",
  },
  {
    icon: Zap,
    title: "Research-Driven Results",
    description: "Every project is backed by thorough research and precise referencing.",
  },
  {
    icon: Shield,
    title: "100% Confidential",
    description: "Your privacy is our top concern. We never share your data.",
  },
];

export default function Strategy() {
  return (
    <section id="strategy-section" className="relative py-16 sm:py-24 lg:py-32 bg-white overflow-hidden">
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-gray-50 rounded-full blur-3xl translate-x-1/3 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-emerald-50/20 rounded-full blur-3xl -translate-x-1/2 translate-y-1/4 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-20 items-center">
          <div className="order-2 lg:order-1 max-w-xl mx-auto lg:mx-0">
            <SectionBadge label="Strategic Approach" icon={Sparkles} />

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-5 sm:mb-6 text-gray-900 leading-[1.15]">
              Built with a <br className="hidden sm:block" />
              <span className="bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                winning strategy.
              </span>
            </h2>

            <p className="text-base sm:text-lg text-gray-500 mb-8 leading-relaxed">
              We don&apos;t just write—we strategize. Every assignment is approached with careful research, critical
              thinking, and a structured plan to ensure top marks and academic excellence.
            </p>

            <div className="space-y-4 sm:space-y-5 mb-2 lg:mb-10">
              {strategyPillars.map(({ icon: Icon, title, description }) => (
                <div key={title} className="flex items-start gap-3.5">
                  <div className="flex-shrink-0 w-7 h-7 rounded-lg bg-gray-900 flex items-center justify-center mt-0.5">
                    <Icon size={14} className="text-emerald-400" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 text-sm">{title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            id="strategy-anim"
            className="order-1 lg:order-2 flex justify-center items-center w-full pointer-events-none will-change-transform"
          >
            <LottiePlayer
              src="/animations/exam-preparation.json"
              className="w-full max-w-[380px] sm:max-w-[460px] lg:max-w-none lg:w-[150%] lg:-mr-[25%]"
              placeholderClassName="w-full min-h-[280px] sm:min-h-[380px] lg:min-h-[480px]"
              preserveAspectRatio="xMidYMid slice"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
