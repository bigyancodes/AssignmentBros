"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface ScrollAnimationsProps {
  children: ReactNode;
}

export default function ScrollAnimations({ children }: ScrollAnimationsProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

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
          gsap.fromTo(
            relaxAnim,
            { x: -120, opacity: 0, scale: 0.85 },
            {
              x: 0,
              opacity: 1,
              scale: 1,
              duration: 1.2,
              ease: "power3.out",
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
          gsap.fromTo(
            stratAnim,
            { x: 120, opacity: 0, scale: 0.85 },
            {
              x: 0,
              opacity: 1,
              scale: 1,
              duration: 1.2,
              ease: "power3.out",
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

        if (coursesSection && coursesHeader) {
          gsap.fromTo(
            coursesHeader,
            { y: 40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: {
                trigger: coursesSection,
                start: "top 85%",
                toggleActions: "play none none none",
              },
            }
          );
        }

        if (coursesSection && courseCards && courseCards.length > 0) {
          gsap.fromTo(
            courseCards,
            { y: 50, opacity: 0, scale: 0.96 },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.6,
              ease: "power3.out",
              stagger: 0.12,
              scrollTrigger: {
                trigger: coursesSection,
                start: "top 70%",
                toggleActions: "play none none none",
              },
            }
          );
        }
      }, containerRef);

      refreshId = setTimeout(() => ScrollTrigger.refresh(), 1000);
    }, 500);

    return () => {
      clearTimeout(timeoutId);
      if (refreshId) clearTimeout(refreshId);
      ctx?.revert();
    };
  }, []);

  return (
    <div ref={containerRef} id="top" className="min-h-screen bg-white text-gray-900 font-sans">
      {children}
    </div>
  );
}
