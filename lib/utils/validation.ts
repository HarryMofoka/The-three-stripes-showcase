/**
 * @file Runtime validation utilities for route parameters.
 *
 * Prevents invalid slugs from propagating into 3D components
 * where they would cause undefined texture lookups and crashes.
 */

import { VALID_SHIRT_SLUGS, type ShirtType } from "@/lib/constants/textures";

/**
 * Type-guard that checks whether a value is a valid ShirtType.
 *
 * @param value - The raw slug string from the URL.
 * @returns `true` if the slug maps to a known shirt variant.
 *
 * @example
 * ```ts
 * const slug = params?.slug;
 * if (!isValidShirtSlug(slug)) return notFound();
 * // slug is now narrowed to ShirtType
 * ```
 */
export function isValidShirtSlug(value: unknown): value is ShirtType {
  return (
    typeof value === "string" &&
    VALID_SHIRT_SLUGS.includes(value as ShirtType)
  );
}
