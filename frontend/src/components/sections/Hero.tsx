import { ArrowRight, CheckCircle, Clock, Shield, Sparkles } from "lucide-react";
import HeroVisual from "@/components/HeroVisual";
import SectionBadge from "@/components/ui/SectionBadge";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { whatsappLink } from "@/config/site";

const trustHighlights = [
  { icon: Shield, label: "Zero Plagiarism" },
  { icon: Clock, label: "On-Time Delivery" },
  { icon: CheckCircle, label: "Expert Writers" },
];

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] lg:min-h-screen flex items-center pt-24 pb-16 sm:pt-28 sm:pb-20 lg:py-24">
      <div aria-hidden="true" className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.4]"
          style={{
            backgroundImage:
              "linear-gradient(#f0f0f0 1px, transparent 1px), linear-gradient(90deg, #f0f0f0 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
          <div className="max-w-xl mx-auto lg:mx-0 text-center lg:text-left order-2 lg:order-1 mt-4 sm:mt-8 lg:mt-0">
            <SectionBadge
              label="Available 24/7 for New Projects"
              variant="light"
              className="mb-6 animate-fade-in"
            />

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-5 sm:mb-6 leading-[1.1] animate-slide-up text-gray-900">
              <span className="block">Stop stressing</span>
              <span className="block">over your</span>
              <span className="block">assignments.</span>
            </h1>

            <p
              className="text-base sm:text-lg text-gray-500 mb-8 sm:mb-10 leading-relaxed max-w-lg mx-auto lg:mx-0 animate-slide-up"
              style={{ animationDelay: "0.1s" }}
            >
              Expert-crafted essays, coding projects, and dissertations — delivered on time, every time. Guaranteed
              plagiarism-free.
            </p>

            <div
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-4 mb-8 sm:mb-10 animate-slide-up"
              style={{ animationDelay: "0.2s" }}
            >
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center gap-2.5 bg-gray-900 hover:bg-gray-800 text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl font-semibold text-sm sm:text-base transition-all duration-300 hover:-translate-y-0.5 shadow-lg w-full sm:w-auto"
              >
                <Sparkles size={18} className="opacity-70" aria-hidden="true" />
                Get Free Quote
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </a>

              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 text-gray-700 bg-white hover:bg-gray-50 px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl font-semibold text-sm sm:text-base border border-gray-200 transition-all duration-300 hover:-translate-y-0.5 w-full sm:w-auto"
              >
                <WhatsAppIcon className="w-5 h-5 text-[#25D366]" />
                WhatsApp Us
              </a>
            </div>

            <div
              className="flex flex-wrap justify-center lg:justify-start gap-x-5 gap-y-3 sm:gap-6 animate-slide-up"
              style={{ animationDelay: "0.3s" }}
            >
              {trustHighlights.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-gray-500 text-sm font-medium">
                  <div className="flex items-center justify-center w-5 h-5 rounded-full bg-gray-100 text-gray-500">
                    <Icon size={12} aria-hidden="true" />
                  </div>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div
            className="order-1 lg:order-2 flex items-center justify-center relative animate-fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
