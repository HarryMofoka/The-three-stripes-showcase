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
import { View } from "@react-three/drei";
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

      {/* Prompt text */}
      <p className="absolute z-10 top-11/12 place-self-center text-white/80 md:text-xs text-[10px] font-medium tracking-wider">
        SELECT A PRODUCT TO BEGIN
      </p>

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
