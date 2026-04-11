/**
 * @file Color constants for per-shirt theming.
 *
 * Each shirt variant maps to a set of colors used across
 * 2D UI elements (text) and 3D scene materials (wall backgrounds).
 */

import type { ShirtType } from "./textures";

/** Per-shirt color tokens used by ThirdModel walls and UI text */
export const SHIRT_COLORS: Record<
  ShirtType,
  { text: string; wall: string }
> = {
  sport: { text: "red", wall: "#2b0000" },
  white: { text: "black", wall: "white" },
  gray: { text: "white", wall: "#252525" },
} as const;
