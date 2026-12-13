/**
 * @file Custom hooks for loading and configuring Three.js textures.
 *
 * Wraps Drei's `useTexture`, `useVideoTexture`, and Three's
 * `CubeTextureLoader` with project-specific defaults (flipY, colorSpace).
 */

import * as THREE from "three";
import { useTexture, useVideoTexture } from "@react-three/drei";
import { useEffect, useMemo } from "react";

import {
  ENVIRONMENT_PATHS,
  STUDIO_TEXTURES,
  VIDEO_TEXTURES,
  CUBE_MAP_FACES,
  type SectionType,
  type ShirtType,
} from "@/lib/constants/textures";

// ---------------------------------------------------------------------------
// Main studio textures (home page)
// ---------------------------------------------------------------------------

/**
 * Loads and configures all textures for the home page studio scene.
 * Sets flipY = false and colorSpace = sRGB on each texture.
 */
export function useMainStudioTextures() {
  return useModifiedTextures(STUDIO_TEXTURES.main, true);
}

// ---------------------------------------------------------------------------
// Per-shirt section textures (detail pages)
// ---------------------------------------------------------------------------

/**
 * Loads textures for a specific shirt + section combination.
 *
 * @param shirtType   - The shirt variant (white, gray, sport).
 * @param section     - Which detail section (first, second, third).
 * @param setModifier - Whether to apply flipY/colorSpace. Default `true`.
 *                      Set to `false` for normal maps that need original settings.
 */
export function useShirtSectionTextures(
  shirtType: ShirtType,
  section: SectionType,
  setModifier = true,
) {
  const paths = STUDIO_TEXTURES.shirts[shirtType][section];
  return useModifiedTextures(paths, setModifier);
}

// ---------------------------------------------------------------------------
// Cube environment map
// ---------------------------------------------------------------------------

/**
 * Loads a cube-map environment texture for a given shirt type.
 *
 * Uses Three's CubeTextureLoader directly because Drei's `useCubeTexture`
 * was removed in recent versions. The load is memoized by path so it only
 * runs once per shirt variant.
 */
export function useShirtEnvCube(shirtType: ShirtType): THREE.CubeTexture {
  const path = ENVIRONMENT_PATHS[shirtType];

  const env = useMemo(() => {
    const tex = new THREE.CubeTextureLoader()
      .setPath(path)
      .load([...CUBE_MAP_FACES]);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, [path]);

  useEffect(() => {
    return () => {
      env.dispose();
    };
  }, [env]);

  return env;
}

// ---------------------------------------------------------------------------
// Video texture
// ---------------------------------------------------------------------------

/**
 * Loads a looping video texture for the given shirt type.
 * Used in the third detail section for the promotional clip.
 */
export function useShirtVideoTexture(shirtType: ShirtType) {
  const path = VIDEO_TEXTURES[shirtType];
  return useVideoTexture(path);
}

// ---------------------------------------------------------------------------
// Internal helper
// ---------------------------------------------------------------------------

/**
 * Loads textures from a path map and optionally sets flipY + sRGB.
 *
 * Uses a ref guard to ensure texture properties are only modified once,
 * avoiding repeated mutation on every render.
 */
function useModifiedTextures(
  paths: Record<string, string>,
  setModifier: boolean,
) {
  const textures = useTexture(paths);

  useEffect(() => {
    if (!setModifier) return;
    Object.values(textures).forEach((tex) => {
      tex.flipY = false;
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.needsUpdate = true;
    });
  }, [textures, setModifier]);

  return textures;
}
