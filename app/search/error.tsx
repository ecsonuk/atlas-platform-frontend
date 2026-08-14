"use client";

export default function SearchError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="min-h-[70vh] bg-white">
      <div className="mx-auto flex max-w-[900px] flex-col items-center px-6 py-24 text-center">

        <p className="text-xs font-black uppercase tracking-[0.2em] text-red-600">
          Atlas Magzine
        </p>

        <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">
          Search is temporarily unavailable.
        </h1>

        <p className="mt-4 max-w-xl text-sm leading-7 text-slate-500">
          We couldn't complete your search right now.
          Please try again in a moment.
        </p>

        <button
          type="button"
          onClick={() => reset()}
          className="mt-7 rounded-lg bg-slate-950 px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-600"
        >
          Try Again
        </button>

      </div>
    </main>
  );
}
