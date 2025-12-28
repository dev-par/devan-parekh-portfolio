import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, RefObject } from "react";

interface HeaderProps {
  heroRef: RefObject<HTMLDivElement | null>;
}

const Header = ({ heroRef }: HeaderProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const heroElement = heroRef?.current;
    if (!heroElement) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Show navbar when hero is NOT in view
        setIsVisible(!entry.isIntersecting);
      },
      {
        threshold: 0,
        rootMargin: "-80px 0px 0px 0px",
      }
    );

    observer.observe(heroElement);

    return () => {
      observer.disconnect();
    };
  }, [heroRef]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="fixed top-0 left-0 right-0 z-40 section-padding py-6 bg-background/80 backdrop-blur-md border-b border-border/50"
        >
          <nav className="container-wide flex items-center justify-between">
            <a
              href="/"
              className="text-body font-semibold text-foreground hover:text-primary transition-colors duration-300"
            >
              DP
            </a>
            <div className="flex items-center gap-8">
              {[
                { label: "About", href: "#about" },
                { label: "Experience", href: "#experience" },
                { label: "Work", href: "#projects" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-body-sm text-muted-foreground hover:text-foreground transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        </motion.header>
      )}
    </AnimatePresence>
  );
};

export default Header;
