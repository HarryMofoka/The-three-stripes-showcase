/**
 * @file Home page — displays the three-shirt studio scene.
 *
 * Shows all three shirt variants in a fan layout with:
 * - Click-to-navigate to each shirt's detail page
 * - Mobile carousel with left/right arrows
 * - "SELECT A PRODUCT TO BEGIN" prompt
 */

"use client";

import { MainStudioModel } from "@/components/models/MainStudioModel";
import { SHIRT_CATALOG_LIST } from "@/lib/constants/catalog";
import { View } from "@react-three/drei";
import Link from "next/link";
import { useState } from "react";
import { useMediaQuery } from "react-responsive";

/** Total number of shirt variants (used for carousel bounds) */
const SHIRT_COUNT = 3;

export default function Home() {
  const isMobile = useMediaQuery({ maxWidth: 768 });
  const [currentIndex, setCurrentIndex] = useState(1); // Start centered on sport

  /** Move carousel to the previous shirt (clamped to 0) */
  const handlePrev = () => {
    if (currentIndex > 0) setCurrentIndex((prev) => prev - 1);
  };

  /** Move carousel to the next shirt (clamped to SHIRT_COUNT - 1) */
  const handleNext = () => {
    if (currentIndex < SHIRT_COUNT - 1) setCurrentIndex((prev) => prev + 1);
  };

  return (
    <>
      {/* 3D View: three shirts in a studio environment */}
      <View className="w-full h-dvh">
        <MainStudioModel
          currentIndex={currentIndex}
          scale={isMobile ? 0.8 : 1}
        />
      </View>

      {/* Prompt text & keyboard-accessible collection links */}
      <div className="fixed z-20 bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <p className="text-white/80 md:text-xs text-[10px] font-medium tracking-wider">
          SELECT A PRODUCT TO BEGIN
        </p>
        <nav
          aria-label="Shirt editions"
          className="flex items-center gap-2 rounded-full border border-white/15 bg-black/50 px-3 py-1 backdrop-blur-md"
        >
          {SHIRT_CATALOG_LIST.map((item) => (
            <Link
              key={item.slug}
              href={`/shirts/${item.slug}`}
              className="rounded-full px-2.5 py-0.5 text-[10px] uppercase tracking-widest text-white/85 hover:bg-white hover:text-black transition"
            >
              {item.slug}
            </Link>
          ))}
        </nav>
      </div>

      {/* Mobile-only carousel arrows */}
      <button
        id="left-icon"
        type="button"
        aria-label="Previous shirt"
        disabled={currentIndex === 0}
        className="absolute z-20 top-10/12 left-1/12 bg-white mask-[url(/icons/left.svg)] size-12 mask-no-repeat border hover-animation md:hidden block disabled:opacity-30 disabled:cursor-not-allowed"
        onClick={handlePrev}
      />
      <button
        id="right-icon"
        type="button"
        aria-label="Next shirt"
        disabled={currentIndex === SHIRT_COUNT - 1}
        className="absolute z-20 top-10/12 right-1/12 bg-white mask-[url(/icons/right.svg)] size-12 mask-no-repeat border hover-animation md:hidden block disabled:opacity-30 disabled:cursor-not-allowed"
        onClick={handleNext}
      />
    </>
  );
}
