import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollAnimations from "@/components/ScrollAnimations";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import Worldwide from "@/components/sections/Worldwide";
import Relax from "@/components/sections/Relax";
import Strategy from "@/components/sections/Strategy";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <ScrollAnimations>
      <Navbar />
      <Hero />
      <Services />
      <Worldwide />
      <Relax />
      <Strategy />
      <Contact />
      <Footer />
    </ScrollAnimations>
  );
}
