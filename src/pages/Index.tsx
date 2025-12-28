import { useState, useEffect } from "react";
import IntroAnimation from "@/components/IntroAnimation";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const INTRO_SEEN_KEY = "portfolio_intro_seen";

const Index = () => {
  const [introComplete, setIntroComplete] = useState(() => {
    return localStorage.getItem(INTRO_SEEN_KEY) === "true";
  });

  const handleIntroComplete = () => {
    localStorage.setItem(INTRO_SEEN_KEY, "true");
    setIntroComplete(true);
  };

  return (
    <>
      {!introComplete && <IntroAnimation onComplete={handleIntroComplete} />}
      
      <div
        className={`min-h-screen transition-opacity duration-500 ${
          introComplete ? "opacity-100" : "opacity-0"
        }`}
      >
        <Header />
        <main>
          <Hero />
          <Projects />
          <About />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
