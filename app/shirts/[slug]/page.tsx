/**
 * @file Dynamic shirt detail page (Server Component with SSG).
 *
 * Uses `generateStaticParams` to pre-generate valid routes at build time
 * and `notFound()` to reject unknown slugs early.
 */

import type { Metadata } from "next";
import { notFound } from "next/navigation";

import ShirtDetailClient from "@/components/scene/ShirtDetailClient";
import { VALID_SHIRT_SLUGS } from "@/lib/constants/textures";
import { isValidShirtSlug } from "@/lib/utils/validation";

export function generateStaticParams() {
  return VALID_SHIRT_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (!isValidShirtSlug(slug)) {
    return { title: "Product Not Found | The Three Stripes 3D Showcase" };
  }
  const label = slug.charAt(0).toUpperCase() + slug.slice(1);
  return {
    title: `${label} Edition Tee | The Three Stripes 3D Showcase`,
    description: `Explore the ${label} Edition Three Stripes 3D apparel showcase with interactive WebGL lighting and scroll-driven animations.`,
    openGraph: {
      title: `${label} Edition Tee | The Three Stripes 3D Showcase`,
      description: `Interactive 3D view of the ${label} Edition Three Stripes tee.`,
      type: "website",
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (!isValidShirtSlug(slug)) {
    notFound();
  }

  return <ShirtDetailClient shirtType={slug} />;
}
