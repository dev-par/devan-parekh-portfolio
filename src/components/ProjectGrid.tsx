import { useReducedMotion } from "framer-motion";
import { useHoverToggle } from "@/hooks/use-hover-toggle";
import type { Project } from "@/content";

const CARD_EASE = "0.4s cubic-bezier(0.4, 0, 0.2, 1)";

const ProjectCard = ({ project }: { project: Project }) => {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const { active, bind } = useHoverToggle();
  const transition = prefersReducedMotion ? "none" : CARD_EASE;

  return (
    <div
      {...bind}
      className="group relative cursor-pointer overflow-hidden rounded-2xl p-5"
      style={{
        background: active
          ? "linear-gradient(135deg, var(--card-bg-hover-start) 0%, var(--card-bg-hover-end) 100%)"
          : "transparent",
        border: `2px solid ${active ? "var(--card-border-hover)" : "var(--card-border)"}`,
        boxShadow: active ? "0 8px 32px var(--card-shadow)" : "0 0 0 transparent",
        transition,
      }}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: "radial-gradient(circle at 50% 0%, var(--card-gradient-overlay), transparent 70%)",
          opacity: active ? 1 : 0,
          transition,
        }}
      />

      <div className="relative z-10 mb-5">
        <div
          className="relative overflow-hidden"
          style={{
            borderRadius: 8,
            aspectRatio: "8 / 5",
            transform: active && !prefersReducedMotion ? "translateY(-8px) scale(1.02)" : "none",
            transition,
          }}
        >
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            loading="lazy"
            className="h-full w-full object-cover object-top"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              boxShadow: "0 0 20px var(--image-glow)",
              borderRadius: 8,
              opacity: active ? 1 : 0,
              transition,
            }}
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{ border: "1px solid var(--image-border)", borderRadius: 8 }}
          />
        </div>
      </div>

      <div className="relative z-10 space-y-2.5">
        <div className="flex flex-wrap items-baseline gap-3">
          <h3
            className="text-xl font-semibold md:text-2xl"
            style={{ color: active ? "var(--foreground)" : "var(--secondary)", transition }}
          >
            {project.title}
          </h3>
          <span
            aria-hidden="true"
            className="text-xs"
            style={{ color: active ? "var(--secondary)" : "var(--tertiary)", transition }}
          >
            {project.linkLabel} →
          </span>
        </div>

        {/* The stack line and the summary share one grid cell, so the cell is always as
            tall as the taller of the two. Hovering only crossfades them, which keeps the
            card (and the page) at a constant height: no layout shift, no scroll jump. */}
        <div className="grid">
          <div
            className="font-mono text-sm text-tertiary"
            style={{ gridArea: "1 / 1", opacity: active ? 0 : 1, transition }}
          >
            {project.stack.join(", ")}
          </div>
          <p
            className="pb-1 text-sm text-tertiary md:text-base"
            style={{ gridArea: "1 / 1", opacity: active ? 1 : 0, transition }}
          >
            {project.summary}
          </p>
        </div>
      </div>

      {/* Whole-card link. On touch screens the first tap expands the card and the
          second tap follows the link, since there is no hover to reveal the summary. */}
      <a
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.title} (opens in a new tab)`}
        className="absolute inset-0 z-20 rounded-2xl"
        onClick={(e) => {
          if (!active && window.matchMedia("(hover: none)").matches) e.preventDefault();
        }}
      />
    </div>
  );
};

interface ProjectGridProps {
  projects: Project[];
}

const ProjectGrid = ({ projects }: ProjectGridProps) => (
  <div className="grid grid-cols-1 items-stretch gap-10 pt-4 md:grid-cols-2 md:gap-12">
    {projects.map((project) => (
      <ProjectCard key={project.title} project={project} />
    ))}
  </div>
);

export default ProjectGrid;
