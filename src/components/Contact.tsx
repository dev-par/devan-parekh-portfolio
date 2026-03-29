import { motion, useReducedMotion } from "framer-motion";
import { Mail } from "lucide-react";
import { getRevealProps, getStaggerDelay, sectionRevealViewport } from "@/lib/motion";

const Contact = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="contact" className="section-padding py-10 scroll-mt-[88px]">
      <div className="container-narrow">
        <motion.div
          {...getRevealProps(prefersReducedMotion, {
            offset: 10,
            viewport: sectionRevealViewport,
          })}
          className="text-center"
        >
          <span className="text-caption uppercase tracking-widest text-muted-foreground mb-4 block">
            Let's Connect
          </span>
          <h2 className="text-display-sm md:text-display text-foreground mb-6">
            Get in Touch
          </h2>
          <p className="text-body-lg text-text-secondary max-w-md mx-auto mb-8">
            Feel free to reach out!
          </p>
        </motion.div>

        <motion.div
          {...getRevealProps(prefersReducedMotion, {
            offset: 12,
            delay: getStaggerDelay(1),
            viewport: sectionRevealViewport,
          })}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <a
            href="mailto:devan.m.parekh@gmail.com"
            className="group px-6 py-3 bg-foreground text-background rounded-xl font-medium text-base hover:bg-primary transition-colors duration-300 flex items-center gap-2"
          >
            <Mail className="w-4 h-4" />
            <span>Contact me</span>
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        </motion.div>

        <motion.div
          {...getRevealProps(prefersReducedMotion, {
            offset: 0,
            delay: getStaggerDelay(2),
            viewport: sectionRevealViewport,
          })}
          className="flex items-center justify-center gap-8 mt-12"
        >
          {[
            { name: "LinkedIn", href: "https://www.linkedin.com/in/devanparekh/" },
            { name: "GitHub", href: "https://github.com/dev-par" }
          ].map((link) => (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-body-sm text-muted-foreground hover:text-foreground transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
