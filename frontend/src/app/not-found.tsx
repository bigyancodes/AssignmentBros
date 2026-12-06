import Link from "next/link";
import { ArrowLeft, MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { whatsappLink } from "@/config/site";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900 font-sans">
      <Navbar />

      <div className="flex-grow flex items-center justify-center px-4 sm:px-6 pt-28 pb-20">
        <div className="max-w-lg text-center">
          <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-700 tracking-wider uppercase mb-6">
            Error 404
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900 mb-4">
            Page not found
          </h1>
          <p className="text-sm sm:text-base text-gray-500 leading-relaxed mb-8">
            The page you&apos;re looking for may have been moved or doesn&apos;t exist. Head back home or message us
            directly if you need help with an assignment.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 text-white px-6 py-3 rounded-xl font-semibold text-sm transition-all w-full sm:w-auto"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              Back to Home
            </Link>
            <a
              href={whatsappLink("Hi AssignmentBros, I need help with an assignment.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 px-6 py-3 rounded-xl font-semibold text-sm transition-all w-full sm:w-auto"
            >
              <MessageCircle size={15} className="text-emerald-600" aria-hidden="true" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
