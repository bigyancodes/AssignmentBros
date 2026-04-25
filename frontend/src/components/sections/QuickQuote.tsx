import { Calculator } from "lucide-react";
import QuoteEstimator from "@/components/QuoteEstimator";
import SectionHeading from "@/components/ui/SectionHeading";

export default function QuickQuote() {
  return (
    <section id="quote" className="relative py-16 sm:py-24 lg:py-28 bg-white overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Fast Estimate"
          badgeIcon={Calculator}
          title="Build Your"
          highlight="Quote Brief"
          description="Pick your service, level, and deadline to prefill your WhatsApp quote message in seconds."
          className="mb-10 sm:mb-12"
        />

        <QuoteEstimator />
      </div>
    </section>
  );
}
