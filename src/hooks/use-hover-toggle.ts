import { useState } from "react";

const isTouchLike = () => window.matchMedia("(hover: none)").matches;

/**
 * Hover on mouse devices, tap-to-toggle on touch devices. `active` is true while
 * hovered or pinned open by a tap.
 */
export function useHoverToggle() {
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);

  return {
    active: hovered || pinned,
    bind: {
      onPointerEnter: (e: React.PointerEvent) => {
        if (e.pointerType === "mouse") setHovered(true);
      },
      onPointerLeave: (e: React.PointerEvent) => {
        if (e.pointerType === "mouse") setHovered(false);
      },
      onClick: () => {
        if (isTouchLike()) setPinned((p) => !p);
      },
    },
  };
}
