/**
 * @file Root layout — wraps every page with the 3D canvas, header, and footer.
 *
 * The Three.js canvas is rendered at the layout level so it persists
 * across route transitions (no re-initialization when navigating
 * between the home page and shirt detail pages).
 */

import type { Metadata } from "next";
import { Mulish } from "next/font/google";
import "./globals.css";

import ViewCanvas from "@/components/canvas/ViewCanvas";
import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";

// Load Mulish font with Cyrillic subset for international support
const mulish = Mulish({
  subsets: ["cyrillic"],
});

/** Page metadata for SEO */
export const metadata: Metadata = {
  title: "The Three Stripes 3D Showcase",
  description:
    "An immersive 3D product showcase featuring scroll-driven animations, reflective environments, and interactive shirt models.",
};

/**
 * Root layout component.
 *
 * Rendering order matters here:
 * 1. ViewCanvas (fixed, behind everything) — the 3D layer
 * 2. Header (fixed, z-10) — logo + audio player
 * 3. {children} — page content (controls which 3D views are active)
 * 4. Footer (fixed, bottom) — legal links
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${mulish.className} antialiased`}>
        <ViewCanvas />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
