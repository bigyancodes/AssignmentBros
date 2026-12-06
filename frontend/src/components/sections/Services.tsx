import { CheckCircle, Sparkles } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { services } from "@/data/services";

export default function Services() {
  return (
    <section
      id="services"
      className="relative py-16 sm:py-24 lg:py-32 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #f8fafb 0%, #f1f5f4 100%)" }}
    >
      {/* Decorative blurs */}
      <div aria-hidden="true" className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-50/50 rounded-full blur-3xl translate-x-1/3 -translate-y-1/4 pointer-events-none" />
      <div aria-hidden="true" className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-50/30 rounded-full blur-3xl -translate-x-1/3 translate-y-1/3 pointer-events-none" />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.35] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#e5e7eb 1px, transparent 1px), linear-gradient(90deg, #e5e7eb 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="What We Do Best"
          badgeIcon={Sparkles}
          title="Services"
          highlight="We Offer"
          description="Comprehensive academic support for all your educational needs — delivered with guaranteed quality, confidentiality, and precision."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="group glass-panel rounded-2xl p-5 sm:p-7 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300"
            >
              <div className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-gray-900 mb-5">
                <service.icon size={20} className="text-emerald-400" aria-hidden="true" />
              </div>

              <h3 className="text-[17px] font-bold text-gray-900 mb-1.5">{service.title}</h3>
              <p className="text-sm text-gray-500 mb-5 leading-relaxed">{service.subtitle}</p>

              <ul className="space-y-2.5">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2.5">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center">
                      <CheckCircle size={11} className="text-emerald-600" aria-hidden="true" />
                    </div>
                    <span className="text-sm text-gray-600 font-medium">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
