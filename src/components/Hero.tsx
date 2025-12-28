import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="min-h-[85vh] flex flex-col justify-center section-padding py-24">
      <div className="container-narrow xl:max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-sm md:text-base xl:text-lg uppercase tracking-widest text-muted-foreground mb-6 xl:mb-8 block">
            Product Engineer
          </span>
        </motion.div>

        <motion.h1
          className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl font-medium text-foreground mb-6 md:mb-8 xl:mb-10 tracking-tight"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          Devan Parekh
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl lg:text-2xl xl:text-2xl text-text-secondary max-w-2xl xl:max-w-3xl leading-relaxed"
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
