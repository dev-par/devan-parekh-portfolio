import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { getFadeInProps, getStaggerDelay } from "@/lib/motion";
import type { Role } from "@/content";

// Deliberately slow and soft: rows ease in and out like they're floating, with
// no abrupt start or stop. This is the same ease-in-out curve the project cards
// use (cubic-bezier(0.4, 0, 0.2, 1)); the fast-out `revealEase` is too sudden here.
const FLOAT_EASE: [number, number, number, number] = [0.4, 0, 0.2, 1];
const EXPAND_DURATION = 0.38;
// Text fades in slightly after the space starts opening, and out before it closes.
const TEXT_FADE_DELAY = 0.03;
const TEXT_DRIFT_PX = 6;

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
      <div className={`transition-opacity duration-200 ${dimmed ? "opacity-50" : ""}`}>
        <div className="grid grid-cols-1 leading-relaxed md:grid-cols-[9rem_1fr] md:gap-x-8">
          <span className="whitespace-nowrap text-base tabular-nums text-tertiary transition-colors duration-200 group-hover:text-secondary md:text-2xl">
            {role.term}
          </span>
          <span className="text-lg md:text-2xl">
            <span className="text-secondary">{role.company}</span>
            <span className="text-tertiary transition-colors duration-200 group-hover:text-secondary">
              {" · "}
            </span>
            <button
              type="button"
              aria-expanded={open}
              onFocus={() => onHover(index)}
              onBlur={() => onHover(null)}
              className="text-tertiary underline decoration-dotted underline-offset-4 transition-colors duration-200 group-hover:text-secondary"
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
              initial={{ height: 0 }}
              animate={{ height: "auto" }}
              exit={{ height: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : EXPAND_DURATION, ease: FLOAT_EASE }}
            >
              <motion.div
                className="grid grid-cols-1 pb-1 pt-0.5 text-base leading-relaxed text-tertiary md:grid-cols-[9rem_1fr] md:gap-x-8 md:text-base lg:text-lg"
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : -TEXT_DRIFT_PX }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: prefersReducedMotion ? 0 : EXPAND_DURATION,
                    ease: FLOAT_EASE,
                    delay: prefersReducedMotion ? 0 : TEXT_FADE_DELAY,
                  },
                }}
                exit={{
                  opacity: 0,
                  y: prefersReducedMotion ? 0 : -TEXT_DRIFT_PX,
                  transition: {
                    duration: prefersReducedMotion ? 0 : EXPAND_DURATION * 0.6,
                    ease: FLOAT_EASE,
                  },
                }}
              >
                <span className="hidden md:block" />
                <span className="text-balance">{role.summary}</span>
              </motion.div>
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
