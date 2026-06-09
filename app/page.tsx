import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Stats from "@/components/Stats";
import Services from "@/components/Services";
import About from "@/components/About";
import WhyUs from "@/components/WhyUs";
import HealthServices from "@/components/HealthServices";
import ObrasSociales from "@/components/ObrasSociales";
import Process from "@/components/Process";
import TurnoCTA from "@/components/TurnoCTA";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Coverage from "@/components/Coverage";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Marquee />
        <Stats />
        <Services />
        <About />
        <WhyUs />
        <HealthServices />
        <ObrasSociales />
        <Process />
        <TurnoCTA />
        <Testimonials />
        <FAQ />
        <Coverage />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
