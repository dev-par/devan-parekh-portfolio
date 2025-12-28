import { motion } from "framer-motion";

const projects = [
  {
    title: "Meridian",
    description: "A design system that scales. Built for teams who ship fast without sacrificing craft.",
    tags: ["Design Systems", "React", "TypeScript"],
    year: "2024",
  },
  {
    title: "Flowstate",
    description: "Productivity tool for developers. Focused sessions, meaningful breaks, better work.",
    tags: ["Full Stack", "Next.js", "AI"],
    year: "2024",
  },
  {
    title: "Construct",
    description: "Visual database builder for modern teams. Schema design meets intuitive UX.",
    tags: ["Product Design", "Engineering"],
    year: "2023",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="section-padding pt-10 pb-20 scroll-mt-[80px]">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-caption uppercase tracking-widest text-muted-foreground mb-4 block">
            Selected Work
          </span>
          <h2 className="text-display-sm text-foreground">Projects</h2>
        </motion.div>

        <div className="space-y-6">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <a
                href="#"
                className="block p-8 md:p-10 rounded-2xl bg-surface-subtle hover:bg-secondary/60 transition-all duration-500 border border-transparent hover:border-border"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-3">
                      <h3 className="text-heading text-foreground group-hover:text-primary transition-colors duration-300">
                        {project.title}
                      </h3>
                      <span className="text-caption text-muted-foreground">
                        {project.year}
                      </span>
                    </div>
                    <p className="text-body text-text-secondary max-w-lg">
                      {project.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1.5 text-body-sm text-muted-foreground bg-background rounded-lg border border-border"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-6 flex items-center gap-2 text-body-sm text-muted-foreground group-hover:text-primary transition-colors duration-300">
                  <span>View Project</span>
                  <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
