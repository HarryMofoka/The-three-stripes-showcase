/**
 * @file Scroll indicator shown on shirt detail pages.
 *
 * Displays an animated "SCROLL TO EXPLORE" prompt with bouncing
 * circle indicator that fades out while the user is scrolling.
 */

import { type ShirtType } from "@/lib/constants/textures";
import { useGSAP } from "@gsap/react";
import clsx from "clsx";
import gsap from "gsap";
import { useEffect, useRef, useState } from "react";

interface ScrollIndicatorProps {
  /** Current shirt variant — controls text color for contrast */
  shirtType: ShirtType;
}

/**
 * Animated scroll indicator with auto-hide during scrolling.
 *
 * Features:
 * - Bouncing circle animation (GSAP yoyo loop)
 * - Fades to 0% opacity while user scrolls
 * - Reappears after 2 seconds of scroll inactivity
 * - Color adapts for white vs. dark shirt backgrounds
 */
const ScrollIndicator = ({ shirtType }: ScrollIndicatorProps) => {
  const [isScrolling, setIsScrolling] = useState(false);
  const divRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Bounce animation for the circle indicator
  useGSAP(() => {
    if (!divRef.current) return;

    gsap.to(divRef.current, {
      y: 50,
      duration: 1,
      yoyo: true,
      repeat: -1,
      ease: "power1.inOut",
    });
  });

  // Track scroll activity to show/hide the indicator
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolling(true);

      if (timeoutRef.current) clearTimeout(timeoutRef.current);

      // Show again after 2 seconds of inactivity
      timeoutRef.current = setTimeout(() => {
        setIsScrolling(false);
      }, 2000);
    };

    // FIX: Added { passive: true } for scroll performance
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  /** Whether to use dark text (white shirt) or light text */
  const isWhite = shirtType === "white";

  return (
    <div
      className={clsx(
        "fixed flex flex-col items-center z-10 top-4/5 place-self-center gap-5 transition-opacity duration-500",
        isScrolling ? "opacity-0" : "opacity-100",
      )}
    >
      {/* Track lines */}
      <div className="relative w-10 h-16">
        <div className="flex justify-between opacity-50">
          <div
            className={clsx(
              "w-px h-16 place-self-center",
              isWhite ? "bg-black" : "bg-white",
            )}
          />
          <div
            className={clsx(
              "w-px h-16 place-self-center",
              isWhite ? "bg-black" : "bg-white",
            )}
          />
        </div>

        {/* Bouncing circle */}
        <div
          ref={divRef}
          className={clsx(
            "absolute size-4 border rounded-full left-[12] top-0",
            isWhite ? "text-black" : "text-white",
          )}
        />
      </div>

      {/* FIX: Comma operator bug fixed — clsx now properly applied */}
      <div
        className={clsx(
          "md:text-sm text-xs tracking-wider",
          isWhite ? "text-black" : "text-white",
        )}
      >
        SCROLL TO EXPLORE
      </div>
    </div>
  );
};

export default ScrollIndicator;
