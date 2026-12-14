import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();

test("ThirdModel does not link to placeholder google.com and Footer uses accessible buttons", () => {
  const third = fs.readFileSync(path.join(root, "components/models/ThirdModel.tsx"), "utf8");
  const footer = fs.readFileSync(path.join(root, "components/ui/Footer.tsx"), "utf8");
  assert.doesNotMatch(third, /google\.com/i);
  assert.match(footer, /role="dialog"/);
  assert.match(footer, /TERMS &amp; CONDITIONS/);
});

test("app/shirts/[slug]/page.tsx is a Server Component with generateStaticParams and generateMetadata", () => {
  const page = fs.readFileSync(path.join(root, "app/shirts/[slug]/page.tsx"), "utf8");
  assert.doesNotMatch(page, /["']use client["']/);
  assert.match(page, /export function generateStaticParams/);
  assert.match(page, /export async function generateMetadata/);
});

test("app/layout.tsx loads Latin font subset and ViewCanvas includes WebGL error boundary", () => {
  const layout = fs.readFileSync(path.join(root, "app/layout.tsx"), "utf8");
  const canvas = fs.readFileSync(path.join(root, "components/canvas/ViewCanvas.tsx"), "utf8");
  assert.match(layout, /"latin"/);
  assert.match(canvas, /WebGLErrorBoundary/);
  assert.match(canvas, /webglcontextlost/);
});

test("product catalog, bag drawer, and custom error/not-found routes exist", () => {
  const catalog = fs.readFileSync(path.join(root, "lib/constants/catalog.ts"), "utf8");
  assert.match(catalog, /SHIRT_CATALOG/);
  assert.ok(fs.existsSync(path.join(root, "components/ui/ProductDrawer.tsx")));
  assert.ok(fs.existsSync(path.join(root, "app/not-found.tsx")));
  assert.ok(fs.existsSync(path.join(root, "app/error.tsx")));
});

test("next.config.ts includes CSP, HSTS, and immutable static asset caching", () => {
  const cfg = fs.readFileSync(path.join(root, "next.config.ts"), "utf8");
  assert.match(cfg, /Content-Security-Policy/);
  assert.match(cfg, /Strict-Transport-Security/);
  assert.match(cfg, /immutable/);
});
