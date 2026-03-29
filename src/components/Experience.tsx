import { motion, useReducedMotion } from "framer-motion";
import { getRevealProps, getStaggerDelay, sectionRevealViewport } from "@/lib/motion";

const experiences = [
  {
    role: "Incoming Software Engineering Intern",
    company: "Gusto",
    period: "June 2026 - August 2026",
    description: "Incoming Summer 2026",
    logo: "/logos/gusto_logo.jpeg",
  },
  {
    role: "Software Engineering Intern",
    company: "Fifth Third Bank",
    period: "Jan 2026 - Present",
    description: "Enterprise Finance Applications",
    logo: "/logos/fifth_third_logo.jpeg",
  },
  {
    role: "Software Engineering Intern",
    company: "EDU Africa",
    period: "May 2025 - Jul 2025",
    description: "Led a team of three to build a serverless project management platform for a youth empowerment nonprofit, replacing their reliance on Google Drive with a more secure system that streamlined data entry, reduced administrative workload, and improved collaboration between users.",
    logo: "/logos/edu_africa_logo.jpeg",
  },
  {
    role: "Software Engineering Intern",
    company: "Association for Computing Machinery",
    period: "Mar 2025 - May 2025",
    description: "Worked with a team of 4 to develop a discord bot that streamlines the distribution of internship postings to 2,100+ students, improving access to career opportunities across multiple university communities.",
    logo: "/logos/acm_logo.jpeg",
  },
  {
    role: "Product Management Fellow",
    company: "Product Space @ UF",
    period: "Feb 2025 - May 2025",
    description: "Selected for a competitive fellowship in Product Management, where I collaborated with cross-functional peers to develop and refine a product concept, ultimately pitching it to a class of fellows and an external review panel.",
    logo: "/logos/product_space_uf_logo.jpeg",
  },
  {
    role: "Founder",
    company: "Parekh Restoration and Revival",
    period: "May 2021 - Aug 2023",
    description: "Generated a total gross revenue of $45,000 selling restored shoes.",
    logo: "logos/pr_and_r_logo.png"
  },
];

const Experience = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="experience" className="section-padding pt-20 pb-10 scroll-mt-[48px]">
      <div className="container-narrow">
        <motion.div
          {...getRevealProps(prefersReducedMotion, {
            offset: 10,
            viewport: sectionRevealViewport,
          })}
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
              {...getRevealProps(prefersReducedMotion, {
                offset: 14,
                delay: getStaggerDelay(index),
                viewport: sectionRevealViewport,
              })}
              className="group"
            >
              <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-8 pb-8 border-b border-border last:border-0">
                {/* Logo */}
                {exp.logo && (
                  <div className="flex-shrink-0">
                    <img
                      src={exp.logo}
                      alt={`${exp.company} logo`}
                      className="w-12 h-12 md:w-14 md:h-14 object-contain"
                    />
                  </div>
                )}
                
                {/* Role, Company, Date, Description */}
                <div className="flex-1">
                  <h3 className="theme-color-stable text-heading text-foreground group-hover:text-primary transition-colors duration-300 mb-1">
                    {exp.role}
                  </h3>
                  <p className="text-body-sm text-primary mb-1">{exp.company}</p>
                  <p className="text-caption text-muted-foreground whitespace-nowrap mb-3">
                    {exp.period}
                  </p>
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
