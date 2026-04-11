/**
 * @file Animated loading bars used inside the loading skeleton.
 *
 * Three vertical bars that animate in/out using clip-path, creating
 * a minimalist loading indicator that matches the site's aesthetic.
 */

import { useGSAP } from "@gsap/react";
import clsx from "clsx";
import gsap from "gsap";
import { useRef } from "react";

/**
 * Three animated bars (gray, red, white) that loop via clip-path.
 *
 * The animation:
 * 1. Reveals each bar from bottom (clip-path expanding upward)
 * 2. Hides each bar from bottom (clip-path collapsing upward)
 * 3. Repeats with a 1-second delay between cycles
 */
const Bars = () => {
  const divRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!divRef.current) return;

    gsap
      .timeline({
        repeat: -1,       // Loop forever
        repeatDelay: 1,   // 1s between cycles
        defaults: { stagger: 0.5, ease: "back.out" },
      })
      // Reveal bars (expand from bottom)
      .to(divRef.current.children, {
        clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)",
      })
      // Hide bars (collapse to top)
      .to(divRef.current.children, {
        clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)",
      });
  }, []);

  return (
    <div ref={divRef} className="flex items-center justify-center gap-2">
      <Bar bgColor="bg-gray-500" />
      <Bar bgColor="bg-red-500" />
      <Bar bgColor="bg-white" />
    </div>
  );
};

export default Bars;

// ---------------------------------------------------------------------------
// Internal bar component
// ---------------------------------------------------------------------------

interface BarProps {
  /** Tailwind background color class */
  bgColor: string;
}

/** Single vertical bar that starts fully collapsed */
const Bar = ({ bgColor }: BarProps) => {
  return (
    <div
      className={clsx("w-2 h-32 transition-discrete duration-700", bgColor)}
      style={{ clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0% 100%)" }}
    />
  );
};
