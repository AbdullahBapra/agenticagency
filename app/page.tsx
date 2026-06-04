import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/home/Hero";
import Marquee from "@/components/home/Marquee";
import ServicesSection from "@/components/home/ServicesSection";
import Process from "@/components/home/Process";
import Results from "@/components/home/Results";
import ContactSection from "@/components/home/ContactSection";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <div className="reveal"><Hero /></div>
      <div className="reveal"><Marquee /></div>
      <div className="reveal"><ServicesSection /></div>
      <div className="reveal"><Process /></div>
      <Results />
      <div className="reveal"><ContactSection /></div>
      <Footer />
    </>
  );
}
