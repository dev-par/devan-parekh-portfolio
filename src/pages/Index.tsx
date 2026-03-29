import { useState, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import IntroAnimation from "@/components/IntroAnimation";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  const [introComplete, setIntroComplete] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const handleIntroComplete = () => {
    setIntroComplete(true);
  };

  return (
    <>
      {!introComplete && <IntroAnimation onComplete={handleIntroComplete} />}
      
      <div
        className={`min-h-screen transition-opacity ${
          prefersReducedMotion ? "duration-0" : "duration-500"
        } ${
          introComplete ? "opacity-100" : "opacity-0"
        }`}
      >
        <Header heroRef={heroRef} />
        <main>
          <div ref={heroRef}>
            <Hero />
          </div>
          <About />
          <Experience />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
