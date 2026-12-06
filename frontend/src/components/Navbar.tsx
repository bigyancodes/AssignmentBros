"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Sparkles } from "lucide-react";
import { whatsappLink } from "@/config/site";
import { navLinks } from "@/data/navigation";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("top");

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
            if (window.scrollY < 160) setActiveSection("top");
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        const sections = navLinks
            .filter((link) => link.id !== "top")
            .map((link) => document.getElementById(link.id))
            .filter((el): el is HTMLElement => el !== null);

        if (sections.length === 0) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries.find((entry) => entry.isIntersecting);
                if (visible?.target.id) {
                    setActiveSection(visible.target.id);
                }
            },
            { rootMargin: "-35% 0px -55% 0px" }
        );

        sections.forEach((section) => observer.observe(section));
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setIsOpen(false);
        };
        const handleResize = () => {
            if (window.innerWidth >= 1024) setIsOpen(false);
        };

        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", handleKeyDown);
        window.addEventListener("resize", handleResize);

        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", handleKeyDown);
            window.removeEventListener("resize", handleResize);
        };
    }, [isOpen]);

    return (
        <nav
            aria-label="Primary"
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                ? "bg-white/80 backdrop-blur-xl border-b border-gray-200/60 shadow-sm"
                : "bg-transparent"
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 lg:h-20">
                    {/* Logo / Brand */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="w-8 h-8 bg-gray-900 rounded-lg flex items-center justify-center group-hover:bg-gray-800 transition-colors">
                            <span className="text-white font-bold text-sm">A</span>
                        </div>
                        <span className="text-lg font-bold text-gray-900 tracking-tight">
                            Assignment<span className="text-gray-400 font-normal">Bros</span>
                        </span>
                    </Link>

                    {/* Desktop Nav Links */}
                    <div className="hidden lg:flex items-center gap-1">
                        {navLinks.map((link) => {
                            const isActive = activeSection === link.id;
                            return (
                                <Link
                                    key={link.label}
                                    href={link.href}
                                    aria-current={isActive ? "location" : undefined}
                                    className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${isActive
                                        ? "text-gray-900 bg-emerald-50/80 font-semibold"
                                        : "text-gray-500 hover:text-gray-900 hover:bg-gray-100/60"
                                        }`}
                                >
                                    {link.label}
                                </Link>
                            );
                        })}
                    </div>

                    {/* Desktop CTA */}
                    <div className="hidden lg:flex items-center gap-3">
                        <a
                            href={whatsappLink()}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white px-5 py-2.5 rounded-lg font-semibold text-sm transition-all duration-200 hover:-translate-y-px shadow-sm"
                        >
                            <Sparkles size={14} className="opacity-70" aria-hidden="true" />
                            Get Quote
                        </a>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        type="button"
                        onClick={() => setIsOpen(!isOpen)}
                        className="lg:hidden p-2.5 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors cursor-pointer"
                        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
                        aria-expanded={isOpen}
                        aria-controls="mobile-nav-menu"
                    >
                        {isOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
                    </button>
                </div>
            </div>

            {/* Mobile Backdrop */}
            {isOpen && (
                <div
                    className="lg:hidden fixed inset-0 top-16 bg-gray-900/20 backdrop-blur-xs -z-10"
                    onClick={() => setIsOpen(false)}
                    aria-hidden="true"
                />
            )}

            {/* Mobile Menu */}
            <div
                id="mobile-nav-menu"
                className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0 pointer-events-none"
                    }`}
            >
                <div className="bg-white/95 backdrop-blur-xl border-t border-gray-100 shadow-lg px-4 pb-6 pt-3">
                    <div className="flex flex-col gap-1">
                        {navLinks.map((link) => {
                            const isActive = activeSection === link.id;
                            return (
                                <Link
                                    key={link.label}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    aria-current={isActive ? "location" : undefined}
                                    className={`px-4 py-3 min-h-[44px] flex items-center text-sm font-medium rounded-lg transition-colors ${isActive
                                        ? "text-emerald-700 bg-emerald-50 font-semibold"
                                        : "text-gray-700 hover:text-gray-900 hover:bg-gray-50"
                                        }`}
                                >
                                    {link.label}
                                </Link>
                            );
                        })}
                    </div>
                    <div className="mt-4 pt-3 border-t border-gray-100">
                        <a
                            href={whatsappLink()}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setIsOpen(false)}
                            className="flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 text-white w-full py-3.5 rounded-xl font-semibold text-sm transition-all shadow-sm"
                        >
                            <Sparkles size={14} className="opacity-70" aria-hidden="true" />
                            Get Free Quote
                        </a>
                    </div>
                </div>
            </div>
        </nav>
    );
}
