/**
 * @file Audio player with animated visualizer bars.
 *
 * Handles:
 * - Auto-play on first user interaction (browser autoplay policy)
 * - Toggling play/pause via the bar icon
 * - GSAP-animated bar heights to simulate an audio visualizer
 * - A "click to enable sound" prompt before first interaction
 */

import { useGSAP } from "@gsap/react";
import clsx from "clsx";
import gsap from "gsap";
import { useEffect, useRef, useState } from "react";

interface MusicStreamLineProps {
  /** Background color class for the visualizer bars (e.g. "bg-white") */
  color: string;
}

const MusicStreamLine = ({ color }: MusicStreamLineProps) => {
  const [isPlay, setIsPlay] = useState(false);
  const [isFirstInteraction, setIsFirstInteraction] = useState(false);
  const divRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  // ---------------------------------------------------------------------------
  // Animate visualizer bars based on play state
  // ---------------------------------------------------------------------------
  useGSAP(() => {
    if (!divRef.current) return;

    const bars = Array.from(divRef.current.children);
    gsap.killTweensOf(bars);

    bars.forEach((bar, index) => {
      const randomDuration = 0.3 + Math.random() * 0.2;
      const randomDelay = index * 0.1 + Math.random() * 0.1;
      const randomScale = 3 + Math.random() * 2;

      if (isPlay) {
        // Animate bars to random heights with yoyo looping
        gsap.to(bar, {
          scaleY: randomScale,
          duration: randomDuration,
          delay: randomDelay,
          yoyo: true,
          repeat: -1,
        });
      } else {
        // Reset bars to default height
        gsap.to(bar, {
          scaleY: 1,
          duration: 0.2,
          ease: "power1.out",
        });
      }
    });
  }, [isPlay]);

  // ---------------------------------------------------------------------------
  // Control audio playback
  // ---------------------------------------------------------------------------
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.2;

    if (isPlay) {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch((err) => {
          console.warn("Autoplay blocked or failed", err);
          setIsPlay(false);
        });
      }
    } else {
      audio.pause();
    }
  }, [isPlay]);

  // ---------------------------------------------------------------------------
  // Start music on first user click (browser autoplay policy workaround)
  // ---------------------------------------------------------------------------
  useEffect(() => {
    const handleFirstClick = () => {
      setIsPlay(true);
      setIsFirstInteraction(true);
      window.removeEventListener("click", handleFirstClick);
    };

    window.addEventListener("click", handleFirstClick);
    return () => window.removeEventListener("click", handleFirstClick);
  }, []);

  return (
    <>
      {/* Prompt shown until the user's first click (pointer-events-none so it never blocks 3D clicks) */}
      {!isFirstInteraction && (
        <div
          aria-hidden="true"
          className="fixed inset-0 pointer-events-none flex flex-col items-center justify-end bottom-2 transition-opacity duration-700 animate-pulse opacity-100"
        >
          <p
            className={clsx(
              "md:text-xs text-[10px] font-medium tracking-wider",
              color === "bg-black" ? "text-black" : "text-white",
            )}
          >
            CLICK TO ENABLE SOUND
          </p>
        </div>
      )}

      {/* Clickable visualizer bars + hidden audio element */}
      <button
        type="button"
        aria-label={isPlay ? "Mute background audio" : "Play background audio"}
        aria-pressed={isPlay}
        onClick={(e) => {
          e.stopPropagation();
          setIsFirstInteraction(true);
          setIsPlay((prev) => !prev);
        }}
        className="flex justify-center items-center size-7 hover-animation bg-transparent border-none p-0 cursor-pointer"
      >
        <div ref={divRef} className="flex gap-1">
          <div className={clsx("w-0.5 h-1", color)} />
          <div className={clsx("w-0.5 h-1", color)} />
          <div className={clsx("w-0.5 h-1", color)} />
        </div>

        {/* FIX: Changed preload from "auto" to "metadata" to avoid
            downloading the full 1.7 MB file before user interaction */}
        <audio
          ref={audioRef}
          src="/main-optimized.mp3"
          preload="metadata"
          loop
        />
      </button>
    </>
  );
};

export default MusicStreamLine;
