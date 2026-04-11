/**
 * @file Mouse-tracked camera rig for subtle parallax.
 *
 * Uses `useFrame` to smoothly interpolate the camera position
 * towards the pointer, creating a gentle parallax effect.
 * The camera always looks at the center of the scene (0, 0.7, 0).
 */

import { useFrame } from "@react-three/fiber";
import { easing } from "maath";

/**
 * Camera rig component — runs every frame to track mouse position.
 *
 * Uses `maath.easing.damp3` for smooth exponential interpolation
 * so the camera movement feels fluid and natural.
 *
 * The camera:
 * - Shifts horizontally based on pointer X position (±0.5 units)
 * - Pulls slightly closer when the pointer is off-center
 * - Always targets the center of the shirt display (y = 0.7)
 */
const Rig = () => {
  return useFrame((state, delta) => {
    easing.damp3(
      state.camera.position,
      [
        state.pointer.x * 0.5,              // Horizontal offset from pointer
        0.7,                                  // Fixed height (shirt center)
        3 - Math.abs(state.pointer.x * 0.2), // Slight zoom on off-center
      ],
      1,     // Smoothing factor
      delta, // Frame delta for framerate independence
    );

    // Always look at the scene center
    state.camera.lookAt(0, 0.7, 0);
  });
};

export default Rig;
