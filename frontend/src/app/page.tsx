import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollAnimations from "@/components/ScrollAnimations";
import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import Services from "@/components/sections/Services";
import HowItWorks from "@/components/sections/HowItWorks";
import Worldwide from "@/components/sections/Worldwide";
import Relax from "@/components/sections/Relax";
import Strategy from "@/components/sections/Strategy";
import QuickQuote from "@/components/sections/QuickQuote";
import Reviews from "@/components/sections/Reviews";
import Faq from "@/components/sections/Faq";
import Contact from "@/components/sections/Contact";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import BackToTop from "@/components/BackToTop";

export default function Home() {
  return (
    <ScrollAnimations>
      <Navbar />
      <Hero />
      <TrustBar />
      <Services />
      <HowItWorks />
      <Worldwide />
      <Relax />
      <Strategy />
      <QuickQuote />
      <Reviews />
      <Faq />
      <Contact />
      <Footer />
      <BackToTop />
      <FloatingWhatsApp />
    </ScrollAnimations>
  );
}
