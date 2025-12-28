import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="min-h-[85vh] flex flex-col justify-center section-padding py-24">
      <div className="max-w-5xl xl:max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-caption uppercase tracking-widest text-muted-foreground mb-6 block">
            Product Engineer
          </span>
        </motion.div>

        <motion.h1
          className="text-display-sm md:text-display lg:text-display-lg text-foreground mb-8"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          Devan Parekh
        </motion.h1>

        <motion.p
          className="text-body-lg md:text-xl text-text-secondary max-w-xl leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          Building elegant products at the intersection of design and engineering. 
          Focused on crafting experiences that feel inevitable.
        </motion.p>

        <motion.div
          className="flex items-center gap-6 mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <a
            href="#projects"
            className="text-body font-medium text-foreground hover:text-primary transition-colors duration-300 flex items-center gap-2 group"
          >
            View Work
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
          <a
            href="#contact"
            className="text-body text-muted-foreground hover:text-foreground transition-colors duration-300"
          >
            Get in Touch
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
