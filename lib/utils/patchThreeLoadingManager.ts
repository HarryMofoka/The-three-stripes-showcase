/**
 * @file Patches Three.js DefaultLoadingManager to defer callbacks.
 *
 * React Three Fiber's `useProgress` relies on synchronous callbacks from
 * Three's loading manager, but calling `setState` during the render phase
 * triggers React warnings. This patch wraps every callback in a
 * `setTimeout(…, 0)` so state updates are batched in the next microtask.
 *
 * Must be called once at module scope (before any assets are loaded).
 */

import * as THREE from "three";

type LoadingHandler = (...args: unknown[]) => void;

/**
 * Wraps the DefaultLoadingManager callbacks in `setTimeout(…, 0)`
 * to avoid React "setState during render" warnings.
 */
export function patchThreeLoadingManager(): void {
  // Only run in the browser (not during SSR)
  if (typeof window === "undefined") return;

  const manager = THREE.DefaultLoadingManager;

  // Capture original handlers
  const orig = {
    onStart: manager.onStart as LoadingHandler | null,
    onLoad: manager.onLoad as LoadingHandler | null,
    onProgress: manager.onProgress as LoadingHandler | null,
    onError: manager.onError as LoadingHandler | null,
  };

  /** Wraps a handler so it fires asynchronously */
  const defer =
    (fn?: LoadingHandler | null) =>
    (...args: unknown[]) =>
      fn && setTimeout(() => fn(...args), 0);

  // Replace each handler with a deferred version
  manager.onStart = defer(orig.onStart);
  manager.onLoad = defer(orig.onLoad);
  manager.onProgress = defer(orig.onProgress);
  manager.onError = defer(orig.onError);
}
