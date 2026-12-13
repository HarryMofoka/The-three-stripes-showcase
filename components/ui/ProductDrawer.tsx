"use client";

import { useEffect, useState } from "react";
import { SHIRT_CATALOG } from "@/lib/constants/catalog";
import type { ShirtType } from "@/lib/constants/textures";

interface BagItem {
  sku: string;
  name: string;
  size: string;
  price: number;
  qty: number;
}

const BAG_KEY = "three_stripes_bag_v1";

export default function ProductDrawer({ shirtType }: { shirtType: ShirtType }) {
  const product = SHIRT_CATALOG[shirtType];
  const [selectedSize, setSelectedSize] = useState<string>("M");
  const [bagCount, setBagCount] = useState<number>(0);
  const [addedNotice, setAddedNotice] = useState<string>("");

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(BAG_KEY);
      if (raw) {
        const items = JSON.parse(raw) as BagItem[];
        setBagCount(items.reduce((sum, item) => sum + item.qty, 0));
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleAddToBag = () => {
    try {
      const raw = window.localStorage.getItem(BAG_KEY);
      const items: BagItem[] = raw ? JSON.parse(raw) : [];
      const existing = items.find(
        (item) => item.sku === product.sku && item.size === selectedSize,
      );
      if (existing) {
        existing.qty += 1;
      } else {
        items.push({
          sku: product.sku,
          name: product.name,
          size: selectedSize,
          price: product.price,
          qty: 1,
        });
      }
      window.localStorage.setItem(BAG_KEY, JSON.stringify(items));
      setBagCount(items.reduce((sum, item) => sum + item.qty, 0));
      setAddedNotice(`Added size ${selectedSize} to bag`);
      setTimeout(() => setAddedNotice(""), 2500);
    } catch {
      setAddedNotice(`Selected size ${selectedSize}`);
    }
  };

  return (
    <aside
      aria-label="Product details and purchase controls"
      className="fixed bottom-12 right-5 z-30 w-72 rounded-2xl border border-white/15 bg-zinc-950/85 p-4 text-white backdrop-blur-md shadow-2xl"
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-[10px] uppercase tracking-widest text-zinc-400">
            {product.sku}
          </p>
          <h1 className="text-sm font-semibold leading-snug">{product.name}</h1>
        </div>
        <span className="text-sm font-bold">${product.price}</span>
      </div>
      <p className="mt-1.5 text-[11px] leading-relaxed text-zinc-300">
        {product.description}
      </p>

      <div className="mt-3">
        <span className="text-[10px] uppercase tracking-wider text-zinc-400">
          Size
        </span>
        <div
          className="mt-1.5 flex gap-1.5"
          role="radiogroup"
          aria-label="Select shirt size"
        >
          {product.sizes.map((size) => (
            <button
              key={size}
              type="button"
              role="radio"
              aria-checked={selectedSize === size}
              onClick={() => setSelectedSize(size)}
              className={`flex-1 rounded-md border py-1 text-[11px] font-medium transition cursor-pointer ${
                selectedSize === size
                  ? "border-white bg-white text-black"
                  : "border-white/20 text-white/80 hover:border-white/50"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          onClick={handleAddToBag}
          className="flex-1 rounded-lg bg-white py-2 text-xs font-semibold text-black hover:bg-zinc-200 transition cursor-pointer"
        >
          Add to Bag {bagCount > 0 ? `(${bagCount})` : ""}
        </button>
        <a
          href={product.externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-white/25 px-3 py-2 text-xs font-medium text-white hover:bg-white/10 transition"
        >
          Store
        </a>
      </div>

      {addedNotice && (
        <p role="status" className="mt-2 text-[11px] text-emerald-400">
          {addedNotice}
        </p>
      )}
    </aside>
  );
}
