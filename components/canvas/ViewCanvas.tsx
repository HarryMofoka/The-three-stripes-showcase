/**
 * @file Root Three.js canvas wrapper with WebGL ErrorBoundary and context-loss recovery.
 */

"use client";

import React, { Component, Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { View } from "@react-three/drei";

import Rig from "./Rig";
import LoadingSkeleton from "@/components/ui/LoadingSkeleton";
import AssetsPreload from "./AssetsPreload";
import { patchThreeLoadingManager } from "@/lib/utils/patchThreeLoadingManager";

patchThreeLoadingManager();

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="fixed inset-0 z-0 flex flex-col items-center justify-center bg-zinc-950 text-white p-6 text-center"
        >
          <p className="text-sm font-semibold tracking-wider uppercase">
            3D WebGL View Unavailable
          </p>
          <p className="mt-2 max-w-md text-xs text-zinc-400">
            Your browser or graphics driver could not initialize the 3D scene.
            You can still browse the product catalog using the navigation controls.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

const ViewCanvas = () => {
  const [eventSource, setEventSource] = useState<HTMLElement | null>(null);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    setEventSource(document.body);
  }, []);

  if (contextLost) {
    return (
      <div
        role="alert"
        className="fixed inset-0 z-0 flex flex-col items-center justify-center bg-zinc-950 text-white p-6 text-center"
      >
        <p className="text-sm font-semibold tracking-wider uppercase">
          WebGL Context Lost
        </p>
        <button
          type="button"
          onClick={() => setContextLost(false)}
          className="mt-3 rounded border border-white/25 px-4 py-1.5 text-xs uppercase tracking-wider hover:bg-white/10 cursor-pointer"
        >
          Restore 3D View
        </button>
      </div>
    );
  }

  return (
    <WebGLErrorBoundary>
      <Canvas
        style={{ position: "fixed", inset: 0, overflow: "hidden" }}
        camera={{ position: [0, 0.7, 3], fov: 30 }}
        eventSource={eventSource ?? undefined}
        eventPrefix="client"
        gl={{ stencil: true }}
        onCreated={({ gl }) => {
          const canvas = gl.domElement;
          const handleLost = (e: Event) => {
            e.preventDefault();
            setContextLost(true);
          };
          const handleRestored = () => {
            setContextLost(false);
          };
          canvas.addEventListener("webglcontextlost", handleLost, false);
          canvas.addEventListener("webglcontextrestored", handleRestored, false);
        }}
      >
        <AssetsPreload />
        <Suspense fallback={<LoadingSkeleton />}>
          <View.Port />
        </Suspense>
        <Rig />
      </Canvas>
    </WebGLErrorBoundary>
  );
};

export default ViewCanvas;
