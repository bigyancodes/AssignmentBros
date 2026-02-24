"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, CheckCircle, Clock, Shield, Sparkles, Users, Zap } from "lucide-react";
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

const RelaxingAnimation = dynamic(() => import("@/components/RelaxingAnimationLottie"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[400px] flex items-center justify-center">
      <div className="w-10 h-10 border-2 border-blue-300 border-t-blue-600 rounded-full animate-spin" />
    </div>
  ),
});

const SocialStrategyAnimation = dynamic(() => import("@/components/SocialStrategyLottie"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[400px] flex items-center justify-center">
      <div className="w-10 h-10 border-2 border-purple-300 border-t-purple-600 rounded-full animate-spin" />
    </div>
  ),
});

const AGENCY_WHATSAPP_NUMBER = "9779800000000";

export default function Home() {
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx: any;

    const initGSAP = async () => {
      const gsapModule = await import("gsap");
      const scrollTriggerModule = await import("gsap/ScrollTrigger");
      const gsap = gsapModule.default;
      const ScrollTrigger = scrollTriggerModule.ScrollTrigger;

      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        /* ── Section 2: Relaxing Lottie slide-in ── */
        const relaxSection = document.getElementById("relax-section");
        const relaxAnim = document.getElementById("relax-anim");

        if (relaxSection && relaxAnim) {
          gsap.fromTo(relaxAnim,
            { x: -150, opacity: 0, scale: 0.8 },
            {
              x: 0, opacity: 1, scale: 1,
              duration: 1.2, ease: "power3.out",
              scrollTrigger: {
                trigger: relaxSection,
                start: "top 80%",
                toggleActions: "play none none none",
              },
            }
          );
        }

        /* ── Section 3: Strategy Lottie slide-in ── */
        const stratSection = document.getElementById("strategy-section");
        const stratAnim = document.getElementById("strategy-anim");

        if (stratSection && stratAnim) {
          gsap.fromTo(stratAnim,
            { x: 150, opacity: 0, scale: 0.8 },
            {
              x: 0, opacity: 1, scale: 1,
              duration: 1.2, ease: "power3.out",
              scrollTrigger: {
                trigger: stratSection,
                start: "top 80%",
                toggleActions: "play none none none",
              },
            }
          );
        }
      }, mainRef);
    };

    initGSAP();
    return () => { ctx?.revert(); };
  }, []);

  return (
    <div ref={mainRef} className="min-h-screen bg-white text-gray-900 font-sans">
      <Navbar />

      {/* ══════════════════════════════════════════
          Hero Section
      ══════════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center pt-24 pb-20 lg:pt-0 lg:pb-0">
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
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
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-100 mb-6 animate-fade-in shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="text-xs font-bold text-emerald-700 tracking-wider">
                  AVAILABLE 24/7 FOR NEW PROJECTS
                </span>
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-[1.1] animate-slide-up text-gray-900">
                <span className="block">Stop stressing</span>
                <span className="block">over your</span>
                <span className="block">assignments.</span>
              </h1>

              <p className="text-lg text-gray-500 mb-10 leading-relaxed max-w-lg animate-slide-up" style={{ animationDelay: "0.1s" }}>
                Expert-crafted essays, coding projects, and dissertations — delivered on time, every time. Guaranteed plagiarism-free.
              </p>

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
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          Section 2 – Relax & Unwind (scroll-driven)
      ══════════════════════════════════════════ */}
      <section id="relax-section" className="relative py-28 lg:py-36 bg-gray-50 border-t border-gray-100 overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-100/30 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-indigo-100/20 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center" style={{ perspective: "1000px" }}>
            {/* Left: Relaxing Lottie */}
            <div id="relax-anim" className="order-1 flex justify-center items-center w-full pointer-events-none will-change-transform">
              <RelaxingAnimation />
            </div>

            {/* Right: Text */}
            <div className="order-2 max-w-xl">
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 mb-6 shadow-sm">
                <span className="text-xs font-bold text-blue-700 tracking-wider uppercase">
                  Your Peace of Mind
                </span>
              </div>

              <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-6 text-gray-900 leading-[1.2]">
                We handle the work. <br className="hidden sm:block" />
                <span className="text-blue-600">You take a break.</span>
              </h2>

              <p className="text-lg text-gray-500 mb-8 leading-relaxed">
                Once you hand over your requirements, our experts take complete ownership. From initial research to the final polished draft, we ensure every detail meets your standards—leaving you free to relax and catch your breath.
              </p>

              <div className="space-y-4 mb-10">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center mt-1">
                    <CheckCircle size={14} className="text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Guaranteed Quality</h4>
                    <p className="text-sm text-gray-500">Every piece of work goes through rigorous quality checks.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center mt-1">
                    <Clock size={14} className="text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Always on Schedule</h4>
                    <p className="text-sm text-gray-500">We respect your deadlines so you never have to worry about late submissions.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          Section 3 – Exam Preparation (scroll-driven)
      ══════════════════════════════════════════ */}
      <section id="strategy-section" className="relative py-28 lg:py-36 bg-white border-t border-gray-100 overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-purple-100/20 rounded-full blur-3xl translate-x-1/3 -translate-y-1/2 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-violet-50/40 rounded-full blur-3xl -translate-x-1/2 translate-y-1/4 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center" style={{ perspective: "1000px" }}>
            {/* Left: Text */}
            <div className="order-2 lg:order-1 max-w-xl">
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-purple-50 border border-purple-100 mb-6 shadow-sm">
                <span className="text-xs font-bold text-purple-700 tracking-wider uppercase">
                  Strategic Approach
                </span>
              </div>

              <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-6 text-gray-900 leading-[1.2]">
                Built with a <br className="hidden sm:block" />
                <span className="text-purple-600">winning strategy.</span>
              </h2>

              <p className="text-lg text-gray-500 mb-8 leading-relaxed">
                We don&apos;t just write—we strategize. Every assignment is approached with careful research, critical thinking, and a structured plan to ensure top marks and academic excellence.
              </p>

              <div className="space-y-4 mb-10">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-100 flex items-center justify-center mt-1">
                    <Users size={14} className="text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Subject-Matter Experts</h4>
                    <p className="text-sm text-gray-500">Your work is handled by specialists in their respective fields.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-100 flex items-center justify-center mt-1">
                    <Zap size={14} className="text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Research-Driven Results</h4>
                    <p className="text-sm text-gray-500">Every project is backed by thorough research and precise referencing.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-100 flex items-center justify-center mt-1">
                    <Shield size={14} className="text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">100% Confidential</h4>
                    <p className="text-sm text-gray-500">Your privacy is our top concern. We never share your data.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Exam Preparation Lottie */}
            <div id="strategy-anim" className="order-1 lg:order-2 flex justify-center items-center w-full pointer-events-none will-change-transform">
              <SocialStrategyAnimation />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
