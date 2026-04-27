import type { Metadata } from "next";
import LegalPageLayout from "@/components/LegalPageLayout";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms governing the use of AssignmentBros academic support, mentoring, and editing services.",
  alternates: {
    canonical: `${siteConfig.url}/terms`,
  },
};

export default function TermsOfServicePage() {
  return (
    <LegalPageLayout
      title="Terms of Service"
      updatedAt="April 2026"
      summary="Please review these terms before requesting academic writing, coding, research, or editing support from AssignmentBros."
    >
      <section className="space-y-3">
        <h2 className="text-lg sm:text-xl font-bold text-gray-900">1. Scope of Services</h2>
        <p>
          AssignmentBros provides custom academic research, reference drafts, coding assistance, documentation, and
          editing services tailored to the requirements and rubrics you supply.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg sm:text-xl font-bold text-gray-900">2. Quotes, Deadlines &amp; Delivery</h2>
        <p>
          Every order begins with a confirmed quote and agreed deadline. Please provide complete instructions,
          referencing rules, and rubrics upfront so we can deliver accurately and on time.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg sm:text-xl font-bold text-gray-900">3. Revisions</h2>
        <p>
          Reasonable revisions that stay within the original brief and rubric are included at no extra cost. Changes
          that introduce new requirements or expand scope may require an updated quote.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg sm:text-xl font-bold text-gray-900">4. Responsible Academic Use</h2>
        <p>
          Materials provided by AssignmentBros are intended to serve as research references, study guides, and
          formatting examples. Students are responsible for complying with their institution&apos;s academic policies.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg sm:text-xl font-bold text-gray-900">5. Questions</h2>
        <p>
          For any questions regarding these terms, reach out to{" "}
          <a href={`mailto:${siteConfig.email}`} className="text-emerald-600 font-semibold hover:underline">
            {siteConfig.email}
          </a>
          .
        </p>
      </section>
    </LegalPageLayout>
  );
}
