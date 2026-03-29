type MotionViewport = {
  once?: boolean;
  amount?: number | "some" | "all";
  margin?: string;
};

const REVEAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const REDUCED_MOTION_FADE_DURATION = 0.2;

interface RevealOptions {
  axis?: "x" | "y";
  offset?: number;
  delay?: number;
  duration?: number;
  viewport?: MotionViewport;
}

interface FadeInOptions {
  axis?: "x" | "y";
  offset?: number;
  delay?: number;
  duration?: number;
}

interface StaggerOptions {
  step?: number;
  start?: number;
}

const DEFAULT_VIEWPORT: MotionViewport = {
  once: true,
  amount: 0.18,
  margin: "0px 0px -12% 0px",
};

export const sectionRevealViewport = DEFAULT_VIEWPORT;
export const revealEase = REVEAL_EASE;
export const revealStaggerStep = 0.08;

function getInitialFadeState(prefersReducedMotion: boolean, axis: "x" | "y", offset: number) {
  if (prefersReducedMotion) {
    return { opacity: 0 };
  }

  return axis === "x" ? { opacity: 0, x: offset } : { opacity: 0, y: offset };
}

function getFadeTransition(prefersReducedMotion: boolean, duration: number, delay: number) {
  return {
    duration: prefersReducedMotion ? REDUCED_MOTION_FADE_DURATION : duration,
    delay,
    ease: REVEAL_EASE,
  };
}

export function getFadeInProps(prefersReducedMotion: boolean, options: FadeInOptions = {}) {
  const { axis = "y", offset = 18, delay = 0, duration = 0.72 } = options;

  return {
    initial: getInitialFadeState(prefersReducedMotion, axis, offset),
    animate: { opacity: 1, x: 0, y: 0 },
    transition: getFadeTransition(prefersReducedMotion, duration, delay),
  };
}

export function getStaggerDelay(index: number, options: StaggerOptions = {}) {
  const { step = revealStaggerStep, start = 0 } = options;
  return start + index * step;
}

export function getRevealProps(prefersReducedMotion: boolean, options: RevealOptions = {}) {
  const {
    axis = "y",
    offset = 14,
    delay = 0,
    duration = 0.72,
    viewport = DEFAULT_VIEWPORT,
  } = options;

  return {
    initial: getInitialFadeState(prefersReducedMotion, axis, offset),
    whileInView: { opacity: 1, x: 0, y: 0 },
    viewport,
    transition: getFadeTransition(prefersReducedMotion, duration, delay),
  };
}
