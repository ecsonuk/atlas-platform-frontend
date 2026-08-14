import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-[70vh] bg-white">

      <section className="mx-auto flex max-w-[1100px] flex-col items-center px-6 py-24 text-center">

        <p className="text-xs font-black uppercase tracking-[0.25em] text-red-600">
          Atlas Magzine
        </p>

        <div className="mt-6 text-8xl font-black tracking-tight text-slate-950 md:text-9xl">
          404
        </div>

        <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">
          This story couldn't be found.
        </h1>

        <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-600">
          The page you're looking for may have moved, been removed,
          or the address may be incorrect.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">

          <Link
            href="/"
            className="rounded-lg bg-slate-950 px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-600"
          >
            Back to Home
          </Link>

          <Link
            href="/search"
            className="rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-700 transition hover:border-blue-600 hover:text-blue-600"
          >
            Search Atlas Magzine
          </Link>

        </div>

      </section>

    </main>
  );
}
