import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Challenges from "@/components/Challenges";
import Offering from "@/components/Offering";
import About from "@/components/About";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Challenges />
        <Offering />
        <About />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
