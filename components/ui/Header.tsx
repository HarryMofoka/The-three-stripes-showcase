/**
 * @file Fixed header bar with logo and audio player.
 *
 * Adapts text/icon color based on the current shirt variant:
 * - White shirt → dark logo (bg-black)
 * - All others → light logo (bg-white)
 */

"use client";

import clsx from "clsx";
import { useParams, useRouter } from "next/navigation";
import MusicStreamLine from "./MusicStreamLine";

/**
 * Fixed-position header containing the Foot Locker logo and music toggle.
 *
 * The logo acts as a home button — clicking it navigates to `/`.
 * Logo color inverts on the white shirt page for contrast.
 */
const Header = () => {
  const color = useParams()?.slug === "white" ? "bg-black" : "bg-white";
  const { replace } = useRouter();

  return (
    <div className="fixed z-10 flex justify-between items-center w-full md:pt-10 pt-3 md:px-20 px-5">
      {/* Logo — navigates home on click */}
      <div
        onClick={() => replace("/")}
        className={clsx(
          "mask-[url(/icons/footLocker.svg)] md:w-44 w-40 h-16 mask-no-repeat hover-animation",
          color,
        )}
      />

      {/* Audio player with visualizer bars */}
      <MusicStreamLine color={color} />
    </div>
  );
};

export default Header;
