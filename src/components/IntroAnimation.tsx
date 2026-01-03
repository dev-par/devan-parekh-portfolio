import { useState, useEffect, useCallback } from "react";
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
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [isStopped, setIsStopped] = useState(false);

  useEffect(() => {
    const startTimer = setTimeout(() => {
      setIsSpinning(true);
    }, delay);

    return () => clearTimeout(startTimer);
  }, [delay]);

  useEffect(() => {
    if (!isSpinning || isStopped) return;

    const spinDuration = 1200 + delay * 0.5;
    const tickInterval = 80;
    let elapsed = 0;

    const interval = setInterval(() => {
      elapsed += tickInterval;
      setCurrentIndex((prev) => (prev + 1) % items.length);

      if (elapsed >= spinDuration) {
        clearInterval(interval);
        setIsStopped(true);
        onComplete?.();
      }
    }, tickInterval);

    return () => clearInterval(interval);
  }, [isSpinning, isStopped, items.length, delay, onComplete]);

  const displayItem = isStopped ? finalItem : items[currentIndex];

  return (
    <div className="w-20 h-20 md:w-28 md:h-28 flex items-center justify-center overflow-hidden">
      <motion.div
        key={`${currentIndex}-${isStopped ? "final" : "spinning"}`}
        initial={{ y: isStopped ? 0 : -20, opacity: isStopped ? 1 : 0.7 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.05, ease: "linear" }}
        className="w-full h-full flex items-center justify-center"
      >
        <img
          src={displayItem}
          alt="Slot reel item"
          className="w-full h-full object-contain p-2"
          loading="eager"
          draggable={false}
        />
      </motion.div>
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
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [completedReels]);

  useEffect(() => {
    if (phase === "blue-slide") {
      const timer = setTimeout(() => {
        setPhase("reveal");
      }, 800);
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
