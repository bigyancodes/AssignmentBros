import { Quote, Star } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { PLACEHOLDER_REVIEWS_NOTE, studentReviews } from "@/data/reviews";

export default function Reviews() {
  return (
    <section
      id="reviews"
      className="relative py-16 sm:py-24 lg:py-32 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #f8fafb 0%, #f1f5f4 100%)" }}
    >
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-50/50 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gray-100/60 rounded-full blur-3xl -translate-x-1/3 translate-y-1/3 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Student Feedback"
          badgeIcon={Star}
          title="Trusted by Students"
          highlight="Everywhere"
          description="See how students across Australia, Nepal, the UK, and the US use AssignmentBros to meet tough deadlines."
          className="mb-10 sm:mb-14"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {studentReviews.map((review) => (
            <article
              key={review.id}
              className="glass-panel rounded-2xl p-6 sm:p-7 flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        size={15}
                        className="fill-emerald-500 text-emerald-500"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-100 px-2.5 py-0.5 rounded-full">
                    {review.service}
                  </span>
                </div>

                <Quote size={18} className="text-emerald-300 mb-2" aria-hidden="true" />
                <p className="text-sm text-gray-600 leading-relaxed mb-6">&ldquo;{review.quote}&rdquo;</p>
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-sm font-bold text-gray-900 truncate">{review.student}</div>
                  <div className="text-xs text-gray-500 truncate">{review.program}</div>
                </div>
                <span className="text-[11px] font-medium text-gray-400 whitespace-nowrap">{review.region}</span>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-gray-400">{PLACEHOLDER_REVIEWS_NOTE}</p>
      </div>
    </section>
  );
}
