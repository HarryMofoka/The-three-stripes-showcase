/**
 * @file Sport shirt detail scene — first section (skatepark).
 *
 * Renders the sport shirt in a skatepark environment with
 * a ramp and skateboard. Uses the shared scroll animation.
 */

import * as THREE from "three";
import { useGLTF, useMask } from "@react-three/drei";
import { useRef } from "react";

import { useShirtSectionTextures } from "@/lib/hooks/useTextures";
import { useMaterials } from "@/lib/hooks/useMaterials";
import useFirstAnimation from "@/lib/hooks/useFirstAnimation";
import { type TextureKey, MODEL_PATHS } from "@/lib/constants/textures";
import Masking from "@/components/scene/Masking";

type GLTFResult = {
  nodes: { [name: string]: THREE.Mesh };
};

/**
 * Sport shirt first-section model.
 *
 * Scene elements: sport environment floor, skate ramp, skateboard.
 * The shirt is rotated 180° (facing backward) as part of the design.
 */
export function FirstSportModel() {
  const { nodes } = useGLTF(
    MODEL_PATHS.sportStudio,
  ) as unknown as GLTFResult;

  const stencil = useMask(1);

  const shirtRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const maskRef = useRef<THREE.Mesh>(null);

  const textures = useShirtSectionTextures("sport", "first");
  const mats = useMaterials(textures, stencil) as Record<
    TextureKey<"sport", "first">,
    THREE.MeshBasicMaterial
  >;

  useFirstAnimation(groupRef, shirtRef, maskRef);

  return (
    <group>
      <Masking ref={maskRef} />

      <group ref={groupRef} dispose={null}>
        {/* Main shirt — rotated 180° to show back design */}
        <mesh
          ref={shirtRef}
          geometry={nodes.Shirt_Sport.geometry}
          material={mats.shirt}
          position={[0, 0.7, 0]}
          rotation={[Math.PI, 0, Math.PI]}
        />

        {/* Environment props */}
        <mesh geometry={nodes.Environment.geometry} material={mats.env} />
        <mesh geometry={nodes.Ramp.geometry} material={mats.ramp} />
        <mesh
          geometry={nodes.SakteBoard.geometry}
          material={mats.skateboard}
          position={[0, -0.012, 0]}
        />
      </group>
    </group>
  );
}
