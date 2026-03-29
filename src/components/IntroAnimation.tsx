import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

// Left reel icons - cycling through various icons, ending with D
// Starts with airplane
const LETTERS_LEFT = [
  "/slot_icons/icons8-airplane-100.png",
  "/slot_icons/icons8-barbell-100.png",
  "/slot_icons/icons8-earth-100.png",
  "/slot_icons/icons8-internet-100.png",
  "/slot_icons/icons8-source-code-100.png",
  "/slot_icons/icons8-d-100.png", // Final item
];

// Center reel icons - cycling through various icons, ending with education
// Starts with barbell (rotated)
const SYMBOLS = [
  "/slot_icons/icons8-barbell-100.png",
  "/slot_icons/icons8-earth-100.png",
  "/slot_icons/icons8-internet-100.png",
  "/slot_icons/icons8-source-code-100.png",
  "/slot_icons/icons8-airplane-100.png",
  "/slot_icons/icons8-education-100.png", // Final item
];

// Right reel icons - cycling through various icons, ending with P
// Starts with earth (rotated)
const LETTERS_RIGHT = [
  "/slot_icons/icons8-earth-100.png",
  "/slot_icons/icons8-internet-100.png",
  "/slot_icons/icons8-source-code-100.png",
  "/slot_icons/icons8-airplane-100.png",
  "/slot_icons/icons8-barbell-100.png",
  "/slot_icons/icons8-p-100.png", // Final item
];

interface SlotReelProps {
  items: string[];
  finalItem: string;
  delay: number;
  onComplete?: () => void;
}

const SlotReel = ({ items, finalItem, delay, onComplete }: SlotReelProps) => {
  const [scrollY, setScrollY] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [isStopped, setIsStopped] = useState(false);
  const animationFrameRef = useRef<number | null>(null);
  const completionRef = useRef(false);
  
  // Find the index of finalItem in the array
  const finalItemIndex = items.indexOf(finalItem);

  useEffect(() => {
    const startTimer = setTimeout(() => {
      setIsSpinning(true);
    }, delay);

    return () => clearTimeout(startTimer);
  }, [delay]);

  useEffect(() => {
    if (!isSpinning || isStopped || finalItemIndex === -1) return;

    const spinDuration = 1280 + delay * 0.45;
    // Use window width to determine if we're on desktop (responsive height)
    // Mobile: h-20 = 80px, Desktop (md): h-28 = 112px
    const isDesktop = window.innerWidth >= 768; // Tailwind md breakpoint
    const itemHeight = isDesktop ? 112 : 80;
    const startTime = performance.now();
    const minSpins = 2.2;
    
    // Calculate target scroll position to land on final item
    // We start showing items[0] at scrollY=0 (extendedItems[0])
    // We want to scroll through minSpins rotations, then position finalItem at the top
    const totalItems = items.length;
    // After minSpins rotations, we've scrolled (minSpins * totalItems) positions
    // Then we need to scroll to the first occurrence of finalItemIndex >= rotationsScroll
    // finalItemIndex appears at: finalItemIndex, finalItemIndex + totalItems, finalItemIndex + 2*totalItems, etc.
    const rotationsScroll = minSpins * totalItems;
    // Find the first occurrence of finalItemIndex that's >= rotationsScroll
    let targetPosition = finalItemIndex;
    while (targetPosition < rotationsScroll) {
      targetPosition += totalItems;
    }
    const targetScroll = Math.round(targetPosition * itemHeight);
    const overshootScroll = targetScroll + itemHeight * 0.18;
    const settleStart = 0.86;

    const animate = (timestamp: number) => {
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / spinDuration, 1);

      let currentScroll = targetScroll;

      if (progress < settleStart) {
        const easedProgress = 1 - Math.pow(1 - progress / settleStart, 3.5);
        currentScroll = easedProgress * overshootScroll;
      } else {
        const settleProgress = (progress - settleStart) / (1 - settleStart);
        const easedSettle = 1 - Math.pow(1 - settleProgress, 4);
        currentScroll = overshootScroll + (targetScroll - overshootScroll) * easedSettle;
      }

      setScrollY(currentScroll);

      if (progress < 1) {
        animationFrameRef.current = requestAnimationFrame(animate);
      } else {
        setScrollY(targetScroll);
        setIsStopped(true);

        if (!completionRef.current) {
          completionRef.current = true;
          onComplete?.();
        }
      }
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isSpinning, isStopped, items.length, delay, onComplete, finalItemIndex]);

  // Create extended array for seamless looping (duplicate items multiple times)
  // We need enough copies to support the scroll animation
  const extendedItems = [...items, ...items, ...items, ...items];

  return (
    <motion.div
      animate={isStopped ? { y: [0, -4, 0], scale: [1, 1.03, 1] } : undefined}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="w-20 h-20 md:w-28 md:h-28 relative overflow-hidden rounded-[1.25rem]"
    >
      <div
        className="absolute w-full"
        style={{
          transform: `translateY(-${scrollY}px)`,
          transition: isStopped ? "transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)" : "none",
        }}
      >
        {extendedItems.map((item, index) => (
          <div
            key={index}
            className="w-full h-20 md:h-28 flex items-center justify-center"
          >
            <img
              src={item}
              alt=""
              aria-hidden="true"
              className="w-full h-full object-contain p-1"
              loading="eager"
              draggable={false}
            />
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-background/80 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-4 bg-gradient-to-t from-background/30 to-transparent" />
    </motion.div>
  );
};

interface IntroAnimationProps {
  onComplete: () => void;
}

const IntroAnimation = ({ onComplete }: IntroAnimationProps) => {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<"slots" | "blue-slide" | "reveal">(
    prefersReducedMotion ? "blue-slide" : "slots"
  );
  const [completedReels, setCompletedReels] = useState(0);
  const finishedRef = useRef(false);

  const finishIntro = useCallback(
    (delay: number) => {
      if (finishedRef.current) return;

      finishedRef.current = true;
      setPhase("reveal");

      const timer = window.setTimeout(() => {
        onComplete();
      }, delay);

      return () => window.clearTimeout(timer);
    },
    [onComplete]
  );

  const handleReelComplete = useCallback(() => {
    setCompletedReels((prev) => prev + 1);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      const timer = window.setTimeout(() => {
        finishIntro(160);
      }, 180);

      return () => window.clearTimeout(timer);
    }
  }, [finishIntro, prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion) return;

    if (completedReels === 3) {
      const timer = setTimeout(() => {
        setPhase("blue-slide");
      }, 650);
      return () => clearTimeout(timer);
    }
  }, [completedReels, prefersReducedMotion]);

  useEffect(() => {
    if (phase === "blue-slide") {
      const timer = setTimeout(() => {
        finishIntro(prefersReducedMotion ? 160 : 600);
      }, prefersReducedMotion ? 0 : 600);
      return () => clearTimeout(timer);
    }
  }, [finishIntro, phase, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {phase !== "reveal" && (
        <motion.div
          className="fixed inset-0 z-50"
          exit={prefersReducedMotion ? { opacity: 0 } : { y: "-100%" }}
          transition={{
            duration: prefersReducedMotion ? 0.12 : 0.7,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          {/* White background with slots */}
          <motion.div
            className="absolute inset-0 bg-background flex items-center justify-center"
            animate={{
              opacity: phase === "blue-slide" ? 0 : 1,
            }}
            transition={{ duration: prefersReducedMotion ? 0.12 : 0.4 }}
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-4 md:gap-6"
            >
              {prefersReducedMotion ? (
                <>
                  <div className="w-20 h-20 md:w-28 md:h-28 flex items-center justify-center">
                    <img
                      src="/slot_icons/icons8-d-100.png"
                      alt=""
                      aria-hidden="true"
                      className="w-full h-full object-contain p-1"
                    />
                  </div>
                  <div className="w-20 h-20 md:w-28 md:h-28 flex items-center justify-center">
                    <img
                      src="/slot_icons/icons8-education-100.png"
                      alt=""
                      aria-hidden="true"
                      className="w-full h-full object-contain p-1"
                    />
                  </div>
                  <div className="w-20 h-20 md:w-28 md:h-28 flex items-center justify-center">
                    <img
                      src="/slot_icons/icons8-p-100.png"
                      alt=""
                      aria-hidden="true"
                      className="w-full h-full object-contain p-1"
                    />
                  </div>
                </>
              ) : (
                <>
                  <SlotReel
                    items={LETTERS_LEFT}
                    finalItem="/slot_icons/icons8-d-100.png"
                    delay={200}
                    onComplete={handleReelComplete}
                  />
                  <SlotReel
                    items={SYMBOLS}
                    finalItem="/slot_icons/icons8-education-100.png"
                    delay={400}
                    onComplete={handleReelComplete}
                  />
                  <SlotReel
                    items={LETTERS_RIGHT}
                    finalItem="/slot_icons/icons8-p-100.png"
                    delay={600}
                    onComplete={handleReelComplete}
                  />
                </>
              )}
            </motion.div>
          </motion.div>

          {/* Blue slide overlay */}
          <motion.div
            className="absolute inset-0 bg-intro-blue"
            initial={{ x: prefersReducedMotion ? "0%" : "100%" }}
            animate={{
              x: prefersReducedMotion ? "0%" : phase !== "slots" ? "0%" : "100%",
            }}
            transition={{
              duration: prefersReducedMotion ? 0.01 : 0.6,
              ease: [0.16, 1, 0.3, 1],
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default IntroAnimation;
