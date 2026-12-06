import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import LottiePlayer from "@/components/LottiePlayer";
import SectionHeading from "@/components/ui/SectionHeading";
import { siteConfig, whatsappLink } from "@/config/site";

export default function Contact() {
  return (
    <section id="contact-section" className="relative py-16 sm:py-20 lg:py-28 overflow-hidden bg-white">
      {/* Decorative */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-emerald-50/40 rounded-full blur-3xl -translate-x-1/3 -translate-y-1/4 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-gray-50 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Get In Touch"
          badgeIcon={MessageCircle}
          title="Let's Talk About Your"
          highlight="Assignment"
          description="Have a deadline approaching? Reach out and we'll get back to you within minutes."
          className="mb-10 lg:mb-12"
        />

        {/* Lottie (left) + Form (right) — top aligned */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start mb-10 sm:mb-12">
          <div className="hidden lg:flex items-start justify-center pointer-events-none pt-4">
            <div className="w-full max-w-[440px]">
              <LottiePlayer
                src="/animations/contact-us.json"
                className="w-full max-w-[420px] mx-auto"
                placeholderClassName="w-full min-h-[350px]"
                preserveAspectRatio="xMidYMid slice"
              />
            </div>
          </div>

          <div className="w-full max-w-xl mx-auto lg:max-w-none">
            <ContactForm />
          </div>
        </div>

        {/* Contact Info — 4-column row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3.5 p-4 rounded-xl bg-gray-900 text-white hover:-translate-y-0.5 transition-all duration-300 shadow-md hover:shadow-lg"
          >
            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-emerald-500 flex items-center justify-center shadow-md shadow-emerald-500/25">
              <Phone size={16} className="text-white" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-bold">WhatsApp</h3>
              <p className="text-gray-400 text-xs">Instant reply</p>
            </div>
          </a>

          <a
            href={`mailto:${siteConfig.email}`}
            className="group flex items-center gap-3.5 p-4 rounded-xl bg-gray-50 border border-gray-100 hover:-translate-y-0.5 hover:shadow-md transition-all duration-300"
          >
            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gray-900 flex items-center justify-center">
              <Mail size={16} className="text-emerald-400" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-gray-900">Email</h3>
              <p className="text-emerald-600 text-xs font-semibold truncate">{siteConfig.email}</p>
            </div>
          </a>

          <div className="flex items-center gap-3.5 p-4 rounded-xl bg-gray-50 border border-gray-100">
            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gray-900 flex items-center justify-center">
              <Clock size={16} className="text-emerald-400" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900">24/7</h3>
              <p className="text-gray-500 text-xs">Always online</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 rounded-xl bg-gray-50 border border-gray-100">
            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gray-900 flex items-center justify-center">
              <MapPin size={16} className="text-emerald-400" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900">Global</h3>
              <p className="text-gray-500 text-xs">Nepal • AU • UK</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
