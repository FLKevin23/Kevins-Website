import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CaseStudy from "@/components/CaseStudy";
import Offering from "@/components/Offering";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <CaseStudy />
        <Offering />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
