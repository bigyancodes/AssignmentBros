import { Globe } from "lucide-react";
import CountryTabs from "@/components/CountryTabs";
import SectionHeading from "@/components/ui/SectionHeading";
import { countries } from "@/data/countries";
import { siteConfig } from "@/config/site";

export default function Worldwide() {
  return (
    <section id="global-courses-section" className="relative py-16 sm:py-24 lg:py-32 overflow-hidden bg-white">
      {/* Decorative */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-gray-50 rounded-full blur-3xl translate-x-1/3 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-emerald-50/20 rounded-full blur-3xl -translate-x-1/2 translate-y-1/4 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Trusted Worldwide"
          badgeIcon={Globe}
          title="Assignment Help"
          highlight="Worldwide"
          description="Expert assignment help tailored to each university's standards, grading criteria, and referencing styles."
          className="mb-10 sm:mb-14"
        />

        <CountryTabs countries={countries} whatsappNumber={siteConfig.whatsapp.number} />
      </div>
    </section>
  );
}
