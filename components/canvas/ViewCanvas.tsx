/**
 * @file Root Three.js canvas wrapper.
 *
 * Renders a fixed, full-viewport Canvas that hosts all 3D views.
 * Uses Drei's `<View.Port>` system so each page section can define
 * its own 3D content via `<View>` components in the React tree.
 *
 * Also applies the Three.js loading manager patch to prevent
 * React "setState during render" warnings.
 */

"use client";

import { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { View } from "@react-three/drei";

import Rig from "./Rig";
import LoadingSkeleton from "@/components/ui/LoadingSkeleton";
import AssetsPreload from "./AssetsPreload";
import { patchThreeLoadingManager } from "@/lib/utils/patchThreeLoadingManager";

// Patch the loading manager once at module scope (before any assets load)
patchThreeLoadingManager();

/**
 * Global Three.js canvas positioned behind all page content.
 *
 * - Fixed position covers the entire viewport.
 * - Camera is set at a comfortable distance for the shirt models.
 * - Event source is set to `document.body` for cross-view pointer events.
 * - Stencil buffer is enabled for the mask/reveal transitions.
 */
const ViewCanvas = () => {
  // Defer event source to avoid SSR mismatch (document doesn't exist on server)
  const [eventSource, setEventSource] = useState<HTMLElement | null>(null);

  useEffect(() => {
    setEventSource(document.body);
  }, []);

  return (
    <Canvas
      style={{ position: "fixed", inset: 0, overflow: "hidden" }}
      camera={{ position: [0, 0.7, 3], fov: 30 }}
      eventSource={eventSource ?? undefined}
      eventPrefix="client"
      gl={{ stencil: true }}
    >
      {/* Preload all critical assets so the loading screen can track progress */}
      <AssetsPreload />

      {/* Suspense boundary shows loading UI while models/textures download */}
      <Suspense fallback={<LoadingSkeleton />}>
        <View.Port />
      </Suspense>

      {/* Mouse-tracked camera rig for subtle parallax effect */}
      <Rig />
    </Canvas>
  );
};

export default ViewCanvas;
