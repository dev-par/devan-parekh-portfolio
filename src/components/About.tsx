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
              I'm a product engineer who believes great software should feel invisible. 
              Currently focused on building tools that help teams move faster without 
              compromising on quality.
            </p>
            <p className="text-body text-text-secondary leading-relaxed mb-8">
              Previously, I've worked across startups and larger organizations, 
              always gravitating toward the intersection of engineering and design. 
              I care deeply about the details—the micro-interactions, the performance, 
              the craft.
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
            <h3 className="text-subheading text-foreground mb-6">Expertise</h3>
            <ul className="space-y-4">
              {[
                "Product Development & Strategy",
                "Frontend Architecture (React, TypeScript)",
                "Design Systems & Component Libraries",
                "Performance Optimization",
                "User Experience Design",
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
