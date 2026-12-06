"use client";

import { useState, useEffect, useRef, useCallback, type KeyboardEvent } from "react";
import Image from "next/image";
import { CheckCircle, ArrowRight, Sparkles } from "lucide-react";
import type { Country } from "@/data/countries";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface CountryTabsProps {
    readonly countries: Country[];
    readonly whatsappNumber: string;
}

export default function CountryTabs({ countries, whatsappNumber }: CountryTabsProps) {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isAutoCycling, setIsAutoCycling] = useState(true);
    const [isPaused, setIsPaused] = useState(false);
    const reducedMotion = useReducedMotion();
    const intervalRef = useRef<NodeJS.Timeout | null>(null);
    const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

    const active = countries[activeIndex] ?? countries[0];
    const shouldCycle = isAutoCycling && !isPaused && !reducedMotion;

    // Auto-cycle logic
    const startAutoCycle = useCallback(() => {
        if (intervalRef.current) clearInterval(intervalRef.current);
        intervalRef.current = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % countries.length);
        }, 5000);
    }, [countries.length]);

    useEffect(() => {
        if (shouldCycle) {
            startAutoCycle();
        }
        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, [shouldCycle, startAutoCycle]);

    // Handle manual tab click — stop auto-cycling
    const handleTabClick = (index: number) => {
        setIsAutoCycling(false);
        if (intervalRef.current) clearInterval(intervalRef.current);
        setActiveIndex(index);
    };

    const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
        let nextIndex: number | null = null;
        if (event.key === "ArrowRight") nextIndex = (index + 1) % countries.length;
        else if (event.key === "ArrowLeft") nextIndex = (index - 1 + countries.length) % countries.length;
        else if (event.key === "Home") nextIndex = 0;
        else if (event.key === "End") nextIndex = countries.length - 1;

        if (nextIndex !== null) {
            event.preventDefault();
            handleTabClick(nextIndex);
            tabRefs.current[nextIndex]?.focus();
        }
    };

    return (
        <div
            className="course-card"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
        >
            {/* ── Tab bar ── */}
            <div
                role="tablist"
                aria-label="Supported countries and regions"
                className="flex sm:flex-wrap sm:justify-center gap-2 sm:gap-3 mb-8 sm:mb-10 overflow-x-auto pb-2 sm:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0 no-scrollbar snap-x snap-mandatory"
            >
                {countries.map((country, index) => {
                    const isActive = index === activeIndex;
                    return (
                        <button
                            key={country.id}
                            ref={(el) => {
                                tabRefs.current[index] = el;
                            }}
                            type="button"
                            role="tab"
                            tabIndex={isActive ? 0 : -1}
                            aria-selected={isActive}
                            aria-controls={`country-panel-${country.id}`}
                            id={`country-tab-${country.id}`}
                            onClick={() => handleTabClick(index)}
                            onKeyDown={(e) => handleTabKeyDown(e, index)}
                            className={`
                group relative flex-shrink-0 snap-start flex items-center gap-2 sm:gap-2.5 px-3.5 sm:px-5 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-semibold
                transition-all duration-300 cursor-pointer border overflow-hidden
                ${isActive
                                    ? "bg-gray-900 text-white border-gray-900 shadow-lg shadow-gray-900/20"
                                    : "bg-white text-gray-600 border-gray-200 hover:border-emerald-300 hover:text-gray-900 hover:shadow-md"
                                }
              `}
                        >
                            {/* Progress bar for auto-cycling */}
                            {isActive && shouldCycle && (
                                <div
                                    className="absolute bottom-0 left-0 h-[3px] bg-emerald-400 rounded-full"
                                    style={{
                                        animation: "tabProgress 5s linear",
                                        width: "100%",
                                    }}
                                />
                            )}
                            <div className={`relative w-7 h-5 rounded overflow-hidden flex-shrink-0 ring-1 ${isActive ? "ring-white/20" : "ring-gray-200"}`}>
                                <Image
                                    src={country.flagUrl}
                                    alt={`${country.title} flag`}
                                    fill
                                    sizes="28px"
                                    className="object-cover"
                                />
                            </div>
                            <span className="whitespace-nowrap">{country.title}</span>
                        </button>
                    );
                })}
            </div>

            {/* ── Content panel ── */}
            <div
                key={active.id}
                role="tabpanel"
                id={`country-panel-${active.id}`}
                aria-labelledby={`country-tab-${active.id}`}
                className="rounded-2xl border border-gray-100 bg-gradient-to-br from-white to-gray-50/80 shadow-[0_2px_8px_rgba(0,0,0,0.04),0_12px_40px_rgba(0,0,0,0.06)] overflow-hidden"
                style={{ animation: "fadeSlideUp 0.4s ease-out" }}
            >
                {/* Top accent bar */}
                <div className="h-1 bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-600" />

                <div className="p-5 sm:p-8 lg:p-12">
                    <div className="grid lg:grid-cols-[1fr_auto] gap-8 sm:gap-10 lg:gap-16 items-start">
                        {/* Left: Info */}
                        <div>
                            {/* Title row */}
                            <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-5">
                                <div className="relative w-11 h-8 sm:w-14 sm:h-10 rounded-lg overflow-hidden shadow-md ring-1 ring-gray-200 flex-shrink-0">
                                    <Image
                                        src={active.flagUrl}
                                        alt={`${active.title} flag`}
                                        fill
                                        sizes="56px"
                                        className="object-cover"
                                    />
                                </div>
                                <h3 className="text-xl sm:text-3xl font-extrabold text-gray-900">{active.title}</h3>
                            </div>

                            {/* Description */}
                            <p className="text-gray-500 text-sm sm:text-base leading-relaxed mb-6 sm:mb-8 max-w-xl">
                                {active.description}
                            </p>

                            {/* Programs */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 sm:gap-y-3">
                                {active.programs.map((program) => (
                                    <div key={program} className="flex items-center gap-3">
                                        <div className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center">
                                            <CheckCircle size={12} className="text-emerald-600" />
                                        </div>
                                        <span className="text-sm text-gray-700 font-medium">{program}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right: Stats + CTA */}
                        <div className="flex flex-col gap-4 lg:min-w-[210px]">
                            <div className="grid grid-cols-3 lg:grid-cols-1 gap-2.5 sm:gap-4">
                                {active.stats.map((stat) => (
                                    <div
                                        key={stat.label}
                                        className="bg-gray-50 rounded-xl px-3 sm:px-6 py-4 sm:py-5 text-center border border-gray-100"
                                    >
                                        <div className="text-base sm:text-2xl font-extrabold bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent mb-0.5 truncate">
                                            {stat.value}
                                        </div>
                                        <div className="text-[10px] sm:text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
                                            {stat.label}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* CTA */}
                            <a
                                href={`https://wa.me/${whatsappNumber}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 text-white px-6 py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5 shadow-lg lg:mt-2 w-full"
                            >
                                <Sparkles size={14} className="opacity-70" />
                                Get Help Now
                                <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

