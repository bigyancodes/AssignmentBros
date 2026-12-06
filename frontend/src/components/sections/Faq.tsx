import { ArrowRight, HelpCircle, MessageCircle } from "lucide-react";
import FaqAccordion from "@/components/FaqAccordion";
import SectionHeading from "@/components/ui/SectionHeading";
import { faqItems } from "@/data/faq";
import { whatsappLink } from "@/config/site";

export default function Faq() {
  return (
    <section id="faq" className="relative py-16 sm:py-24 lg:py-32 bg-white overflow-hidden">
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-emerald-50/30 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Common Questions"
          badgeIcon={HelpCircle}
          title="Frequently Asked"
          highlight="Questions"
          description="Everything you need to know about our turnaround times, academic standards, revisions, and privacy."
          className="mb-10 sm:mb-14"
        />

        <FaqAccordion items={faqItems} />

        <div className="mt-10 rounded-2xl bg-gray-900 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white mb-1">Still have a specific question?</h3>
            <p className="text-xs sm:text-sm text-gray-400">
              Send your rubric or question on WhatsApp and get a direct response in minutes.
            </p>
          </div>
          <a
            href={whatsappLink("Hi AssignmentBros, I have a quick question about an assignment.")}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-gray-950 px-5 py-3 rounded-xl font-bold text-sm transition-all duration-200 whitespace-nowrap w-full sm:w-auto"
          >
            <MessageCircle size={15} aria-hidden="true" />
            Ask on WhatsApp
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
