import { ArrowRight, Compass, Sparkles } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { processSteps } from "@/data/process";
import { whatsappLink } from "@/config/site";

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative py-16 sm:py-24 lg:py-32 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #f8fafb 0%, #f1f5f4 100%)" }}
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-emerald-50/50 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Simple 4-Step Process"
          badgeIcon={Compass}
          title="How It"
          highlight="Works"
          description="From sharing your assignment brief to submitting your polished draft — getting academic support takes minutes."
          className="mb-12 sm:mb-16"
        />

        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {/* Desktop horizontal connector */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-px bg-gradient-to-r from-emerald-200 via-teal-300 to-emerald-200 pointer-events-none"
          />

          {processSteps.map(({ step, title, description, icon: Icon }) => (
            <div
              key={step}
              className="relative glass-panel rounded-2xl p-6 sm:p-7 flex flex-col hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-5">
                <div className="w-11 h-11 rounded-xl bg-gray-900 flex items-center justify-center shadow-sm">
                  <Icon size={20} className="text-emerald-400" aria-hidden="true" />
                </div>
                <span className="text-xs font-extrabold tracking-widest text-emerald-700 bg-emerald-50 border border-emerald-200/70 px-2.5 py-1 rounded-full">
                  STEP {step}
                </span>
              </div>

              <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2">{title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed flex-grow">{description}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 sm:mt-12 text-center">
          <a
            href={whatsappLink("Hi AssignmentBros, I'd like to share my assignment requirements for a quote.")}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2.5 bg-gray-900 hover:bg-gray-800 text-white px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-base transition-all duration-300 hover:-translate-y-0.5 shadow-lg w-full sm:w-auto"
          >
            <Sparkles size={16} className="text-emerald-400" aria-hidden="true" />
            Start Step 1 on WhatsApp
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
