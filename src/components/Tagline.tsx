import { useReducedMotion } from "framer-motion";
import { useTypewriter } from "@/hooks/use-typewriter";

interface TaglineProps {
  lead: string;
  phrases: readonly string[];
}

const Tagline = ({ lead, phrases }: TaglineProps) => {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const { text, selected } = useTypewriter(phrases, !prefersReducedMotion);
  const longest = phrases.reduce((a, b) => (b.length > a.length ? b : a), "");

  // Sizes are pinned (1.6875 / 2.1094 / 2.5313rem = the old 2xl / 3xl / 4xl at a 1.125 scale) so the
  // tagline stays the same size when TEXT_SCALE in tailwind.config.ts changes.
  return (
    <p className="max-w-5xl text-[1.6875rem] leading-tight text-secondary sm:text-[2.1094rem] lg:text-[2.5313rem]">
      <span className="sr-only">
        {lead} {phrases.join(", ")}
      </span>
      <span aria-hidden="true">
        {lead}{" "}
        <span className="relative inline-block overflow-hidden whitespace-nowrap align-bottom">
          {/* invisible copy of the longest phrase reserves the slot width */}
          <span className="invisible select-none">{longest}</span>
          <span className="absolute inset-0 flex items-center justify-start">
            <span
              style={{
                backgroundColor: selected ? "var(--foreground)" : "transparent",
                color: selected ? "var(--background)" : "inherit",
                borderRadius: 3,
                padding: selected ? "0 2px" : 0,
                transition: "background-color 0.12s, color 0.12s",
              }}
            >
              {text}
            </span>
            {!prefersReducedMotion && !selected && (
              <span className="animate-pulse" style={{ opacity: 0.5 }}>
                |
              </span>
            )}
          </span>
        </span>
      </span>
    </p>
  );
};

export default Tagline;
