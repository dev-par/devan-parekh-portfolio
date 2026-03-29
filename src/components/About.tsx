import { motion, useReducedMotion } from "framer-motion";
import { getRevealProps, getStaggerDelay, sectionRevealViewport } from "@/lib/motion";

const About = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="section-padding py-32 bg-surface-subtle scroll-mt-[0px]">
      <div className="container-narrow">
        <motion.div
          {...getRevealProps(prefersReducedMotion, {
            offset: 10,
            viewport: sectionRevealViewport,
          })}
          className="mb-12"
        >
          <span className="text-caption uppercase tracking-widest text-muted-foreground mb-4 block">
            Background
          </span>
          <h2 className="text-display-sm text-foreground">About</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16">
          <motion.div
            {...getRevealProps(prefersReducedMotion, {
              offset: 14,
              delay: getStaggerDelay(1),
              viewport: sectionRevealViewport,
            })}
          >
            <p className="text-body-lg text-text-secondary leading-relaxed mb-6">
              I'm a software engineer who learns best by touching things. I enjoy digging
              into systems, playing around with them, and understanding why they work the way
              they do.
            </p>
            <p className="text-body text-text-secondary leading-relaxed mb-8">
              Currently, I'm a Junior at the University of Florida studying Computer Science
              and Economics. Outside of the classroom, you can usually find me at the gym, on the basketball
              court, by a lake, or scrolling reels. 
            </p>
            <motion.a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              {...getRevealProps(prefersReducedMotion, {
                offset: 8,
                delay: getStaggerDelay(2),
                viewport: sectionRevealViewport,
              })}
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium text-base hover:bg-primary/90 transition-colors duration-300"
            >
              View Resume
              <span className="inline-block">↗</span>
            </motion.a>
          </motion.div>

          <motion.div
            {...getRevealProps(prefersReducedMotion, {
              offset: 14,
              delay: getStaggerDelay(2),
              viewport: sectionRevealViewport,
            })}
          >
            <h3 className="text-subheading text-foreground mb-6">What I'm Learning</h3>
            <ul className="space-y-4">
              {[
                "Ways to design things that are useful, easy to understand, and pleasant to use",
                "How decisions affect performance and scalability",
                "Better ways to debug through multiple layers",
                "How to identify and fix performance bottlenecks",
              ].map((skill, index) => (
                <motion.li
                  key={skill}
                  {...getRevealProps(prefersReducedMotion, {
                    axis: "x",
                    offset: -6,
                    delay: getStaggerDelay(index, { start: getStaggerDelay(3) }),
                    viewport: sectionRevealViewport,
                  })}
                  className="text-body text-text-secondary flex items-center gap-3"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  {skill}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
