/**
 * @file Pure factory for converting a texture map into MeshBasicMaterials.
 *
 * This function is intentionally kept pure (no hooks) so it can be
 * composed by the `useMaterials` hook which handles memoization and disposal.
 */

import * as THREE from "three";

/**
 * Stencil props type — matches the object shape returned by Drei's `useMask`.
 * Imported as a type-only reference to avoid pulling in the hook at runtime.
 */
type StencilProps = {
  stencilRef?: number;
  stencilWrite?: boolean;
  stencilFunc?: THREE.StencilFunc;
  stencilFail?: THREE.StencilOp;
  stencilZFail?: THREE.StencilOp;
  stencilZPass?: THREE.StencilOp;
  [key: string]: unknown;
};

/**
 * Creates a `MeshBasicMaterial` for each texture entry.
 *
 * @param textures - Map of key → loaded THREE.Texture.
 * @param stencil  - Optional stencil properties (from `useMask`).
 * @returns Map of the same keys → MeshBasicMaterial instances.
 */
export function createMaterials(
  textures: Record<string, THREE.Texture>,
  stencil?: StencilProps,
): Record<string, THREE.MeshBasicMaterial> {
  const mats: Record<string, THREE.MeshBasicMaterial> = {};

  for (const [key, tex] of Object.entries(textures)) {
    mats[key] = new THREE.MeshBasicMaterial({
      map: tex,
      ...(stencil ?? {}),
    });
  }

  return mats;
}
