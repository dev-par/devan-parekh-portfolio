import { motion } from "framer-motion";
import { useWeather } from "@/hooks/use-weather";

const Hero = () => {
  const { data: weather, isError } = useWeather();

  const handleScrollToAbout = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const aboutSection = document.getElementById("about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center section-padding text-center relative">
      <div className="absolute bottom-8 left-4 md:left-6 text-left">
        <div className="text-xs md:text-sm text-muted-foreground/75 font-normal leading-relaxed">
          <div>v1.0.0</div>
          <div>Gainesville, FL</div>
          {!isError && weather && (
            <div>
              {weather.temperature}°F · {weather.condition}
            </div>
          )}
        </div>
      </div>

      <div className="container-narrow">
        <motion.h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-medium text-foreground mb-6 md:mb-8 tracking-tight"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          Hello - I'm Devan.
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-12 md:mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          Product-minded software engineer building full-stack applications with a focus on craft and user experience.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <button
            onClick={handleScrollToAbout}
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium text-base hover:bg-primary/90 transition-colors duration-300 group"
          >
            Learn more
            <span className="inline-block transition-transform duration-300 group-hover:translate-y-0.5">
              ↓
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
