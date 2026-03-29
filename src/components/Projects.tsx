import { motion, useReducedMotion } from "framer-motion";
import { getRevealProps, getStaggerDelay, sectionRevealViewport } from "@/lib/motion";

const projects = [
  {
    title: "EditAI",
    description: "Photo editing made a breeze. Make all your photos Insta ready in seconds.",
    tags: ["Next.js", "React", "Convex", "Tailwind"],
    year: "2025",
    link: "https://editwithai.vercel.app/"
  },
  {
    title: "ACM Connect",
    description: "Opportunities delivered straight to your server. Discord bot that pulls internship postings and posts them to your server daily.",
    tags: ["Python", "Discord.py", "AWS S3"],
    year: "2024",
    link: "https://acm-connect.vercel.app/"
  },
];

const Projects = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="projects" className="section-padding pt-10 pb-20 scroll-mt-[88px]">
      <div className="container-wide">
        <motion.div
          {...getRevealProps(prefersReducedMotion, {
            offset: 10,
            viewport: sectionRevealViewport,
          })}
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
              {...getRevealProps(prefersReducedMotion, {
                offset: 14,
                delay: getStaggerDelay(index),
                viewport: sectionRevealViewport,
              })}
              className="group"
            >
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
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
