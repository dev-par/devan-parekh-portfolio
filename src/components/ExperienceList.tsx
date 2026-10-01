import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { getFadeInProps, getStaggerDelay, revealEase } from "@/lib/motion";
import type { Role } from "@/content";

interface ExperienceRowProps {
  role: Role;
  index: number;
  hoveredIndex: number | null;
  onHover: (index: number | null) => void;
}

const ExperienceRow = ({ role, index, hoveredIndex, onHover }: ExperienceRowProps) => {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [pinned, setPinned] = useState(false);
  const open = hoveredIndex === index || pinned;
  const dimmed = hoveredIndex !== null && hoveredIndex !== index;

  return (
    <motion.div
      {...getFadeInProps(prefersReducedMotion, {
        offset: 6,
        delay: getStaggerDelay(index, { step: 0.075, start: 0.4 }),
        duration: 0.4,
      })}
      className="group cursor-pointer md:cursor-default"
      onPointerEnter={(e) => e.pointerType === "mouse" && onHover(index)}
      onPointerLeave={(e) => e.pointerType === "mouse" && onHover(null)}
      onClick={() => window.matchMedia("(hover: none)").matches && setPinned((p) => !p)}
    >
      <div className={`transition-opacity duration-150 ${dimmed ? "opacity-50" : ""}`}>
        <div className="grid grid-cols-1 leading-relaxed md:grid-cols-[8rem_1fr] md:gap-x-8">
          <span className="whitespace-nowrap text-base tabular-nums text-tertiary transition-colors duration-150 group-hover:text-secondary md:text-2xl">
            {role.term}
          </span>
          <span className="text-lg md:text-2xl">
            <span className="text-secondary">{role.company}</span>
            <span className="text-tertiary transition-colors duration-150 group-hover:text-secondary">
              {" · "}
            </span>
            <button
              type="button"
              aria-expanded={open}
              onFocus={() => onHover(index)}
              onBlur={() => onHover(null)}
              className="text-tertiary underline decoration-dotted underline-offset-4 transition-colors duration-150 group-hover:text-secondary"
            >
              {role.team}
            </button>
          </span>
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="summary"
              className="overflow-hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.25, ease: revealEase }}
            >
              <div className="grid grid-cols-1 pb-1 pt-0.5 text-base leading-relaxed text-tertiary md:grid-cols-[8rem_1fr] md:gap-x-8 md:text-lg">
                <span className="hidden md:block" />
                <span className="text-balance">{role.summary}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

interface ExperienceListProps {
  roles: Role[];
}

const ExperienceList = ({ roles }: ExperienceListProps) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="mb-10 mt-8 max-w-5xl space-y-4 md:space-y-3">
      {roles.map((role, index) => (
        <ExperienceRow
          key={role.company + role.term}
          role={role}
          index={index}
          hoveredIndex={hoveredIndex}
          onHover={setHoveredIndex}
        />
      ))}
    </div>
  );
};

export default ExperienceList;
