"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, BookOpen, CheckCircle, Clock, Code, FileText, Globe, GraduationCap, Mail, MapPin, MessageCircle, PenTool, Phone, Search, Send, Shield, Sparkles, Users, Zap } from "lucide-react";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import CountryTabs from "@/components/CountryTabs";
import Footer from "@/components/Footer";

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
      <div className="w-10 h-10 border-2 border-emerald-300 border-t-emerald-600 rounded-full animate-spin" />
    </div>
  ),
});

const SocialStrategyAnimation = dynamic(() => import("@/components/SocialStrategyLottie"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[400px] flex items-center justify-center">
      <div className="w-10 h-10 border-2 border-gray-300 border-t-gray-600 rounded-full animate-spin" />
    </div>
  ),
});

const ContactUsAnimation = dynamic(() => import("@/components/ContactUsLottie"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[300px] flex items-center justify-center">
      <div className="w-10 h-10 border-2 border-gray-300 border-t-gray-600 rounded-full animate-spin" />
    </div>
  ),
});

const AGENCY_WHATSAPP_NUMBER = "9779800000000";

export default function Home() {
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx: { revert: () => void } | undefined;
    let refreshId: ReturnType<typeof setTimeout> | undefined;

    const timeoutId = setTimeout(async () => {
      const gsapModule = await import("gsap");
      const scrollTriggerModule = await import("gsap/ScrollTrigger");
      const gsap = gsapModule.default;
      const ScrollTrigger = scrollTriggerModule.ScrollTrigger;

      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        const relaxSection = document.getElementById("relax-section");
        const relaxAnim = document.getElementById("relax-anim");

        if (relaxSection && relaxAnim) {
          gsap.fromTo(relaxAnim,
            { x: -120, opacity: 0, scale: 0.85 },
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

        const stratSection = document.getElementById("strategy-section");
        const stratAnim = document.getElementById("strategy-anim");

        if (stratSection && stratAnim) {
          gsap.fromTo(stratAnim,
            { x: 120, opacity: 0, scale: 0.85 },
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

        const coursesSection = document.getElementById("global-courses-section");
        const coursesHeader = coursesSection?.querySelector(".section-header");
        const courseCards = coursesSection?.querySelectorAll(".course-card");
        const coursesCta = coursesSection?.querySelector(".section-cta");

        if (coursesSection && coursesHeader) {
          gsap.fromTo(coursesHeader,
            { y: 40, opacity: 0 },
            {
              y: 0, opacity: 1,
              duration: 0.8, ease: "power3.out",
              scrollTrigger: {
                trigger: coursesSection,
                start: "top 85%",
                toggleActions: "play none none none",
              },
            }
          );
        }

        if (coursesSection && courseCards && courseCards.length > 0) {
          gsap.fromTo(courseCards,
            { y: 50, opacity: 0, scale: 0.96 },
            {
              y: 0, opacity: 1, scale: 1,
              duration: 0.6, ease: "power3.out",
              stagger: 0.12,
              scrollTrigger: {
                trigger: coursesSection,
                start: "top 70%",
                toggleActions: "play none none none",
              },
            }
          );
        }

        if (coursesSection && coursesCta) {
          gsap.fromTo(coursesCta,
            { y: 30, opacity: 0 },
            {
              y: 0, opacity: 1,
              duration: 0.7, ease: "power3.out",
              scrollTrigger: {
                trigger: coursesCta,
                start: "top 90%",
                toggleActions: "play none none none",
              },
            }
          );
        }
      }, mainRef);

      refreshId = setTimeout(() => ScrollTrigger.refresh(), 1000);
    }, 500);

    return () => {
      clearTimeout(timeoutId);
      if (refreshId) clearTimeout(refreshId);
      ctx?.revert();
    };
  }, []);

  return (
    <div ref={mainRef} className="min-h-screen bg-white text-gray-900 font-sans">
      <Navbar />

      {/* ── Hero Section ── */}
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

      {/* ── Services Section ── */}
      <section id="services" className="relative py-28 lg:py-36 overflow-hidden" style={{ background: "linear-gradient(180deg, #f8fafb 0%, #f1f5f4 100%)" }}>
        {/* Decorative blurs — matching site pattern */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-50/50 rounded-full blur-3xl translate-x-1/3 -translate-y-1/4 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-50/30 rounded-full blur-3xl -translate-x-1/3 translate-y-1/3 pointer-events-none" />
        <div
          className="absolute inset-0 opacity-[0.35] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(#e5e7eb 1px, transparent 1px), linear-gradient(90deg, #e5e7eb 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-16 lg:mb-20">
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-gray-900 mb-6 shadow-sm">
              <Sparkles size={12} className="text-emerald-400" />
              <span className="text-xs font-bold text-white tracking-wider uppercase">
                What We Do Best
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-5 text-gray-900 leading-[1.15]">
              Services{" "}
              <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">We Offer</span>
            </h2>
            <p className="text-gray-500 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Comprehensive academic support for all your educational needs — delivered with guaranteed quality, confidentiality, and precision.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {[
              {
                icon: FileText,
                title: "Assignment Writing",
                subtitle: "Essays, Case Studies, Coursework & Research Papers",
                features: ["APA/MLA Format", "Plagiarism-Free", "Expert Writers"],
              },
              {
                icon: GraduationCap,
                title: "Final Year Projects",
                subtitle: "BSc, BIT, BBA, MBA & Engineering Projects",
                features: ["Complete Documentation", "Code Implementation", "Presentation Support"],
              },
              {
                icon: Search,
                title: "Research & Thesis",
                subtitle: "Proposal to full draft with methodology",
                features: ["Literature Review", "Data Analysis", "Citation Formatting"],
              },
              {
                icon: Code,
                title: "Coding Projects",
                subtitle: "Python, Java, C++, Web Dev & Mobile Apps",
                features: ["Clean Code", "Documentation", "Testing Included"],
              },
              {
                icon: BookOpen,
                title: "Report Writing",
                subtitle: "Professional academic & field reports",
                features: ["Professional Format", "Data Visualization", "Executive Summary"],
              },
              {
                icon: PenTool,
                title: "Editing & Proofreading",
                subtitle: "Grammar, structure & clarity improvement",
                features: ["Grammar Check", "Structure Review", "Clarity Enhancement"],
              },
            ].map((service) => (
              <div
                key={service.title}
                className="group glass-panel rounded-2xl p-7 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300"
              >
                {/* Icon — gray-900 bg with emerald icon, matching Strategy section */}
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-gray-900 mb-5">
                  <service.icon size={20} className="text-emerald-400" />
                </div>

                {/* Title & Subtitle */}
                <h3 className="text-[17px] font-bold text-gray-900 mb-1.5">
                  {service.title}
                </h3>
                <p className="text-sm text-gray-500 mb-5 leading-relaxed">
                  {service.subtitle}
                </p>

                {/* Features */}
                <div className="space-y-2.5">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2.5">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center">
                        <CheckCircle size={11} className="text-emerald-600" />
                      </div>
                      <span className="text-sm text-gray-600 font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Assignment Help Worldwide ── */}
      {(() => {
        const countries = [
          {
            id: "au",
            flagUrl: "https://flagcdn.com/w80/au.png",
            title: "Australia",
            description: "Our top market — we specialize in Australian university standards, grading rubrics, and Harvard/APA referencing styles. From the Group of Eight to regional universities, we deliver A-grade work.",
            programs: ["Nursing & Healthcare", "Information Technology", "Business Management", "Engineering & Mining", "Accounting & Finance", "Hospitality & Tourism"],
            stats: [{ value: "15+", label: "AU Students" }, { value: "Group of 8", label: "Universities" }, { value: "Harvard/APA", label: "Referencing" }],
          },
          {
            id: "np",
            flagUrl: "https://flagcdn.com/w80/np.png",
            title: "Nepal",
            description: "As our home base, we understand TU, PU, and KU curricula inside out. We handle everything from BBA coursework to BSc CSIT final year projects with precision.",
            programs: ["BBA, BIM & BBS Programs", "BSc CSIT & BIT Projects", "MBA & MBS Assignments", "TU, PU & KU Courses", "Final Year Projects", "Lab Reports & Viva Prep"],
            stats: [{ value: "25+", label: "NP Students" }, { value: "TU/PU/KU", label: "Universities" }, { value: "All Formats", label: "Supported" }],
          },
          {
            id: "gb",
            flagUrl: "https://flagcdn.com/w80/gb.png",
            title: "United Kingdom",
            description: "We follow UK academic conventions — OSCOLA, Harvard UK, and NHS standards. Our writers are experienced with Russell Group university expectations.",
            programs: ["Law & Criminology", "Psychology", "Healthcare & NHS Studies", "Computer Science", "MBA Programs", "Education & Teaching"],
            stats: [{ value: "12+", label: "UK Students" }, { value: "Russell Group", label: "Standard" }, { value: "OSCOLA/Harvard", label: "Referencing" }],
          },
          {
            id: "us",
            flagUrl: "https://flagcdn.com/w80/us.png",
            title: "United States",
            description: "From Ivy League to community colleges, we master APA 7th edition, Chicago style, and MLA formats. Every paper meets rigorous US academic integrity standards.",
            programs: ["Data Science & AI", "Cybersecurity", "Marketing & Communications", "Education & Teaching", "Public Health", "Business Administration"],
            stats: [{ value: "10+", label: "US Students" }, { value: "Ivy to CC", label: "Range" }, { value: "APA/MLA", label: "Referencing" }],
          },
          {
            id: "eu",
            flagUrl: "https://flagcdn.com/w80/eu.png",
            title: "Europe",
            description: "We support students across Germany, France, Netherlands, and more — adapting to Bologna Process standards and diverse European academic expectations.",
            programs: ["Hospitality & Tourism", "Environmental Science", "Architecture & Design", "Economics & Policy", "Media & Film Studies", "International Relations"],
            stats: [{ value: "5+", label: "EU Students" }, { value: "Bologna", label: "Process" }, { value: "Multi-Lingual", label: "Support" }],
          },
          {
            id: "ae",
            flagUrl: "https://flagcdn.com/w80/ae.png",
            title: "Middle East & Asia",
            description: "We cater to students in UAE, Saudi Arabia, Singapore, Malaysia, and beyond — covering globally ranked universities and region-specific program requirements.",
            programs: ["Banking & Finance", "Supply Chain & Logistics", "Petroleum Engineering", "Tourism Management", "Pharmacy & Biotech", "Civil Engineering"],
            stats: [{ value: "3+", label: "Students" }, { value: "QS-Ranked", label: "Universities" }, { value: "24/7", label: "Availability" }],
          },
        ];

        return (
          <section id="global-courses-section" className="relative py-28 lg:py-36 overflow-hidden bg-white">
            {/* Decorative */}
            <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-gray-50 rounded-full blur-3xl translate-x-1/3 -translate-y-1/2 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-emerald-50/20 rounded-full blur-3xl -translate-x-1/2 translate-y-1/4 pointer-events-none" />

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* Section Header */}
              <div className="section-header text-center mb-14">
                <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-gray-900 mb-6 shadow-sm">
                  <Globe size={12} className="text-emerald-400" />
                  <span className="text-xs font-bold text-white tracking-wider uppercase">
                    Trusted Worldwide
                  </span>
                </div>
                <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-5 text-gray-900 leading-[1.15]">
                  Assignment Help{" "}
                  <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">Worldwide</span>
                </h2>
                <p className="text-gray-500 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
                  Expert assignment help tailored to each university&apos;s standards, grading criteria, and referencing styles.
                </p>
              </div>

              {/* Country Tabs */}
              <CountryTabs countries={countries} whatsappNumber={AGENCY_WHATSAPP_NUMBER} />
            </div>
          </section>
        );
      })()}

      {/* ── Section 2: Relax & Unwind ── */}
      <section id="relax-section" className="relative py-28 lg:py-36 overflow-hidden" style={{ background: "linear-gradient(180deg, #f8fafb 0%, #f1f5f4 100%)" }}>
        <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-50/50 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-emerald-50/30 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div id="relax-anim" className="order-1 flex justify-center items-center w-full pointer-events-none will-change-transform">
              <RelaxingAnimation />
            </div>

            <div className="order-2 max-w-xl">
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-200/60 mb-6 shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="text-xs font-bold text-emerald-700 tracking-wider uppercase">
                  Your Peace of Mind
                </span>
              </div>

              <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-6 text-gray-900 leading-[1.15]">
                Leave your work <br className="hidden sm:block" />
                <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">in our hands.</span>
              </h2>

              <p className="text-base sm:text-lg text-gray-500 mb-8 leading-relaxed">
                Once you hand over your requirements, our experts take complete ownership. From initial research to the final polished draft, we ensure every detail meets your standards—leaving you free to relax and catch your breath.
              </p>

              <div className="space-y-5 mb-10">
                <div className="flex items-start gap-3.5">
                  <div className="flex-shrink-0 w-7 h-7 rounded-lg bg-emerald-100 flex items-center justify-center mt-0.5">
                    <CheckCircle size={15} className="text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm">Guaranteed Quality</h4>
                    <p className="text-sm text-gray-500 leading-relaxed">Every piece of work goes through rigorous quality checks.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <div className="flex-shrink-0 w-7 h-7 rounded-lg bg-emerald-100 flex items-center justify-center mt-0.5">
                    <Clock size={15} className="text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm">Always on Schedule</h4>
                    <p className="text-sm text-gray-500 leading-relaxed">We respect your deadlines so you never have to worry about late submissions.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Section 3: Exam Preparation ── */}
      <section id="strategy-section" className="relative py-28 lg:py-36 bg-white overflow-hidden">
        <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-gray-50 rounded-full blur-3xl translate-x-1/3 -translate-y-1/2 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-emerald-50/20 rounded-full blur-3xl -translate-x-1/2 translate-y-1/4 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="order-2 lg:order-1 max-w-xl">
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-gray-900 mb-6 shadow-sm">
                <Sparkles size={12} className="text-emerald-400" />
                <span className="text-xs font-bold text-white tracking-wider uppercase">
                  Strategic Approach
                </span>
              </div>

              <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-6 text-gray-900 leading-[1.15]">
                Built with a <br className="hidden sm:block" />
                <span className="bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">winning strategy.</span>
              </h2>

              <p className="text-base sm:text-lg text-gray-500 mb-8 leading-relaxed">
                We don&apos;t just write—we strategize. Every assignment is approached with careful research, critical thinking, and a structured plan to ensure top marks and academic excellence.
              </p>

              <div className="space-y-5 mb-10">
                <div className="flex items-start gap-3.5">
                  <div className="flex-shrink-0 w-7 h-7 rounded-lg bg-gray-900 flex items-center justify-center mt-0.5">
                    <Users size={14} className="text-emerald-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm">Subject-Matter Experts</h4>
                    <p className="text-sm text-gray-500 leading-relaxed">Your work is handled by specialists in their respective fields.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <div className="flex-shrink-0 w-7 h-7 rounded-lg bg-gray-900 flex items-center justify-center mt-0.5">
                    <Zap size={14} className="text-emerald-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm">Research-Driven Results</h4>
                    <p className="text-sm text-gray-500 leading-relaxed">Every project is backed by thorough research and precise referencing.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <div className="flex-shrink-0 w-7 h-7 rounded-lg bg-gray-900 flex items-center justify-center mt-0.5">
                    <Shield size={14} className="text-emerald-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm">100% Confidential</h4>
                    <p className="text-sm text-gray-500 leading-relaxed">Your privacy is our top concern. We never share your data.</p>
                  </div>
                </div>
              </div>
            </div>

            <div id="strategy-anim" className="order-1 lg:order-2 flex justify-center items-center w-full pointer-events-none will-change-transform">
              <SocialStrategyAnimation />
            </div>
          </div>
        </div>
      </section>

      {/* ── Contact Us Section ── */}
      <section id="contact-section" className="relative py-16 lg:py-20 overflow-hidden bg-white">
        {/* Decorative */}
        <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-emerald-50/40 rounded-full blur-3xl -translate-x-1/3 -translate-y-1/4 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-gray-50 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header — centered */}
          <div className="text-center mb-10 lg:mb-12">
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-gray-900 mb-4 shadow-sm">
              <MessageCircle size={12} className="text-emerald-400" />
              <span className="text-xs font-bold text-white tracking-wider uppercase">
                Get In Touch
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4 text-gray-900 leading-[1.15]">
              Let&apos;s Talk About Your{" "}
              <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">Assignment</span>
            </h2>
            <p className="text-gray-500 text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
              Have a deadline approaching? Reach out and we&apos;ll get back to you within minutes.
            </p>
          </div>

          {/* Lottie (left) + Form (right) — top aligned */}
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start mb-10">
            {/* Left — Lottie Animation */}
            <div className="hidden lg:flex items-start justify-center pointer-events-none pt-4">
              <div className="w-full max-w-[440px]">
                <ContactUsAnimation />
              </div>
            </div>

            {/* Right — Contact Form */}
            <div className="rounded-2xl border border-gray-100 bg-gradient-to-br from-white to-gray-50/60 shadow-[0_2px_8px_rgba(0,0,0,0.04),0_8px_30px_rgba(0,0,0,0.05)] p-6 sm:p-8">
              <h3 className="text-lg font-bold text-gray-900 mb-1">Send Us a Message</h3>
              <p className="text-gray-500 text-xs mb-5">We&apos;ll get back to you shortly.</p>

              <form
                className="space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  const data = new FormData(e.currentTarget);
                  const lines = [
                    `Hi AssignmentBros, I'm ${data.get("name")}.`,
                    `Email: ${data.get("email")}`,
                    data.get("subject") ? `Subject: ${data.get("subject")}` : null,
                    "",
                    String(data.get("message") ?? ""),
                  ].filter((line) => line !== null);
                  const url = `https://wa.me/${AGENCY_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
                  window.open(url, "_blank", "noopener,noreferrer");
                }}
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-gray-700 mb-1.5">Full Name</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      placeholder="John Doe"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 bg-white text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400 transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-gray-700 mb-1.5">Email</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      placeholder="john@university.edu"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 bg-white text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-semibold text-gray-700 mb-1.5">Subject</label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="e.g. Need help with Nursing Assignment"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 bg-white text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400 transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-gray-700 mb-1.5">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={3}
                    placeholder="Subject, deadline, word count, special requirements..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 bg-white text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400 transition-all resize-none"
                  />
                </div>

                <div className="flex items-center gap-4 pt-1">
                  <button
                    type="submit"
                    className="group inline-flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5 shadow-lg cursor-pointer"
                  >
                    <Send size={14} />
                    Send Message
                    <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                  <p className="text-xs text-gray-400">
                    Or <span className="font-semibold text-gray-600">WhatsApp</span> for instant reply
                  </p>
                </div>
              </form>
            </div>
          </div>

          {/* Contact Info — 4-column row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {/* WhatsApp */}
            <a
              href={`https://wa.me/${AGENCY_WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3.5 p-4 rounded-xl bg-gray-900 text-white hover:-translate-y-0.5 transition-all duration-300 shadow-md hover:shadow-lg"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-emerald-500 flex items-center justify-center shadow-md shadow-emerald-500/25">
                <Phone size={16} className="text-white" />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-bold">WhatsApp</h3>
                <p className="text-gray-400 text-xs">Instant reply</p>
              </div>
            </a>

            {/* Email */}
            <a
              href="mailto:contact@assignmentbros.com"
              className="group flex items-center gap-3.5 p-4 rounded-xl bg-gray-50 border border-gray-100 hover:-translate-y-0.5 hover:shadow-md transition-all duration-300"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gray-900 flex items-center justify-center">
                <Mail size={16} className="text-emerald-400" />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-gray-900">Email</h3>
                <p className="text-emerald-600 text-xs font-semibold truncate">contact@assignmentbros.com</p>
              </div>
            </a>

            {/* 24/7 */}
            <div className="flex items-center gap-3.5 p-4 rounded-xl bg-gray-50 border border-gray-100">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gray-900 flex items-center justify-center">
                <Clock size={16} className="text-emerald-400" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-gray-900">24/7</h3>
                <p className="text-gray-500 text-xs">Always online</p>
              </div>
            </div>

            {/* Global */}
            <div className="flex items-center gap-3.5 p-4 rounded-xl bg-gray-50 border border-gray-100">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gray-900 flex items-center justify-center">
                <MapPin size={16} className="text-emerald-400" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-gray-900">Global</h3>
                <p className="text-gray-500 text-xs">Nepal • AU • UK</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
