/**
 * @file 3D loading screen displayed while assets download.
 *
 * Renders inside the Three.js canvas via Drei's `<Html>` component.
 * Shows animated bars and a progress percentage + progress bar.
 */

import { Html, useProgress } from "@react-three/drei";
import Bars from "./Bars";

/**
 * Full-screen loading overlay with progress tracking.
 *
 * Uses Drei's `useProgress` to get the download percentage from
 * Three's DefaultLoadingManager. Displays both a text percentage
 * and a visual progress bar.
 */
const LoadingSkeleton = () => {
  const { progress } = useProgress();

  return (
    <Html position={[0, 0.7, 0]} center prepend>
      <div className="flex items-center justify-center bg-black w-screen h-screen">
        <div className="flex flex-col items-center w-40 md:w-3xs mt-5 gap-4">
          {/* Animated loading bars */}
          <Bars />

          {/* Progress text + bar */}
          <div className="w-full">
            <p className="mt-2 text-sm text-white/50 text-center">
              {Math.floor(progress)}% loaded
            </p>
            {/* FIX: Progress bar now actually reflects loading percentage */}
            <div
              className="h-2 bg-white/50 transition-all duration-200 rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </Html>
  );
};

export default LoadingSkeleton;
