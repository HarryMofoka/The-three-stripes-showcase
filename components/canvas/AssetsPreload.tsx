/**
 * @file Route-scoped 3D asset preloader.
 *
 * Preloads only the assets required for the active route (home studio vs.
 * the currently viewed shirt slug) so initial page loads avoid fetching
 * unrelated variant textures and cube maps.
 */

"use client";

import { useEffect } from "react";
import { useParams, usePathname } from "next/navigation";
import { useGLTF, useTexture } from "@react-three/drei";

import {
  ENVIRONMENT_PATHS,
  STUDIO_TEXTURES,
  MODEL_PATHS,
  CUBE_MAP_FACES,
} from "@/lib/constants/textures";
import { isValidShirtSlug } from "@/lib/utils/validation";

const AssetsPreload = () => {
  const pathname = usePathname();
  const params = useParams();

  useEffect(() => {
    const slug = params?.slug;

    if (pathname === "/" || !isValidShirtSlug(slug)) {
      useGLTF.preload(MODEL_PATHS.mainStudio);
      Object.values(STUDIO_TEXTURES.main).forEach((path) => {
        if (typeof path === "string") {
          useTexture.preload(path);
        }
      });
      return;
    }

    // Detail page: preload shared shirt models + active variant textures only
    useGLTF.preload(MODEL_PATHS.shirtScrolling);
    const shirtSection = STUDIO_TEXTURES.shirts[slug];
    Object.values(shirtSection).forEach((section) => {
      if (typeof section === "object" && section !== null) {
        Object.values(section).forEach((texturePath) => {
          if (typeof texturePath === "string") {
            useTexture.preload(texturePath);
          }
        });
      }
    });

    CUBE_MAP_FACES.forEach((side) => {
      useTexture.preload(`${ENVIRONMENT_PATHS[slug]}${side}`);
    });
  }, [pathname, params?.slug]);

  return null;
};

export default AssetsPreload;
