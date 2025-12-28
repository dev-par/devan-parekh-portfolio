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
        const heroNotInView = !entry.isIntersecting;
        
        // Also check if we're at or past the About section
        const aboutSection = document.getElementById("about");
        const pastAbout = aboutSection && aboutSection.getBoundingClientRect().top <= 200;
        
        // Show navbar if hero is not in view OR we're past the About section
        setIsVisible(heroNotInView || pastAbout);
      },
      {
        threshold: 0,
        rootMargin: "-80px 0px 0px 0px",
      }
    );

    observer.observe(heroElement);

    // Also listen to scroll to update when scrolling to About
    const handleScroll = () => {
      const heroRect = heroElement.getBoundingClientRect();
      const heroNotInView = heroRect.bottom <= 0;
      const aboutSection = document.getElementById("about");
      const pastAbout = aboutSection && aboutSection.getBoundingClientRect().top <= 200;
      setIsVisible(heroNotInView || pastAbout);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, [heroRef]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const headerHeight = 80; // Approximate header height in pixels
      const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = targetPosition - headerHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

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
                  onClick={link.label === "About" ? undefined : (e) => handleNavClick(e, link.href)}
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
