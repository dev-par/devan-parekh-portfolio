import { motion } from "framer-motion";

const About = () => {
  return (
    <section id="about" className="section-padding py-32 bg-surface-subtle scroll-mt-[120px]">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="text-caption uppercase tracking-widest text-muted-foreground mb-4 block">
            Background
          </span>
          <h2 className="text-display-sm text-foreground">About</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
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
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium text-base hover:bg-primary/90 transition-colors duration-300"
            >
              View Resume
              <span className="inline-block">↗</span>
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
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
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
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
