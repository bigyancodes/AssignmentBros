import type { Metadata } from "next";
import LegalPageLayout from "@/components/LegalPageLayout";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "Eligibility guidelines for revisions and refunds on AssignmentBros orders.",
  alternates: {
    canonical: `${siteConfig.url}/refund`,
  },
};

export default function RefundPolicyPage() {
  return (
    <LegalPageLayout
      title="Refund Policy"
      updatedAt="April 2026"
      summary="We aim for complete satisfaction on every order. Here is how cancellations, revisions, and refund requests are handled."
    >
      <section className="space-y-3">
        <h2 className="text-lg sm:text-xl font-bold text-gray-900">1. Cancellation Before Work Starts</h2>
        <p>
          If you cancel an order before a specialist has been assigned and work has begun, you are eligible for a full
          refund.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg sm:text-xl font-bold text-gray-900">2. Revision First Guarantee</h2>
        <p>
          If delivered work does not match your agreed rubric or instructions, we prioritize free, prompt revisions
          until the brief is properly addressed.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg sm:text-xl font-bold text-gray-900">3. Missed Deadlines or Unresolved Quality Issues</h2>
        <p>
          In the rare event we miss an agreed deadline due to our fault or cannot resolve a verified issue against your
          original requirements, a partial or full refund will be issued fairly based on the portion affected.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg sm:text-xl font-bold text-gray-900">4. How to Request a Review</h2>
        <p>
          Contact us via WhatsApp or email{" "}
          <a href={`mailto:${siteConfig.email}`} className="text-emerald-600 font-semibold hover:underline">
            {siteConfig.email}
          </a>{" "}
          with your order details within 7 days of delivery so our team can review and resolve it quickly.
        </p>
      </section>
    </LegalPageLayout>
  );
}
