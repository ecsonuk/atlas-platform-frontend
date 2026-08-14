export default function CookiesPage() {
  return (
    <main className="bg-white">

      <section className="border-b border-slate-200">
        <div className="mx-auto max-w-[1100px] px-6 py-14">

          <p className="text-xs font-black uppercase tracking-[0.2em] text-red-600">
            Legal
          </p>

          <h1 className="mt-2 text-4xl font-black tracking-tight text-slate-950 md:text-5xl">
            Cookies
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
            Information about cookies and similar technologies
            used by Atlas Magzine.
          </p>

        </div>
      </section>

      <section className="mx-auto max-w-[1100px] px-6 py-14">

        <div className="max-w-3xl space-y-10 text-[17px] leading-8 text-slate-700">

          <div>
            <h2 className="text-2xl font-black text-slate-950">
              What cookies are
            </h2>

            <p className="mt-3">
              Cookies are small pieces of information stored by a
              website in a browser. They can help websites remember
              preferences and understand website usage.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-black text-slate-950">
              How they may be used
            </h2>

            <p className="mt-3">
              Atlas Magzine may use cookies or similar technologies
              for essential website functionality, analytics,
              preferences and relevant third-party services.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-black text-slate-950">
              Managing cookies
            </h2>

            <p className="mt-3">
              Most modern browsers allow you to view, delete or block
              cookies through their settings.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-black text-slate-950">
              Questions
            </h2>

            <p className="mt-3">
              For questions about cookies, contact{" "}
              <a
                href="mailto:hello@atlasmagzine.com"
                className="font-bold text-blue-600 hover:text-blue-800"
              >
                hello@atlasmagzine.com
              </a>.
            </p>
          </div>

        </div>

      </section>

    </main>
  );
}
