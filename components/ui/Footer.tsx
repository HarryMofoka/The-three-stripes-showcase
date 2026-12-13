/**
 * @file Fixed footer bar with copyright and interactive legal policy modal.
 *
 * Text color adapts to the current shirt variant for contrast.
 */

"use client";

import clsx from "clsx";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

type LegalTopic = "terms" | "privacy" | "cookies";

const LEGAL_COPY: Record<LegalTopic, { title: string; body: string }> = {
  terms: {
    title: "Terms & Conditions",
    body: "The Three Stripes Showcase is an educational 3D web showcase built with Next.js, React Three Fiber, and GSAP. All brand marks, product names, and visual references belong to their respective owners and are presented solely for interactive portfolio demonstration.",
  },
  privacy: {
    title: "Privacy Notice",
    body: "This interactive showcase does not collect personal profiles, sell user data, or track visitors across third-party sites. Optional bag selections and session animation flags are stored locally in your browser.",
  },
  cookies: {
    title: "Cookie Preferences",
    body: "Only essential browser storage (localStorage / sessionStorage) is used to preserve your shopping bag items and prevent repeating the intro camera animation within the same session.",
  },
};

const Footer = () => {
  const color = useParams()?.slug === "white" ? "text-black" : "text-white";
  const [activeTopic, setActiveTopic] = useState<LegalTopic | null>(null);

  useEffect(() => {
    if (!activeTopic) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveTopic(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeTopic]);

  return (
    <>
      <footer
        className={clsx(
          "fixed z-30 flex justify-start items-center md:gap-5 gap-2 bottom-2 md:px-20 px-5 md:text-xs text-[10px] md:tracking-widest text-nowrap",
          color,
        )}
      >
        <p className="opacity-80">© 2025 THREE STRIPES SHOWCASE</p>
        <button
          type="button"
          onClick={() => setActiveTopic("terms")}
          className="hover-animation bg-transparent border-none p-0 text-inherit cursor-pointer"
        >
          TERMS &amp; CONDITIONS
        </button>
        <button
          type="button"
          onClick={() => setActiveTopic("privacy")}
          className="hover-animation bg-transparent border-none p-0 text-inherit cursor-pointer"
        >
          PRIVACY
        </button>
        <button
          type="button"
          onClick={() => setActiveTopic("cookies")}
          className="hover-animation bg-transparent border-none p-0 text-inherit cursor-pointer"
        >
          COOKIES
        </button>
      </footer>

      {activeTopic && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={() => setActiveTopic(null)}
        >
          <div
            className="max-w-md w-full rounded-xl bg-zinc-950 text-white border border-white/15 p-6 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2
                id="legal-modal-title"
                className="text-sm font-semibold tracking-widest uppercase"
              >
                {LEGAL_COPY[activeTopic].title}
              </h2>
              <button
                type="button"
                aria-label="Close legal dialog"
                onClick={() => setActiveTopic(null)}
                className="px-2 py-1 text-xs rounded border border-white/20 hover:bg-white/10 cursor-pointer"
              >
                Close
              </button>
            </div>
            <p className="text-xs text-zinc-300 leading-relaxed">
              {LEGAL_COPY[activeTopic].body}
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default Footer;
