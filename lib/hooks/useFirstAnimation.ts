/**
 * @file Shared scroll-triggered animation for the first detail section.
 *
 * Used by FirstWhiteModel, FirstSportModel, and FirstGrayModel to
 * animate the group upwards and rotate the shirt on scroll, while
 * the stencil mask slides out of view.
 */

import * as THREE from "three";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { type RefObject } from "react";

/**
 * Attaches a ScrollTrigger-driven animation to the first detail section.
 *
 * @param groupRef - The parent group containing the full scene.
 * @param shirtRef - The shirt mesh to rotate during scroll.
 * @param maskRef  - The stencil mask to slide and tilt out of view.
 */
export default function useFirstAnimation(
  groupRef: RefObject<THREE.Group | null>,
  shirtRef: RefObject<THREE.Mesh | null>,
  maskRef: RefObject<THREE.Mesh | null>,
): void {
  useGSAP(() => {
    if (!shirtRef.current || !groupRef.current || !maskRef.current) return;

    gsap
      .timeline({
        scrollTrigger: {
          trigger: "#first-section",
          start: "top top",
          end: "bottom top",
          scrub: 1,
          pin: true,
        },
      })
      // Lift the entire group up as the user scrolls
      .to(groupRef.current.position, { y: 1.5 })
      // Rotate the shirt to reveal the side/back
      .to(shirtRef.current.rotation, { y: Math.PI / 2 }, 0)
      // Slide and tilt the mask out to reveal the next section
      .to(maskRef.current.position, { y: 5 }, 0)
      .to(maskRef.current.rotation, { z: -0.2 }, 0);
  }, []);
}
