import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface LegalPageLayoutProps {
  title: string;
  updatedAt: string;
  summary: string;
  children: ReactNode;
}

export default function LegalPageLayout({ title, updatedAt, summary, children }: LegalPageLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900 font-sans">
      <Navbar />

      <div className="flex-grow pt-24 sm:pt-32 pb-16 sm:pb-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:text-emerald-600 mb-6 transition-colors"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            Back to Home
          </Link>

          <header className="pb-8 mb-8 border-b border-gray-200">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-gray-900 mb-3">
              {title}
            </h1>
            <p className="text-sm sm:text-base text-gray-500 leading-relaxed mb-3">{summary}</p>
            <p className="text-xs font-medium text-gray-400">Last updated: {updatedAt}</p>
          </header>

          <article className="space-y-8 text-sm sm:text-base text-gray-600 leading-relaxed">{children}</article>
        </div>
      </div>

      <Footer />
    </div>
  );
}
