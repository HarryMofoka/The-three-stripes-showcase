/**
 * @file Preloads all critical 3D assets on mount.
 *
 * Calls `useGLTF.preload()` and `useTexture.preload()` for every
 * model and texture in the project so Drei's `useProgress` hook
 * can track loading progress in the LoadingSkeleton overlay.
 *
 * This component renders nothing — it exists solely for its side effects.
 */

import {
  ENVIRONMENT_PATHS,
  STUDIO_TEXTURES,
  MODEL_PATHS,
  CUBE_MAP_FACES,
  VALID_SHIRT_SLUGS,
  type ShirtType,
} from "@/lib/constants/textures";
import { useGLTF, useTexture } from "@react-three/drei";

const AssetsPreload = () => {
  // -------------------------------------------------------------------------
  // Preload all GLB models
  // -------------------------------------------------------------------------
  Object.values(MODEL_PATHS).forEach((path) => {
    useGLTF.preload(path);
  });

  // -------------------------------------------------------------------------
  // Preload main studio textures (home page)
  // -------------------------------------------------------------------------
  Object.values(STUDIO_TEXTURES.main).forEach((path) => {
    if (typeof path === "string") {
      useTexture.preload(path);
    }
  });

  // -------------------------------------------------------------------------
  // Preload all per-shirt textures (detail pages)
  // -------------------------------------------------------------------------
  VALID_SHIRT_SLUGS.forEach((shirtType: ShirtType) => {
    const shirtSection = STUDIO_TEXTURES.shirts[shirtType];

    Object.values(shirtSection).forEach((section) => {
      if (typeof section === "object" && section !== null) {
        Object.values(section).forEach((texturePath) => {
          if (typeof texturePath === "string") {
            useTexture.preload(texturePath);
          }
        });
      }
    });
  });

  // -------------------------------------------------------------------------
  // Preload cube-map environment faces for each shirt
  // -------------------------------------------------------------------------
  VALID_SHIRT_SLUGS.forEach((shirtType: ShirtType) => {
    CUBE_MAP_FACES.forEach((side) => {
      useTexture.preload(`${ENVIRONMENT_PATHS[shirtType]}${side}`);
    });
  });

  // This component only exists for preloading side effects
  return null;
};

export default AssetsPreload;
