/**
 * @file Gray shirt detail scene — first section (urban studio).
 *
 * Renders the gray shirt in a minimal urban studio environment
 * with textured walls, floor, and decorative assets.
 */

import * as THREE from "three";
import { useRef } from "react";
import { useGLTF, useMask } from "@react-three/drei";

import { useShirtSectionTextures } from "@/lib/hooks/useTextures";
import { useMaterials } from "@/lib/hooks/useMaterials";
import useFirstAnimation from "@/lib/hooks/useFirstAnimation";
import { type TextureKey, MODEL_PATHS } from "@/lib/constants/textures";
import Masking from "@/components/scene/Masking";

type GLTFResult = {
  nodes: { [name: string]: THREE.Mesh };
};

/**
 * Gray shirt first-section model.
 *
 * Scene elements: floor, textured wall, decorative assets.
 * Uses the shared scroll animation for pinned-section transitions.
 */
export function FirstGrayModel() {
  const { nodes } = useGLTF(
    MODEL_PATHS.grayStudio,
  ) as unknown as GLTFResult;

  const stencil = useMask(1);

  const shirtRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const maskRef = useRef<THREE.Mesh>(null);

  const textures = useShirtSectionTextures("gray", "first");
  const mats = useMaterials(textures, stencil) as Record<
    TextureKey<"gray", "first">,
    THREE.MeshBasicMaterial
  >;

  useFirstAnimation(groupRef, shirtRef, maskRef);

  return (
    <group>
      <Masking ref={maskRef} />

      <group ref={groupRef} dispose={null}>
        {/* Main shirt */}
        <mesh
          ref={shirtRef}
          geometry={nodes.Shirt_Gray.geometry}
          material={mats.shirt}
          position={[0, 0.7, 0]}
        />

        {/* Room surfaces */}
        <mesh geometry={nodes.Floor.geometry} material={mats.floor} />
        <mesh geometry={nodes.Wall.geometry} material={mats.wall} />

        {/* Decorative props */}
        <mesh geometry={nodes.Asset.geometry} material={mats.assets} />
      </group>
    </group>
  );
}
