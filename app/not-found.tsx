import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative z-20 flex min-h-dvh flex-col items-center justify-center bg-zinc-950/90 px-6 text-center text-white">
      <p className="text-xs uppercase tracking-[0.3em] text-zinc-400">404</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight">
        Edition Not Found
      </h1>
      <p className="mt-2 max-w-md text-sm text-zinc-300">
        The requested Three Stripes showcase item does not exist. Return to the
        studio to explore the White, Sport, and Gray editions.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-full bg-white px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-black hover:bg-zinc-200 transition"
      >
        Back to Studio
      </Link>
    </main>
  );
}
