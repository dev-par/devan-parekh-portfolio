import { motion } from "framer-motion";

interface HeroProps {
  onExplore: () => void;
}

const Hero = ({ onExplore }: HeroProps) => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center section-padding py-24">
      <div className="text-center max-w-3xl mx-auto">
        <motion.h1
          className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-medium text-foreground mb-6 tracking-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          Hello, I'm Devan.
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl text-muted-foreground mb-12 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          Product-focused software engineer
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <button
            onClick={onExplore}
            className="group relative px-8 py-3 text-base font-medium text-foreground border border-border rounded-full transition-all duration-300 hover:border-foreground hover:bg-foreground hover:text-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:ring-offset-2 focus:ring-offset-background"
          >
            <span className="flex items-center gap-2">
              View my work
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
