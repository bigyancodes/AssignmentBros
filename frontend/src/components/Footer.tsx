import Link from "next/link";
import { Facebook, Instagram, Linkedin, Twitter, Mail, MapPin, Phone, ArrowRight } from "lucide-react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { siteConfig, whatsappLink } from "@/config/site";
import { navLinks } from "@/data/navigation";

const socialChannels = [
    { label: "Twitter", href: siteConfig.social.twitter, icon: Twitter },
    { label: "Facebook", href: siteConfig.social.facebook, icon: Facebook },
    { label: "Instagram", href: siteConfig.social.instagram, icon: Instagram },
    { label: "LinkedIn", href: siteConfig.social.linkedin, icon: Linkedin },
].filter((item) => Boolean(item.href));

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gray-900 border-t border-gray-800 overflow-hidden relative flex flex-col justify-between pt-12 sm:pt-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 flex-grow">
                {/* Top Section — 4 Columns */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-8 mb-6 sm:mb-4">

                    {/* Column 1: Brand */}
                    <div className="space-y-6">
                        <Link href="/" className="inline-flex items-center gap-2 group">
                            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center font-bold text-white text-lg shadow-lg shadow-emerald-500/20 group-hover:bg-emerald-400 transition-colors">
                                A
                            </div>
                            <span className="text-xl font-bold text-white tracking-tight">
                                Assignment<span className="text-gray-400 font-medium">Bros</span>
                            </span>
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
                            Premium academic support designed to help you excel. Your success is our mission.
                        </p>
                        <div className="flex items-center gap-3">
                            <a
                                href={whatsappLink()}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Chat on WhatsApp"
                                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-300 hover:bg-emerald-500 hover:text-white transition-all duration-300"
                            >
                                <WhatsAppIcon className="w-[18px] h-[18px]" />
                            </a>
                            <a
                                href={`mailto:${siteConfig.email}`}
                                aria-label="Email AssignmentBros"
                                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-300 hover:bg-emerald-500 hover:text-white transition-all duration-300"
                            >
                                <Mail size={18} aria-hidden="true" />
                            </a>
                            {socialChannels.map(({ label, href, icon: Icon }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                    className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-emerald-500 hover:text-white transition-all duration-300"
                                >
                                    <Icon size={18} aria-hidden="true" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <nav aria-label="Quick links">
                        <h3 className="text-white font-bold mb-6 tracking-wide">Quick Links</h3>
                        <ul className="space-y-4">
                            {navLinks.map((link) => (
                                <li key={link.label}>
                                    <Link href={link.href} className="group flex items-center gap-2 text-gray-400 hover:text-emerald-400 text-sm transition-colors duration-300">
                                        <ArrowRight size={14} aria-hidden="true" className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Column 3: Services */}
                    <nav aria-label="Top services">
                        <h3 className="text-white font-bold mb-6 tracking-wide">Top Services</h3>
                        <ul className="space-y-4">
                            {['Assignment Writing', 'Final Year Projects', 'Research & Thesis', 'Coding Projects', 'Editing & Proofreading'].map((item) => (
                                <li key={item}>
                                    <Link href="/#services" className="group flex items-center gap-2 text-gray-400 hover:text-emerald-400 text-sm transition-colors duration-300">
                                        <ArrowRight size={14} aria-hidden="true" className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Column 4: Contact Info */}
                    <div>
                        <h3 className="text-white font-bold mb-6 tracking-wide">Contact Us</h3>
                        <ul className="space-y-5">
                            <li className="flex items-start gap-3 text-gray-400 text-sm">
                                <Phone size={18} aria-hidden="true" className="text-emerald-400 flex-shrink-0 mt-0.5" />
                                <div>
                                    <span className="block text-white mb-1">WhatsApp</span>
                                    <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition-colors duration-300">
                                        {siteConfig.whatsapp.display}
                                    </a>
                                </div>
                            </li>
                            <li className="flex items-start gap-3 text-gray-400 text-sm">
                                <Mail size={18} aria-hidden="true" className="text-emerald-400 flex-shrink-0 mt-0.5" />
                                <div>
                                    <span className="block text-white mb-1">Email</span>
                                    <a href={`mailto:${siteConfig.email}`} className="hover:text-emerald-400 transition-colors duration-300">
                                        {siteConfig.email}
                                    </a>
                                </div>
                            </li>
                            <li className="flex items-start gap-3 text-gray-400 text-sm">
                                <MapPin size={18} aria-hidden="true" className="text-emerald-400 flex-shrink-0 mt-0.5" />
                                <div>
                                    <span className="block text-white mb-1">Location</span>
                                    <span>{siteConfig.location}<br />Serving globally (AU, UK, US)</span>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Massive Text Background */}
            <div className="w-full relative flex justify-center items-end mt-6 sm:mt-8 mb-[-2%] select-none pointer-events-none">
                <div aria-hidden="true" className="text-[11vw] sm:text-[10vw] leading-none font-black tracking-tighter text-gray-800/60 uppercase">
                    Assignment<span className="text-emerald-900/40">Bros</span>
                </div>
            </div>

            {/* Bottom Legal Bar */}
            <div className="w-full border-t border-gray-800/80 bg-gray-900 relative z-10 py-5 sm:py-6">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4">
                    <p className="text-gray-500 text-xs sm:text-sm font-medium text-center md:text-left">
                        &copy; {currentYear} AssignmentBros. All rights reserved.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:gap-6 text-sm font-medium text-gray-500">
                        <Link href="/privacy" className="hover:text-emerald-400 transition-colors duration-300 uppercase text-xs tracking-wider">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-emerald-400 transition-colors duration-300 uppercase text-xs tracking-wider">Terms of Service</Link>
                        <Link href="/refund" className="hover:text-emerald-400 transition-colors duration-300 uppercase text-xs tracking-wider">Refund Policy</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
