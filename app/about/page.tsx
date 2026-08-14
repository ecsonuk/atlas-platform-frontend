export default function AboutPage() {
  return (
    <main className="bg-white">

      <section className="border-b border-slate-200">
        <div className="mx-auto max-w-[1100px] px-6 py-14">

          <p className="text-xs font-black uppercase tracking-[0.2em] text-red-600">
            About
          </p>

          <h1 className="mt-2 text-4xl font-black tracking-tight text-slate-950 md:text-5xl">
            About Atlas Magzine
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
            Atlas Magzine brings together technology news,
            product reviews, AI developments, mobile
            innovations, gaming coverage and practical
            buying guidance for modern readers.
          </p>

        </div>
      </section>

      <section className="mx-auto max-w-[1100px] px-6 py-14">

        <div className="max-w-3xl space-y-8 text-[17px] leading-8 text-slate-700">

          <div>
            <h2 className="text-2xl font-black text-slate-950">
              What we cover
            </h2>

            <p className="mt-3">
              Our editorial coverage focuses on the technology
              and products shaping everyday life and the wider
              digital industry.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-black text-slate-950">
              Our approach
            </h2>

            <p className="mt-3">
              We aim to present technology information in a clear,
              practical and accessible way, helping readers
              understand what matters and why it matters.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-black text-slate-950">
              Atlas Editorial
            </h2>

            <p className="mt-3">
              Atlas Magzine is built around a simple idea:
              useful technology journalism should be easy to
              discover, easy to understand and worth returning to.
            </p>
          </div>

        </div>

      </section>

    </main>
  );
}
