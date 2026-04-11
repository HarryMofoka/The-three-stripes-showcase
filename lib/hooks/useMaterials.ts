/**
 * @file Hook for creating memoized Three.js materials with automatic cleanup.
 *
 * Solves the core performance issue: without memoization, each render creates
 * new MeshBasicMaterial instances that are never disposed, leaking GPU memory.
 *
 * This hook:
 * 1. Memoizes material creation so materials are only built when inputs change.
 * 2. Disposes old materials on dependency change and on unmount.
 */

import * as THREE from "three";
import { useMemo, useEffect, useRef } from "react";
import { createMaterials } from "@/lib/utils/materials";

/**
 * Creates memoized MeshBasicMaterials from a texture map, with disposal.
 *
 * @param textures - Map of key → loaded THREE.Texture.
 * @param stencil  - Optional stencil properties from `useMask`.
 * @returns Memoized map of key → MeshBasicMaterial.
 *
 * @example
 * ```tsx
 * const stencil = useMask(1);
 * const textures = useShirtSectionTextures("white", "first");
 * const mats = useMaterials(textures, stencil);
 * // mats are auto-disposed on unmount
 * ```
 */
export function useMaterials(
  textures: Record<string, THREE.Texture>,
  stencil?: Record<string, unknown>,
): Record<string, THREE.MeshBasicMaterial> {
  // Store previous materials for cleanup
  const prevMatsRef = useRef<Record<string, THREE.MeshBasicMaterial> | null>(
    null,
  );

  const mats = useMemo(() => {
    return createMaterials(textures, stencil);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [textures, stencil]);

  // Dispose previous materials when they change, and on unmount
  useEffect(() => {
    // If we had previous materials and they're different, dispose them
    if (prevMatsRef.current && prevMatsRef.current !== mats) {
      Object.values(prevMatsRef.current).forEach((m) => m.dispose());
    }
    prevMatsRef.current = mats;

    return () => {
      // Dispose current materials on unmount
      Object.values(mats).forEach((m) => m.dispose());
    };
  }, [mats]);

  return mats;
}
