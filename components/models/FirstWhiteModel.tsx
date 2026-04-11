/**
 * @file White shirt detail scene — first section (DJ studio).
 *
 * Renders the white shirt in a DJ studio environment with
 * speakers, LED cubes, and a TV screen. Uses the shared
 * scroll animation from useFirstAnimation.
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
 * White shirt first-section model.
 *
 * Scene elements: DJ table, speakers, LED cube, TV screen, walls, floor.
 * All meshes use baked textures (MeshBasicMaterial) for maximum performance.
 */
export function FirstWhiteModel() {
  const { nodes } = useGLTF(
    MODEL_PATHS.whiteStudio,
  ) as unknown as GLTFResult;

  // Stencil mask for scroll-reveal transitions
  const stencil = useMask(1);

  // Refs for scroll animation targets
  const shirtRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const maskRef = useRef<THREE.Mesh>(null);

  // Load textures and create memoized materials with auto-disposal
  const textures = useShirtSectionTextures("white", "first");
  const mats = useMaterials(textures, stencil) as Record<
    TextureKey<"white", "first">,
    THREE.MeshBasicMaterial
  >;

  // Attach shared scroll-triggered animation
  useFirstAnimation(groupRef, shirtRef, maskRef);

  return (
    <group>
      <Masking ref={maskRef} />

      <group ref={groupRef} dispose={null}>
        {/* Environment props */}
        <mesh geometry={nodes.DJ_Table.geometry} material={mats.dj} />
        <mesh geometry={nodes.Speakers.geometry} material={mats.speakers} />
        <mesh geometry={nodes.LED_Cube_White.geometry} material={mats.studio} />

        {/* Main shirt mesh */}
        <mesh
          ref={shirtRef}
          geometry={nodes.Shirt_White.geometry}
          position={[0, 0.7, 0]}
          material={mats.shirt}
        />

        {/* Room surfaces */}
        <mesh geometry={nodes.Wall.geometry} material={mats.studio} />
        <mesh geometry={nodes.Floor.geometry} material={mats.studio} />

        {/* TV */}
        <mesh geometry={nodes.TV.geometry} material={mats.studio} />
        <mesh geometry={nodes.TV_Screen.geometry} material={mats.tv} />
      </group>
    </group>
  );
}
