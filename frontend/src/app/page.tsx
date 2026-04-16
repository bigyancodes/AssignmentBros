"use client";

import { useEffect, useRef } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import Worldwide from "@/components/sections/Worldwide";
import Relax from "@/components/sections/Relax";
import Strategy from "@/components/sections/Strategy";
import Contact from "@/components/sections/Contact";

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
    <div ref={mainRef} id="top" className="min-h-screen bg-white text-gray-900 font-sans">
      <Navbar />

      <Hero />

      <Services />

      <Worldwide />

      <Relax />

      <Strategy />

      <Contact />

      <Footer />
    </div>
  );
}
