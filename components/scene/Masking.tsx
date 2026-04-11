/**
 * @file Stencil mask plane component.
 *
 * Renders a full-viewport stencil mask that other 3D content
 * can use with `useMask(1)` to create reveal/hide transitions.
 * The mask is animated (positioned/rotated) by parent components
 * via the forwarded ref.
 */

import * as THREE from "three";
import { Mask } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { type RefObject } from "react";

interface MaskingProps {
  /** Forwarded ref so parent components can animate the mask */
  ref: RefObject<THREE.Mesh | null>;
}

/**
 * A full-width stencil mask plane at the scene's vertical center.
 *
 * The mask uses stencil ID `1`, which must match the `useMask(1)`
 * calls in sibling components that want to be clipped by this mask.
 *
 * @param ref - Forwarded ref for GSAP animation control.
 */
const Masking = ({ ref }: MaskingProps) => {
  const { width, height } = useThree((state) => state.viewport);

  return (
    <Mask ref={ref} id={1} position={[0, 0.7, 0]}>
      {/* Extra-wide to cover the full viewport even when rotated */}
      <planeGeometry args={[width * 2, height]} />
      <meshBasicMaterial />
    </Mask>
  );
};

export default Masking;
