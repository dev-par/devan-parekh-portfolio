import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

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

    const spinDuration = 1200 + delay * 0.5;
    // Use window width to determine if we're on desktop (responsive height)
    // Mobile: h-20 = 80px, Desktop (md): h-28 = 112px
    const isDesktop = window.innerWidth >= 768; // Tailwind md breakpoint
    const itemHeight = isDesktop ? 112 : 80;
    const startTime = Date.now();
    const minSpins = 1.5; // Reduced rotations to slow scroll speed
    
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

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / spinDuration, 1);
      
      // Ease-out function for smooth deceleration (cubic ease-out)
      const easeOutCubic = 1 - Math.pow(1 - progress, 3);
      
      // Calculate current scroll position
      const currentScroll = easeOutCubic * targetScroll;
      setScrollY(currentScroll);

      if (progress < 1) {
        animationFrameRef.current = requestAnimationFrame(animate);
      } else {
        // Ensure we land exactly on the final item
        setScrollY(targetScroll);
        setIsStopped(true);
        onComplete?.();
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
    <div className="w-20 h-20 md:w-28 md:h-28 relative overflow-hidden">
      <div
        className="absolute w-full"
        style={{
          transform: `translateY(-${scrollY}px)`,
          transition: isStopped ? 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)' : 'none',
        }}
      >
        {extendedItems.map((item, index) => (
          <div
            key={index}
            className="w-full h-20 md:h-28 flex items-center justify-center"
          >
            <img
              src={item}
              alt="Slot reel item"
              className="w-full h-full object-contain p-1"
              loading="eager"
              draggable={false}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

interface IntroAnimationProps {
  onComplete: () => void;
}

const IntroAnimation = ({ onComplete }: IntroAnimationProps) => {
  const [phase, setPhase] = useState<"slots" | "blue-slide" | "reveal" | "done">("slots");
  const [completedReels, setCompletedReels] = useState(0);

  const handleReelComplete = useCallback(() => {
    setCompletedReels((prev) => prev + 1);
  }, []);

  useEffect(() => {
    if (completedReels === 3) {
      const timer = setTimeout(() => {
        setPhase("blue-slide");
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [completedReels]);

  useEffect(() => {
    if (phase === "blue-slide") {
      const timer = setTimeout(() => {
        setPhase("reveal");
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [phase]);

  useEffect(() => {
    if (phase === "reveal") {
      const timer = setTimeout(() => {
        onComplete();
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [phase, onComplete]);

  return (
    <AnimatePresence>
      {phase !== "reveal" && (
        <motion.div
          className="fixed inset-0 z-50 pointer-events-none"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* White background with slots */}
          <motion.div
            className="absolute inset-0 bg-background flex items-center justify-center"
            animate={{
              opacity: phase === "blue-slide" ? 0 : 1,
            }}
            transition={{ duration: 0.4 }}
          >
            <div className="flex items-center gap-4 md:gap-6">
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
            </div>
          </motion.div>

          {/* Blue slide overlay */}
          <motion.div
            className="absolute inset-0 bg-intro-blue"
            initial={{ x: "100%" }}
            animate={{
              x: phase !== "slots" ? "0%" : "100%",
            }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default IntroAnimation;
