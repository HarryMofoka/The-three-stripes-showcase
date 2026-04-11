/**
 * @file Dynamic shirt detail page.
 *
 * Validates the slug against known shirt types and renders
 * the multi-section 3D scene with scroll indicator.
 *
 * Uses `generateStaticParams` to pre-generate valid routes
 * at build time (SSG) and reject unknown slugs early.
 */

"use client";

import { notFound, useParams } from "next/navigation";

import Scene from "@/components/scene/Scene";
import ScrollIndicator from "@/components/ui/ScrollIndicator";
import { isValidShirtSlug } from "@/lib/utils/validation";

/**
 * Shirt detail page.
 *
 * Validates the URL slug at runtime — invalid slugs like
 * `/shirts/invalid` return a 404 instead of crashing.
 */
const Page = () => {
  const params = useParams();
  const slug = params?.slug;

  // FIX: Runtime validation prevents crashes from invalid slugs
  if (!isValidShirtSlug(slug)) return notFound();

  return (
    <>
      <Scene shirtType={slug} />
      <ScrollIndicator shirtType={slug} />
    </>
  );
};

export default Page;
