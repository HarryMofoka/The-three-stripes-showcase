import type { ShirtType } from "./textures";

export interface ShirtProduct {
  id: string;
  slug: ShirtType;
  sku: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  currency: string;
  sizes: readonly string[];
  externalUrl: string;
}

const DEFAULT_STOREFRONT =
  process.env.NEXT_PUBLIC_STOREFRONT_URL || "https://www.adidas.com/us/originals";

export const SHIRT_CATALOG: Record<ShirtType, ShirtProduct> = {
  white: {
    id: "prod_three_stripes_white",
    slug: "white",
    sku: "TTS-WHT-001",
    name: "Three Stripes Classic White Tee",
    tagline: "Crisp cotton heritage silhouette",
    description:
      "Heavyweight combed cotton tee with contrast shoulder stripes, ribbed collar, and tailored boxy drape.",
    price: 55,
    currency: "USD",
    sizes: ["XS", "S", "M", "L", "XL"],
    externalUrl: `${DEFAULT_STOREFRONT}?variant=white`,
  },
  sport: {
    id: "prod_three_stripes_sport",
    slug: "sport",
    sku: "TTS-SPT-002",
    name: "Three Stripes Crimson Sport Jersey",
    tagline: "Breathable performance knit",
    description:
      "Moisture-wicking athletic jersey engineered with ventilation mesh panels and signature tonal stripes.",
    price: 68,
    currency: "USD",
    sizes: ["XS", "S", "M", "L", "XL"],
    externalUrl: `${DEFAULT_STOREFRONT}?variant=sport`,
  },
  gray: {
    id: "prod_three_stripes_gray",
    slug: "gray",
    sku: "TTS-GRY-003",
    name: "Three Stripes Slate Studio Tee",
    tagline: "Garment-dyed urban essential",
    description:
      "Soft-washed slate jersey finished with subtle tonal branding and reinforced double-needle hems.",
    price: 60,
    currency: "USD",
    sizes: ["XS", "S", "M", "L", "XL"],
    externalUrl: `${DEFAULT_STOREFRONT}?variant=gray`,
  },
};

export const SHIRT_CATALOG_LIST: ShirtProduct[] = [
  SHIRT_CATALOG.white,
  SHIRT_CATALOG.sport,
  SHIRT_CATALOG.gray,
];
