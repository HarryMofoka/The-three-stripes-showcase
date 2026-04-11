/**
 * @file Centralized registry of all texture, model, and video asset paths.
 *
 * This module is the single source of truth for every static asset
 * referenced by the 3D scene. All paths are relative to the `public/` directory.
 *
 * Structure:
 * - `STUDIO_TEXTURES.main`  → textures for the home page studio scene
 * - `STUDIO_TEXTURES.shirts` → per-shirt, per-section texture maps
 * - `ENVIRONMENT_PATHS`     → base directories for cube-map faces
 * - `VIDEO_TEXTURES`        → per-shirt promotional video clips
 * - `MODEL_PATHS`           → GLB model file locations
 */

// ---------------------------------------------------------------------------
// Main studio + per-shirt texture paths
// ---------------------------------------------------------------------------

export const STUDIO_TEXTURES = {
  /** Home page studio scene — environment + shirt textures */
  main: {
    defaultStudio: "/textures/main/Default_Studio_Baked_Texture.webp",
    whiteStudio: "/textures/main/White_Studio_Baked_Texture.webp",
    redStudio: "/textures/main/Red_Studio_Baked_Texture.webp",
    grayStudio: "/textures/main/Gray_Studio_Baked_Texture.webp",
    whiteShirt: "/textures/main/White_Shirt_BakedTexture.webp",
    sportShirt: "/textures/main/Sport_Shirt_Baked_Texture.webp",
    grayShirt: "/textures/main/Gray_Shirt_Baked_Texture.webp",
  },

  /** Per-shirt detail page textures, organized by section */
  shirts: {
    white: {
      first: {
        studio: "/textures/white/first/White_Studio_Baked_Texture.webp",
        speakers: "/textures/white/first/Speakers_Baked_Texture.webp",
        dj: "/textures/white/first/Dj_Baked_Texture.webp",
        shirt: "/textures/white/first/White_Shirt_Baked_Texture.webp",
        tv: "/textures/white/first/TV_Screen.webp",
      },
      second: {
        shirt: "/textures/white/second/White_Studio_Baked_Texture.webp",
        sphere: "/textures/white/second/Sphere_Env_Baked_Texture.webp",
      },
      third: {
        normal: "/textures/FloorNormal.png",
        overlay: "/textures/SmudgesOverlay.jpg",
        icon: "/textures/adidas.png",
      },
    },
    gray: {
      first: {
        shirt: "/textures/gray/first/Gray_Shirt_Baked_Texture.webp",
        assets: "/textures/gray/first/Assets_Baked_Texture.webp",
        wall: "/textures/gray/first/Wall_Baked_Texture.webp",
        floor: "/textures/gray/first/Floor_Baked_Texture.webp",
      },
      second: {
        shirt: "/textures/gray/second/Gray_Shirt_Baked_Texture.webp",
        sphere: "/textures/gray/second/Gray_Sphere_Env_Baked_Texture.webp",
      },
      third: {
        normal: "/textures/FloorNormal.png",
        overlay: "/textures/SmudgesOverlay.jpg",
        icon: "/textures/adidas.png",
      },
    },
    sport: {
      first: {
        shirt: "/textures/sport/first/Sport_Shirt_Baked_Texture.webp",
        env: "/textures/sport/first/Floor_Baked_Texutre.webp",
        skateboard: "/textures/sport/first/Skateboard_Baked_Texture.webp",
        ramp: "/textures/sport/first/Ramp_Baked_Texture.webp",
      },
      second: {
        shirt: "/textures/sport/second/Sport_Shirt_Baked_Texture.webp",
        sphere:
          "/textures/sport/second/Sport_Sphere_Env_Baked_Texture.webp",
      },
      third: {
        normal: "/textures/FloorNormal.png",
        overlay: "/textures/SmudgesOverlay.jpg",
        icon: "/textures/adidas.png",
      },
    },
  },
} as const;

// ---------------------------------------------------------------------------
// Environment cube-map base paths (append px.png, nx.png, etc.)
// ---------------------------------------------------------------------------

/** Base directory for per-shirt cube-map environment faces */
export const ENVIRONMENT_PATHS: Record<ShirtType, string> = {
  white: "/textures/white/third/",
  gray: "/textures/gray/third/",
  sport: "/textures/sport/third/",
};

// ---------------------------------------------------------------------------
// Video textures used in the third detail section
// ---------------------------------------------------------------------------

/** Per-shirt promotional video clips */
export const VIDEO_TEXTURES: Record<ShirtType, string> = {
  white: "/textures/white/third/adidas.mp4",
  gray: "/textures/gray/third/adidas.mp4",
  sport: "/textures/sport/third/adidas.mp4",
};

// ---------------------------------------------------------------------------
// 3D Model paths
// ---------------------------------------------------------------------------

/** GLB model file paths */
export const MODEL_PATHS = {
  mainStudio: "/models/main/MainStudio.glb",
  shirtScrolling: "/models/ShirtScrolling.glb",
  whiteStudio: "/models/white/WhiteStudio.glb",
  sportStudio: "/models/sport/SportStudio.glb",
  grayStudio: "/models/gray/GrayStudio.glb",
} as const;

// ---------------------------------------------------------------------------
// Cube-map face filenames (shared across all shirts)
// ---------------------------------------------------------------------------

/** Standard cube-map face names in the order Three.js expects */
export const CUBE_MAP_FACES = [
  "px.png",
  "nx.png",
  "py.png",
  "ny.png",
  "pz.png",
  "nz.png",
] as const;

// ---------------------------------------------------------------------------
// Derived types
// ---------------------------------------------------------------------------

/** Valid shirt type slugs (white | gray | sport) */
export type ShirtType = keyof typeof STUDIO_TEXTURES.shirts;

/** Valid section types within a shirt detail page */
export type SectionType = "first" | "second" | "third";

/** Utility type: extract texture keys for a given shirt + section */
export type TextureKey<
  S extends ShirtType,
  P extends SectionType,
> = keyof (typeof STUDIO_TEXTURES.shirts)[S][P];

/** Ordered list of valid slugs — used for validation and static params */
export const VALID_SHIRT_SLUGS: ShirtType[] = ["white", "gray", "sport"];
