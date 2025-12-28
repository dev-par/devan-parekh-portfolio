import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  const [showMain, setShowMain] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleExplore = () => {
    setIsTransitioning(true);
  };

  const handleTransitionComplete = () => {
    setShowMain(true);
    setIsTransitioning(false);
  };

  return (
    <div className="min-h-screen">
      <AnimatePresence mode="wait">
        {!showMain ? (
          <motion.div
            key="hero"
            className="min-h-screen"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Hero onExplore={handleExplore} />
            
            {/* Transition overlay */}
            <AnimatePresence>
              {isTransitioning && (
                <motion.div
                  className="fixed inset-0 z-50"
                  initial={{ opacity: 1 }}
                >
                  {/* Blue panel slides in from right */}
                  <motion.div
                    className="absolute inset-0 bg-intro-blue"
                    initial={{ x: "100%" }}
                    animate={{ x: "0%" }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    onAnimationComplete={() => {
                      setTimeout(handleTransitionComplete, 200);
                    }}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {/* Blue overlay that slides up to reveal content */}
            <motion.div
              className="fixed inset-0 z-40 bg-intro-blue"
              initial={{ y: 0 }}
              animate={{ y: "-100%" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
            />
            
            <Header />
            <main>
              <Projects />
              <About />
              <Contact />
            </main>
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Index;
