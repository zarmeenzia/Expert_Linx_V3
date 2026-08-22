import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Trust from "@/components/Trust";
import Services from "@/components/Services";
import Journey from "@/components/Journey";
import Why from "@/components/Why";
import Pricing from "@/components/Pricing";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        {/* HERO + TRUST CINEMATIC TRANSITION */}
        <section className="relative">
          <Hero />
          <Trust />
        </section>

        <Services />
        <Journey />
        <Why />
        <Pricing />
        <Contact />
      </main>

      <Footer />
    </>
  );
}