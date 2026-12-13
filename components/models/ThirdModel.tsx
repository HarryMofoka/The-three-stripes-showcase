/**
 * @file Reflective showroom — third detail section.
 *
 * Features:
 * - Video texture playing on a screen above a reflective floor
 * - MeshReflectorMaterial for realistic floor reflections
 * - Textured wall backdrop with environment cube map
 * - 3D "SHOP THE COLLECTION" button that opens external link
 * - adidas logo icon
 * - Scroll-triggered mask reveal animation
 */

import * as THREE from "three";
import { useCallback, useEffect, useMemo, useRef } from "react";
import { type ThreeEvent } from "@react-three/fiber";
import { MeshReflectorMaterial, Text, useMask } from "@react-three/drei";
import { useMediaQuery } from "react-responsive";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import { SHIRT_COLORS } from "@/lib/constants/colors";
import { type ShirtType, type TextureKey } from "@/lib/constants/textures";
import {
  useShirtEnvCube,
  useShirtSectionTextures,
  useShirtVideoTexture,
} from "@/lib/hooks/useTextures";
import Masking from "@/components/scene/Masking";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface ThirdModelProps {
  shirtType: ShirtType;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

/**
 * Third detail section: video screen + reflective floor showroom.
 *
 * The mask slides in from below to reveal this section as the
 * user scrolls past the second section.
 */
const ThirdModel = ({ shirtType }: ThirdModelProps) => {
  const isMobile = useMediaQuery({ maxWidth: 1024 });

  // Stencil mask for section reveal
  const stencil = useMask(1);
  const maskRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  // Load textures (normal map, overlay, icon)
  const textures = useShirtSectionTextures(shirtType, "third", false) as Record<
    TextureKey<typeof shirtType, "third">,
    THREE.Texture
  >;

  // Load cube environment map for reflections
  const envMap = useShirtEnvCube(shirtType);

  // Load promotional video texture
  const video = useShirtVideoTexture(shirtType);

  // FIX: Removed console.log(envMap) that was left in production

  // -------------------------------------------------------------------------
  // Scroll animation — mask slides up to reveal section
  // -------------------------------------------------------------------------
  useGSAP(() => {
    if (!groupRef.current || !maskRef.current) return;

    gsap
      .timeline({
        scrollTrigger: {
          trigger: "#third-section",
          start: "top top",
          end: "bottom top",
          scrub: 1,
          pin: true,
        },
      })
      .from(maskRef.current.position, { y: -3 })
      .from(maskRef.current.rotation, { z: -0.3 }, "<");
  });

  // -------------------------------------------------------------------------
  // Color helpers
  // -------------------------------------------------------------------------
  const textColor = useMemo(
    () => SHIRT_COLORS[shirtType]?.text ?? "black",
    [shirtType],
  );
  const wallColor = useMemo(
    () => SHIRT_COLORS[shirtType]?.wall ?? "white",
    [shirtType],
  );

  // -------------------------------------------------------------------------
  // CTA button handler
  // -------------------------------------------------------------------------

  /**
   * Opens the collection page in a new tab.
   * FIX: Added noopener,noreferrer to prevent tabnabbing attacks.
   */
  const handleButtonClick = useCallback(
    (e: ThreeEvent<MouseEvent>) => {
      e.stopPropagation();
      const baseUrl =
        process.env.NEXT_PUBLIC_STOREFRONT_URL ||
        "https://www.adidas.com/us/originals";
      const targetUrl = `${baseUrl}${baseUrl.includes("?") ? "&" : "?"}variant=${encodeURIComponent(shirtType)}`;
      window.open(targetUrl, "_blank", "noopener,noreferrer");
    },
    [shirtType],
  );

  // FIX: Clean up cursor style on unmount (prevents stuck pointer)
  useEffect(() => {
    return () => {
      document.body.style.cursor = "auto";
    };
  }, []);

  // -------------------------------------------------------------------------
  // Render
  // -------------------------------------------------------------------------
  return (
    <group>
      <Masking ref={maskRef} />

      <group ref={groupRef}>
        {/* Video screen above the reflective floor */}
        <mesh
          scale={isMobile ? 0.06 : 0.1}
          rotation-y={-Math.PI / 6}
          position={isMobile ? [0, 0.45, 0] : [0.2, 0.65, 0]}
        >
          <planeGeometry args={[16, 9]} />
          <meshBasicMaterial map={video} {...stencil} />
        </mesh>

        {/* Reflective floor */}
        <mesh position-y={0.2} rotation-x={-Math.PI / 2}>
          <planeGeometry args={[10, 3]} />
          <MeshReflectorMaterial
            envMap={envMap}
            normalMap={textures.normal}
            map={textures.overlay}
            blur={[300, 30]}
            resolution={isMobile ? 512 : 1024}
            mixBlur={1}
            mixStrength={10}
            roughness={0.8}
            depthScale={1.2}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.4}
            metalness={0}
            {...stencil}
          />
        </mesh>

        {/* Wall backdrop */}
        <mesh position={[0, 5, -1.3]}>
          <planeGeometry args={[10, 10]} />
          <meshBasicMaterial
            color={wallColor}
            map={textures.overlay}
            {...stencil}
          />
        </mesh>

        {/* 3D UI: logo + CTA button */}
        <group
          position={isMobile ? [0, 0.9, 0] : [-0.8, 0.7, 0]}
          rotation={isMobile ? [0, -Math.PI / 9, 0] : [0, Math.PI / 9, 0]}
        >
          {/* adidas logo */}
          <mesh position={[0, 0.1, 0]}>
            <planeGeometry args={[0.5, 0.2]} />
            <meshBasicMaterial
              color={textColor}
              map={textures.icon}
              transparent
              {...stencil}
            />
          </mesh>

          {/* "SHOP THE COLLECTION" button */}
          <group
            onClick={handleButtonClick}
            onPointerEnter={() => {
              document.body.style.cursor = "pointer";
            }}
            onPointerLeave={() => {
              document.body.style.cursor = "auto";
            }}
          >
            <mesh>
              <boxGeometry args={[0.5, 0.12, 0.02]} />
              <meshBasicMaterial color={textColor} {...stencil} />
            </mesh>
            <Text
              fontSize={0.035}
              anchorX="center"
              anchorY="middle"
              position={[0, 0, 0.03]}
            >
              SHOP THE COLLECTION
              <meshBasicMaterial
                color={textColor === "black" ? "white" : "black"}
                {...stencil}
              />
            </Text>
          </group>
        </group>
      </group>
    </group>
  );
};

export default ThirdModel;
