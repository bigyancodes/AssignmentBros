import type { Metadata } from "next";
import LegalPageLayout from "@/components/LegalPageLayout";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How AssignmentBros collects, uses, and protects your personal information and submitted files.",
  alternates: {
    canonical: `${siteConfig.url}/privacy`,
  },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      updatedAt="April 2026"
      summary="Your academic privacy and personal confidentiality come first. This page outlines what information we collect and how we safeguard it."
    >
      <section className="space-y-3">
        <h2 className="text-lg sm:text-xl font-bold text-gray-900">1. Information We Collect</h2>
        <p>
          When you request a quote or contact us, we collect only the details you voluntarily share—such as your name,
          email address, WhatsApp number, and assignment requirements or reference files.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg sm:text-xl font-bold text-gray-900">2. How We Use Your Information</h2>
        <p>
          We use your information strictly to prepare accurate quotes, assign your project to a suitable subject-matter
          specialist, communicate progress updates, and deliver completed drafts on schedule.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg sm:text-xl font-bold text-gray-900">3. Strict Confidentiality</h2>
        <p>
          We never sell, rent, or disclose your personal identity, university details, or submitted documents to third
          parties. Files shared with specialists are restricted to what is needed to complete your brief.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg sm:text-xl font-bold text-gray-900">4. Data Retention &amp; Deletion</h2>
        <p>
          You may request deletion of your conversation history or submitted files at any time by emailing{" "}
          <a href={`mailto:${siteConfig.email}`} className="text-emerald-600 font-semibold hover:underline">
            {siteConfig.email}
          </a>
          .
        </p>
      </section>
    </LegalPageLayout>
  );
}
