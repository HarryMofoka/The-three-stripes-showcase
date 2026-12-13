/**
 * @file Scrolling shirt with marquee text — second detail section.
 *
 * This section sits behind the first section (z-index: -10) and becomes
 * visible as the stencil mask scrolls away. Features:
 * - Full 360° shirt rotation driven by scroll
 * - Text elements that scale in with staggered timing
 * - Infinite marquee text bands scrolling horizontally
 * - Sphere environment backdrop
 */

import * as THREE from "three";
import { useGLTF, useMask } from "@react-three/drei";
import { useGSAP } from "@gsap/react";
import { type RefObject, useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { useMediaQuery } from "react-responsive";

import {
  type ShirtType,
  type TextureKey,
  MODEL_PATHS,
} from "@/lib/constants/textures";
import { SHIRT_COLORS } from "@/lib/constants/colors";
import { useShirtSectionTextures } from "@/lib/hooks/useTextures";
import { useMaterials } from "@/lib/hooks/useMaterials";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type GLTFResult = {
  nodes: { [name: string]: THREE.Mesh };
};

interface SecondModelProps {
  shirtType: ShirtType;
}

// ---------------------------------------------------------------------------
// Constants for marquee animation
// ---------------------------------------------------------------------------

/** Width of top/bottom marquee text band (must match geometry) */
const TOP_BOTTOM_TEXT_WIDTH = 5.7;
/** Width of middle marquee text band (must match geometry) */
const MIDDLE_TEXT_WIDTH = 6.2;
/** Duration for one full marquee cycle (seconds) */
const MARQUEE_DURATION = 50;

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

/**
 * Second detail section: rotating shirt with text overlays.
 *
 * Animation sequence (driven by ScrollTrigger):
 * 1. Group rotation resets to face front
 * 2. Group moves to center and rotates 360°
 * 3. Scale normalizes, text fades out, marquee fades in
 */
export function SecondModel({ shirtType }: SecondModelProps) {
  const { nodes } = useGLTF(
    MODEL_PATHS.shirtScrolling,
  ) as unknown as GLTFResult;

  const stencil = useMask(1, true);
  const isMobile = useMediaQuery({ maxWidth: 768 });

  // Load textures and create memoized materials
  const textures = useShirtSectionTextures(shirtType, "second");
  const mats = useMaterials(textures, stencil) as Record<
    TextureKey<typeof shirtType, "second">,
    THREE.MeshBasicMaterial
  >;

  // -------------------------------------------------------------------------
  // Refs
  // -------------------------------------------------------------------------
  const marqueeText1Ref = useRef<THREE.Mesh>(null);
  const marqueeText1DupRef = useRef<THREE.Mesh>(null);
  const marqueeText2Ref = useRef<THREE.Mesh>(null);
  const marqueeText2DupRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const textsRef = useRef<THREE.Group>(null);

  // -------------------------------------------------------------------------
  // Text and marquee materials (memoized to prevent per-render allocation)
  // -------------------------------------------------------------------------
  const textColor = SHIRT_COLORS[shirtType]?.text ?? "black";

  const textsMaterial = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: textColor,
        transparent: true,
        opacity: 1,
        ...stencil,
      }),
    [textColor, stencil],
  );

  const marqueeMaterial = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: textColor,
        transparent: true,
        opacity: 0, // Starts invisible, faded in by ScrollTrigger
        ...stencil,
      }),
    [textColor, stencil],
  );

  // Dispose manually allocated materials on unmount or dependency change
  useEffect(() => {
    return () => {
      textsMaterial.dispose();
      marqueeMaterial.dispose();
    };
  }, [textsMaterial, marqueeMaterial]);

  // -------------------------------------------------------------------------
  // Main scroll animation
  // -------------------------------------------------------------------------
  useGSAP(() => {
    if (!groupRef.current) return;

    gsap
      .timeline({
        scrollTrigger: {
          trigger: "#second-section",
          start: "top top",
          end: "600% top",
          scrub: 1,
          pin: true,
        },
      })
      // Reset tilt to face camera
      .to(groupRef.current.rotation, { x: 0, duration: 0.2 })
      // Move to center + full 360° rotation
      .to(groupRef.current.position, { y: 0.7, duration: 0.8 }, "<")
      .to(groupRef.current.rotation, { y: -Math.PI * 2, duration: 0.8 }, "<")
      // Normalize scale
      .to(groupRef.current.scale, { x: 1, y: 1, z: 1, duration: 0.1 })
      // Swap text visibility: static text out, marquee in
      .to(textsMaterial, { opacity: 0, duration: 0.05 }, "<")
      .to(marqueeMaterial, { opacity: 0.1, duration: 0.05 }, "<")
      // Hold position
      .to(groupRef.current.position, { y: 0.7 })
      // Staggered text entrance
      .add(animateTexts(textsRef).duration(0.5), 0);
  }, []);

  // -------------------------------------------------------------------------
  // Marquee animation — infinite horizontal scrolling
  // -------------------------------------------------------------------------
  useGSAP(() => {
    if (
      !marqueeText1Ref.current ||
      !marqueeText1DupRef.current ||
      !marqueeText2Ref.current ||
      !marqueeText2DupRef.current
    )
      return;

    // Top/bottom band — scrolls left
    gsap.to(marqueeText1Ref.current.position, {
      x: `-=${TOP_BOTTOM_TEXT_WIDTH}`,
      duration: MARQUEE_DURATION,
      ease: "none",
      repeat: -1,
    });
    gsap.to(marqueeText1DupRef.current.position, {
      x: `-=${TOP_BOTTOM_TEXT_WIDTH}`,
      duration: MARQUEE_DURATION,
      ease: "none",
      repeat: -1,
    });

    // Middle band — scrolls right (opposite direction for visual interest)
    gsap.to(marqueeText2Ref.current.position, {
      x: `+=${MIDDLE_TEXT_WIDTH}`,
      duration: MARQUEE_DURATION,
      ease: "none",
      repeat: -1,
    });
    gsap.to(marqueeText2DupRef.current.position, {
      x: `+=${MIDDLE_TEXT_WIDTH}`,
      duration: MARQUEE_DURATION,
      ease: "none",
      repeat: -1,
    });
  });

  // -------------------------------------------------------------------------
  // Render
  // -------------------------------------------------------------------------
  return (
    <group
      ref={groupRef}
      dispose={null}
      scale={isMobile ? 1.5 : 2.2}
      rotation={[Math.PI / 8, Math.PI / 3, 0]}
      position-y={0.1}
    >
      {/* Main shirt mesh */}
      <mesh geometry={nodes.Shirt.geometry} material={mats.shirt} />

      {/* Sphere environment */}
      <mesh geometry={nodes.Sphere_ENV.geometry} material={mats.sphere} />

      {/* Static text overlays (fade out during scroll) */}
      <group ref={textsRef}>
        {Object.entries(nodes)
          .filter(([key]) => key.startsWith("Texts"))
          .map(([key, node]) => (
            <mesh
              key={key}
              geometry={node.geometry}
              material={textsMaterial}
              position={node.position}
            />
          ))}
      </group>

      {/* Marquee band: top/bottom (scrolls left) */}
      <mesh
        ref={marqueeText1Ref}
        geometry={nodes.Marquee_Top_Bottom.geometry}
        material={marqueeMaterial}
        position={[0, 0, 0]}
      />
      <mesh
        ref={marqueeText1DupRef}
        geometry={nodes.Marquee_Top_Bottom.geometry}
        material={marqueeMaterial}
        position={[TOP_BOTTOM_TEXT_WIDTH, 0, 0]}
      />

      {/* Marquee band: middle (scrolls right) */}
      <mesh
        ref={marqueeText2Ref}
        geometry={nodes.Marquee_Middle.geometry}
        material={marqueeMaterial}
        position={[0, 0, 0]}
      />
      <mesh
        ref={marqueeText2DupRef}
        geometry={nodes.Marquee_Middle.geometry}
        material={marqueeMaterial}
        position={[-MIDDLE_TEXT_WIDTH, 0, 0]}
      />
    </group>
  );
}

// ---------------------------------------------------------------------------
// Helper: staggered text entrance animation
// ---------------------------------------------------------------------------

/**
 * Creates a GSAP timeline that staggers the entrance of text meshes.
 * Each mesh scales from 0 and slides down slightly.
 */
function animateTexts(textsRef: RefObject<THREE.Group | null>): GSAPTimeline {
  if (!textsRef.current) return gsap.timeline();

  const meshes = textsRef.current.children as THREE.Mesh[];
  const tl = gsap.timeline();

  meshes.forEach((mesh, i) => {
    tl.from(
      mesh.scale,
      { x: 0, y: 0, z: 0, duration: 1, ease: "circ.out" },
      i * 0.1,
    );
    tl.from(
      mesh.position,
      { y: "+=0.04", duration: 1, ease: "back.out" },
      i * 0.1,
    );
  });

  return tl;
}
