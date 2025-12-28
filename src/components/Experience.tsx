import { motion } from "framer-motion";

const experiences = [
  {
    role: "Senior Software Engineer",
    company: "Tech Company",
    period: "2022 — Present",
    description: "Leading frontend architecture and building scalable design systems for enterprise products.",
  },
  {
    role: "Software Engineer",
    company: "Startup Inc",
    period: "2020 — 2022",
    description: "Full-stack development with focus on user experience and performance optimization.",
  },
  {
    role: "Frontend Developer",
    company: "Agency Co",
    period: "2018 — 2020",
    description: "Built responsive web applications and contributed to component libraries.",
  },
];

const Experience = () => {
  return (
    <section id="experience" className="section-padding pt-20 pb-10 scroll-mt-[80px]">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="text-caption uppercase tracking-widest text-muted-foreground mb-4 block">
            Career
          </span>
          <h2 className="text-display-sm text-foreground">Experience</h2>
        </motion.div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.role + exp.company}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-8 pb-8 border-b border-border last:border-0">
                <span className="text-caption text-muted-foreground md:w-32 shrink-0">
                  {exp.period}
                </span>
                <div className="flex-1">
                  <h3 className="text-heading text-foreground mb-1">
                    {exp.role}
                  </h3>
                  <p className="text-body-sm text-primary mb-3">{exp.company}</p>
                  <p className="text-body text-text-secondary">
                    {exp.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
