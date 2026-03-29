import { motion, useReducedMotion } from "framer-motion";
import { useWeather } from "@/hooks/use-weather";
import { getFadeInProps } from "@/lib/motion";

const Hero = () => {
  const { data: weather, isError } = useWeather();
  const prefersReducedMotion = useReducedMotion();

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
          <div>v2.2.1</div>
          <div>Cincinnati, OH</div>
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
          {...getFadeInProps(prefersReducedMotion, {
            offset: 22,
            delay: 0.08,
            duration: 0.72,
          })}
        >
          Hello - I'm Devan.
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-12 md:mb-16"
          {...getFadeInProps(prefersReducedMotion, {
            offset: 18,
            delay: 0.16,
            duration: 0.72,
          })}
        >
          Software engineer and student, learning, building, and breaking things.
        </motion.p>

        <motion.div
          {...getFadeInProps(prefersReducedMotion, {
            offset: 14,
            delay: 0.24,
            duration: 0.68,
          })}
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
