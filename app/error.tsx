"use client";

import Link from "next/link";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="relative z-20 flex min-h-dvh flex-col items-center justify-center bg-zinc-950/90 px-6 text-center text-white">
      <h1 className="text-2xl font-bold tracking-tight">
        Something went wrong
      </h1>
      <p className="mt-2 max-w-md text-sm text-zinc-300">
        The 3D showcase encountered an unexpected error. You can retry loading
        the scene or return to the studio home.
      </p>
      <div className="mt-6 flex gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="rounded-full bg-white px-5 py-2 text-xs font-semibold uppercase tracking-widest text-black hover:bg-zinc-200 cursor-pointer"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="rounded-full border border-white/25 px-5 py-2 text-xs font-semibold uppercase tracking-widest text-white hover:bg-white/10"
        >
          Home
        </Link>
      </div>
    </main>
  );
}
