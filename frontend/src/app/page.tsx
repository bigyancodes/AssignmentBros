"use client";

import { ArrowRight, CheckCircle, Clock, Shield, Sparkles } from "lucide-react";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";

const RiveAnimation = dynamic(() => import("@/components/RiveAnimation"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-[350px] flex items-center justify-center">
      <div className="w-10 h-10 border-2 border-gray-300 border-t-gray-600 rounded-full animate-spin" />
    </div>
  ),
});

const AGENCY_WHATSAPP_NUMBER = "9779800000000";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900 overflow-hidden font-sans">
      <Navbar />
      {/* ── Hero Section ── */}
      <section className="relative min-h-screen flex items-center pt-24 pb-20 lg:pt-0 lg:pb-0">
        {/* Background Effects (Clean Light Theme) */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          {/* Subtle grid overlay */}
          <div
            className="absolute inset-0 opacity-[0.4]"
            style={{
              backgroundImage:
                "linear-gradient(#f0f0f0 1px, transparent 1px), linear-gradient(90deg, #f0f0f0 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: Text content */}
            <div className="max-w-xl order-2 lg:order-1 mt-10 lg:mt-0">
              {/* Status badge */}
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-100 mb-6 animate-fade-in shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="text-xs font-bold text-emerald-700 tracking-wider">
                  AVAILABLE 24/7 FOR NEW PROJECTS
                </span>
              </div>

              {/* Heading */}
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-[1.1] animate-slide-up text-gray-900">
                <span className="block">Stop stressing</span>
                <span className="block">over your</span>
                <span className="block">assignments.</span>
              </h1>

              {/* Sub-heading */}
              <p className="text-lg text-gray-500 mb-10 leading-relaxed max-w-lg animate-slide-up" style={{ animationDelay: "0.1s" }}>
                Expert-crafted essays, coding projects, and dissertations — delivered on time, every time. Guaranteed plagiarism-free.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-start gap-4 mb-10 animate-slide-up" style={{ animationDelay: "0.2s" }}>
                <a
                  href={`https://wa.me/${AGENCY_WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex items-center justify-center gap-2.5 bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 rounded-xl font-semibold text-base transition-all duration-300 hover:-translate-y-0.5 shadow-lg w-full sm:w-auto"
                >
                  <Sparkles size={18} className="opacity-70" />
                  Get Free Quote
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </a>

                <a
                  href={`https://wa.me/${AGENCY_WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 text-gray-700 bg-white hover:bg-gray-50 px-8 py-4 rounded-xl font-semibold text-base border border-gray-200 transition-all duration-300 hover:-translate-y-0.5 w-full sm:w-auto"
                >
                  <svg className="w-5 h-5 text-[#25D366]" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  WhatsApp Us
                </a>
              </div>

              {/* Trust badges */}
              <div className="flex flex-wrap gap-6 animate-slide-up" style={{ animationDelay: "0.3s" }}>
                <div className="flex items-center gap-2 text-gray-500 text-sm font-medium">
                  <div className="flex items-center justify-center w-5 h-5 rounded-full bg-gray-100 text-gray-500">
                    <Shield size={12} />
                  </div>
                  <span>Zero Plagiarism</span>
                </div>
                <div className="flex items-center gap-2 text-gray-500 text-sm font-medium">
                  <div className="flex items-center justify-center w-5 h-5 rounded-full bg-gray-100 text-gray-500">
                    <Clock size={12} />
                  </div>
                  <span>On-Time Delivery</span>
                </div>
                <div className="flex items-center gap-2 text-gray-500 text-sm font-medium">
                  <div className="flex items-center justify-center w-5 h-5 rounded-full bg-gray-100 text-gray-500">
                    <CheckCircle size={12} />
                  </div>
                  <span>Expert Writers</span>
                </div>
              </div>
            </div>

            {/* Right: Rive Animation */}
            <div className="order-1 lg:order-2 flex items-center justify-center relative animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <div className="relative w-full aspect-square flex items-center justify-center">
                <div className="relative w-full h-full z-10">
                  <RiveAnimation />
                </div>
              </div>
            </div>
          </div >
        </div >
      </section >
    </div >
  );
}
