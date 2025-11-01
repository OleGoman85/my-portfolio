
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Tabs from "@/components/Tabs";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main id="top" className="font-sans pt-20">
      {/* невидимый якорь со смещением под шапку */}
      <div id="top" className="scroll-offset pointer-events-none h-0" />
      <Navbar />
      <Hero />
      <Tabs />
      <Projects />
      <Skills />
      <Contact />
	  <Footer/>
    </main>
  );
}
