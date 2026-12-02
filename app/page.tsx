
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import TechStacks from "@/components/sections/TechStacks";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <main id="home" className="min-h-screen">
      <Hero />
      <About />
      <TechStacks />
      <Projects />
      <Experience />
      <Contact />

    </main>
    <Footer />
    </>
  );
}
