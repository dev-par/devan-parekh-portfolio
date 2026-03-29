import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useState, useEffect, RefObject } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/ThemeToggle";
import { getFadeInProps, revealEase } from "@/lib/motion";

interface HeaderProps {
  heroRef: RefObject<HTMLDivElement | null>;
}

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const Header = ({ heroRef }: HeaderProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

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
    
    if (!targetElement) return;
    
    // Close mobile menu first
    setIsMobileMenuOpen(false);
    
    // Wait for menu close animation to complete (300ms transition duration),
    // then scroll using scrollIntoView which respects CSS scroll-margin-top
    setTimeout(() => {
      targetElement.scrollIntoView({ block: "start", behavior: "smooth" });
    }, 200);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.header
          {...getFadeInProps(prefersReducedMotion, {
            offset: -12,
            duration: 0.34,
          })}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: prefersReducedMotion ? 0.2 : 0.34, ease: revealEase }}
          className="fixed top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-md border-b border-border/50 overflow-hidden"
        >
          <div className="section-padding py-6">
            <nav className="container-wide">
              {/* Top row: Mobile hamburger + Logo + Desktop nav */}
              <div className="flex items-center justify-between">
                {/* Mobile: Hamburger Menu Button (Left) */}
                <div className="md:hidden">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="text-foreground"
                    aria-label="Toggle menu"
                  >
                    {isMobileMenuOpen ? (
                      <X className="h-6 w-6" />
                    ) : (
                      <Menu className="h-6 w-6" />
                    )}
                  </Button>
                </div>

                {/* Desktop: Left - About and Experience */}
                <div className="hidden md:flex items-center gap-8">
                  {[
                    { label: "About", href: "#about" },
                    { label: "Experience", href: "#experience" },
                  ].map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className="text-body-sm text-muted-foreground hover:text-foreground transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>

                {/* Center: Name */}
                <div className="flex justify-center flex-1 md:flex-none">
                  <a
                    href="/"
                    className="text-2xl md:text-3xl font-serif text-foreground hover:text-primary transition-colors duration-300"
                    style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500 }}
                  >
                    DP
                  </a>
                </div>

                {/* Desktop: Right - Work and Contact */}
                <div className="hidden md:flex items-center gap-8">
                  {[
                    { label: "Work", href: "#projects" },
                    { label: "Contact", href: "#contact" },
                  ].map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className="text-body-sm text-muted-foreground hover:text-foreground transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  ))}
                  <ThemeToggle />
                </div>

                {/* Mobile: Theme toggle to balance hamburger button */}
                <div className="md:hidden">
                  <ThemeToggle />
                </div>
              </div>

              {/* Mobile: Expanding Menu */}
              <AnimatePresence>
                {isMobileMenuOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: prefersReducedMotion ? 0.2 : 0.3, ease: revealEase }}
                    className="md:hidden overflow-hidden"
                  >
                    <nav className="flex flex-col gap-4 pt-6 pb-4">
                      {navLinks.map((link, index) => (
                        <motion.a
                          key={link.label}
                          href={link.href}
                          onClick={(e) => handleNavClick(e, link.href)}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            delay: prefersReducedMotion ? 0 : index * 0.04,
                            duration: prefersReducedMotion ? 0.2 : 0.28,
                            ease: revealEase,
                          }}
                          className="text-body-lg text-muted-foreground hover:text-foreground transition-colors duration-300 py-2 border-b border-border/50 last:border-0"
                        >
                          {link.label}
                        </motion.a>
                      ))}
                    </nav>
                  </motion.div>
                )}
              </AnimatePresence>
            </nav>
          </div>
        </motion.header>
      )}
    </AnimatePresence>
  );
};

export default Header;
