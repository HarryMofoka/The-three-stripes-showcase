/**
 * @file Home page 3D scene — three shirts in a studio environment.
 *
 * Features:
 * - Three clickable shirt meshes arranged in a fan layout
 * - Hover effects: environment color change + scale-up animation
 * - Entry animation: group slides in from below on first visit
 * - Mobile carousel: left/right arrows shift the visible shirt
 * - Navigation: clicking a shirt routes to its detail page
 */

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import * as THREE from "three";
import { useGLTF } from "@react-three/drei";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useMediaQuery } from "react-responsive";

import { useMainStudioTextures } from "@/lib/hooks/useTextures";
import { useMaterials } from "@/lib/hooks/useMaterials";
import {
  STUDIO_TEXTURES,
  MODEL_PATHS,
} from "@/lib/constants/textures";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type GLTFResult = {
  nodes: { [name: string]: THREE.Mesh };
};

interface MainStudioModelProps {
  /** Index of the currently visible shirt on mobile (0-2) */
  currentIndex: number;
  /** Global scale factor (reduced on mobile for viewport fit) */
  scale: number;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

/**
 * Home page studio scene with three interactive shirt models.
 *
 * The shirts are arranged in a fan layout with the center shirt
 * slightly closer to the camera. Hovering over a shirt:
 * 1. Changes the environment backdrop color
 * 2. Scales the shirt up slightly (1.05×)
 * 3. Rotates it to face the camera
 */
export function MainStudioModel({ currentIndex, scale }: MainStudioModelProps) {
  const { nodes } = useGLTF(MODEL_PATHS.mainStudio) as unknown as GLTFResult;

  // Load and memoize all textures + materials
  const textures = useMainStudioTextures();
  const mats = useMaterials(textures) as Record<
    keyof typeof STUDIO_TEXTURES.main,
    THREE.MeshBasicMaterial
  >;

  // -------------------------------------------------------------------------
  // Shirt configuration — positions, rotations, materials, and slugs
  // -------------------------------------------------------------------------
  const shirts = useMemo(
    () => [
      {
        position: [0.65, 0.7, -0.45] as [number, number, number],
        rotation: [0, Math.PI / 9, 0] as [number, number, number],
        geometry: nodes.Shirt_White.geometry,
        material: mats.whiteShirt,
        hoverdMat: mats.whiteStudio,
        slug: "white",
      },
      {
        position: [0, 0.7, 0] as [number, number, number],
        rotation: [0, 0, 0] as [number, number, number],
        geometry: nodes.Shirt_Sport.geometry,
        material: mats.sportShirt,
        hoverdMat: mats.redStudio,
        slug: "sport",
      },
      {
        position: [-0.65, 0.7, -0.45] as [number, number, number],
        rotation: [0, -Math.PI / 9, 0] as [number, number, number],
        geometry: nodes.Shirt_Gray.geometry,
        material: mats.grayShirt,
        hoverdMat: mats.grayStudio,
        slug: "gray",
      },
    ],
    [nodes, mats],
  );

  // Environment material state (changes on hover)
  const [envMaterial, setEnvMaterial] = useState<THREE.MeshBasicMaterial>(
    mats.defaultStudio,
  );

  // Refs for animation targets
  const groupRef = useRef<THREE.Group>(null);
  const meshRefs = useRef<(THREE.Mesh | null)[]>([]);
  const tlRefs = useRef<GSAPTimeline[]>([]);
  const router = useRouter();
  const isMobileCarousel = useMediaQuery({ maxWidth: 768 });

  // -------------------------------------------------------------------------
  // Prefetch detail pages for instant navigation
  // -------------------------------------------------------------------------
  useEffect(() => {
    shirts.forEach((shirt) => {
      router.prefetch(`/shirts/${shirt.slug}`);
    });
  }, [router, shirts]);

  // FIX: Clean up cursor style on unmount (prevents stuck pointer)
  useEffect(() => {
    return () => {
      document.body.style.cursor = "auto";
    };
  }, []);

  // -------------------------------------------------------------------------
  // Entry animation — plays once per session
  // -------------------------------------------------------------------------
  useGSAP(() => {
    // FIX: Wrapped sessionStorage access in try/catch for sandboxed environments
    let hasAnimationRun = false;
    try {
      hasAnimationRun = sessionStorage.getItem("mainStudioAnimationRan") === "true";
    } catch {
      // sessionStorage unavailable (iframe sandbox, etc.) — always animate
    }

    if (!groupRef.current || hasAnimationRun) return;

    // Slide the group up from below
    gsap.from(groupRef.current.position, {
      y: -0.15,
      z: 2,
      duration: 4,
      ease: "power4.inOut",
      onComplete: () => {
        try {
          sessionStorage.setItem("mainStudioAnimationRan", "true");
        } catch {
          // Silently ignore storage errors
        }
      },
    });

    // Fan the shirts outward from center
    meshRefs.current.forEach((shirt) => {
      if (!shirt) return;
      gsap.from(shirt.position, {
        x: shirt.position.x * 2,
        delay: 1,
        duration: 3,
        ease: "power2.out",
      });
      gsap.from(shirt.rotation, {
        y: shirt.rotation.y * 4,
        delay: 1,
        duration: 3,
        ease: "power2.out",
      });
    });
  });

  // -------------------------------------------------------------------------
  // Hover animations — scale up + rotate to center
  // -------------------------------------------------------------------------
  useGSAP(() => {
    if (!meshRefs.current) return;

    meshRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      tlRefs.current[i] = gsap
        .timeline({ paused: true })
        .to(mesh.rotation, { y: 0, duration: 1, ease: "power1.inOut" })
        .to(
          mesh.scale,
          {
            x: 1.05,
            y: 1.05,
            z: 1.05,
            duration: 1,
            ease: "power1.inOut",
          },
          "<",
        );
    });
  });

  // -------------------------------------------------------------------------
  // Mobile carousel — deterministic absolute positions/rotations per index
  // -------------------------------------------------------------------------
  useGSAP(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = prefersReducedMotion ? 0 : 0.6;

    if (!isMobileCarousel) {
      for (let i = 0; i < shirts.length; i++) {
        const mesh = meshRefs.current[i];
        if (!mesh) continue;
        gsap.to(mesh.position, {
          x: shirts[i].position[0],
          z: shirts[i].position[2],
          duration,
        });
        gsap.to(mesh.rotation, {
          y: shirts[i].rotation[1],
          duration,
        });
      }
      return;
    }

    const xShift = currentIndex === 0 ? -0.65 : currentIndex === 2 ? 0.65 : 0;
    const targetEnv =
      currentIndex === 0
        ? mats.whiteStudio
        : currentIndex === 2
          ? mats.grayStudio
          : mats.redStudio;

    for (let i = 0; i < shirts.length; i++) {
      const mesh = meshRefs.current[i];
      if (!mesh) continue;

      const targetX = shirts[i].position[0] + xShift;
      const targetZ = i === currentIndex ? 0 : -0.45;
      const targetRotY =
        currentIndex === 1 ? shirts[i].rotation[1] : 0;

      gsap.to(mesh.position, { x: targetX, z: targetZ, duration });
      gsap.to(mesh.rotation, { y: targetRotY, duration });
    }
    setEnvMaterial(targetEnv);
  }, [currentIndex, isMobileCarousel]);

  // -------------------------------------------------------------------------
  // Event handlers
  // -------------------------------------------------------------------------

  /** On hover: change environment + play scale animation */
  function enterHandler(index: number, material: THREE.MeshBasicMaterial) {
    document.body.style.cursor = "pointer";
    setEnvMaterial(material);
    tlRefs.current[index]?.play();
  }

  /** On leave: reset cursor + reverse scale animation */
  function leaveHandler(index: number) {
    document.body.style.cursor = "auto";
    tlRefs.current[index]?.reverse();
  }

  /** On click: navigate to shirt detail page */
  function handleClick(slug: string) {
    router.push(`/shirts/${slug}`);
    document.body.style.cursor = "auto";
  }

  // -------------------------------------------------------------------------
  // Render
  // -------------------------------------------------------------------------
  return (
    <group ref={groupRef} dispose={null} scale={scale}>
      {/* Studio environment backdrop */}
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Environment.geometry}
        material={envMaterial}
      />

      {/* Interactive shirt meshes */}
      {shirts.map((shirt, i) => (
        <mesh
          key={shirt.slug}
          ref={(m) => {
            if (!m) return;
            meshRefs.current[i] = m;
          }}
          geometry={shirt.geometry}
          material={shirt.material}
          position={shirt.position}
          rotation={shirt.rotation}
          onPointerEnter={() => enterHandler(i, shirt.hoverdMat)}
          onPointerLeave={() => leaveHandler(i)}
          onClick={() => handleClick(shirt.slug)}
        />
      ))}

      {/* Invisible hitbox mesh — resets environment when pointer leaves all shirts */}
      <mesh
        geometry={nodes.Hitbox.geometry}
        scale={[2.52, 1, 1]}
        visible={false}
        onPointerLeave={() => setEnvMaterial(mats.defaultStudio)}
      />
    </group>
  );
}
