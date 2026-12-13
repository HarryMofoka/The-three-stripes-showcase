/**
 * @file Fixed header bar with logo and audio player.
 *
 * Adapts text/icon color based on the current shirt variant:
 * - White shirt → dark logo (bg-black)
 * - All others → light logo (bg-white)
 */

"use client";

import clsx from "clsx";
import Link from "next/link";
import { useParams } from "next/navigation";
import MusicStreamLine from "./MusicStreamLine";

const Header = () => {
  const color = useParams()?.slug === "white" ? "bg-black" : "bg-white";

  return (
    <header className="fixed z-20 flex justify-between items-center w-full md:pt-10 pt-3 md:px-20 px-5">
      {/* Logo — semantic link back to home */}
      <Link
        href="/"
        aria-label="Return to Three Stripes Studio home"
        className={clsx(
          "block mask-[url(/icons/footLocker.svg)] md:w-44 w-40 h-16 mask-no-repeat hover-animation",
          color,
        )}
      />

      {/* Audio player with visualizer bars */}
      <MusicStreamLine color={color} />
    </header>
  );
};

export default Header;
