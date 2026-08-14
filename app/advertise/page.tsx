export default function AdvertisePage() {
  return (
    <main className="bg-white">

      <section className="border-b border-slate-200">
        <div className="mx-auto max-w-[1100px] px-6 py-14">

          <p className="text-xs font-black uppercase tracking-[0.2em] text-red-600">
            Advertising
          </p>

          <h1 className="mt-2 text-4xl font-black tracking-tight text-slate-950 md:text-5xl">
            Advertise with Atlas Magzine
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
            Connect your brand with readers interested in
            technology, AI, mobile, gaming, reviews and
            buying guidance.
          </p>

        </div>
      </section>

      <section className="mx-auto max-w-[1100px] px-6 py-14">

        <div className="grid gap-6 md:grid-cols-3">

          <div className="rounded-2xl border border-slate-200 p-6">
            <h2 className="text-xl font-black text-slate-950">
              Editorial Partnerships
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Explore opportunities for relevant editorial
              collaborations and technology-focused content.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 p-6">
            <h2 className="text-xl font-black text-slate-950">
              Brand Visibility
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Reach an audience interested in products,
              services and emerging technology.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 p-6">
            <h2 className="text-xl font-black text-slate-950">
              Contact
            </h2>
            <a
              href="mailto:hello@atlasmagzine.com"
              className="mt-3 inline-block text-sm font-bold text-blue-600"
            >
              hello@atlasmagzine.com
            </a>
          </div>

        </div>

      </section>

    </main>
  );
}
