"use client";

import Scene from "@/components/scene/Scene";
import ScrollIndicator from "@/components/ui/ScrollIndicator";
import ProductDrawer from "@/components/ui/ProductDrawer";
import type { ShirtType } from "@/lib/constants/textures";

interface ShirtDetailClientProps {
  shirtType: ShirtType;
}

export default function ShirtDetailClient({
  shirtType,
}: ShirtDetailClientProps) {
  return (
    <>
      <Scene shirtType={shirtType} />
      <ScrollIndicator shirtType={shirtType} />
      <ProductDrawer shirtType={shirtType} />
    </>
  );
}
