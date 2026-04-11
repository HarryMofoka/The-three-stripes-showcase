/**
 * @file Fixed footer bar with copyright and legal links.
 *
 * Text color adapts to the current shirt variant for contrast.
 */

"use client";

import clsx from "clsx";
import { useParams } from "next/navigation";

/**
 * Fixed-position footer showing legal links.
 * Inverts text color for the white shirt page (dark text on light background).
 */
const Footer = () => {
  const color =
    useParams()?.slug === "white" ? "text-black" : "text-white";

  return (
    <div
      className={clsx(
        "fixed flex justify-start items-center md:gap-5 gap-2 bottom-2 md:px-20 px-5 md:text-xs text-[10px] md:tracking-widest text-nowrap",
        color,
      )}
    >
      <p className="hover-animation">© 2025 ADIDAS AG</p>
      <p className="hover-animation">TERMS & CONDITIONS</p>
      <p className="hover-animation">PRIVACY</p>
      <p className="hover-animation">COOKIES</p>
    </div>
  );
};

export default Footer;
