export default function TermsPage() {
  return (
    <main className="bg-white">

      <section className="border-b border-slate-200">
        <div className="mx-auto max-w-[1100px] px-6 py-14">

          <p className="text-xs font-black uppercase tracking-[0.2em] text-red-600">
            Legal
          </p>

          <h1 className="mt-2 text-4xl font-black tracking-tight text-slate-950 md:text-5xl">
            Terms of Use
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
            These general terms describe the intended use of
            Atlas Magzine.
          </p>

        </div>
      </section>

      <section className="mx-auto max-w-[1100px] px-6 py-14">

        <div className="max-w-3xl space-y-10 text-[17px] leading-8 text-slate-700">

          <div>
            <h2 className="text-2xl font-black text-slate-950">
              Website content
            </h2>

            <p className="mt-3">
              Atlas Magzine publishes technology news, reviews,
              guides and related editorial content for informational
              purposes.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-black text-slate-950">
              External links
            </h2>

            <p className="mt-3">
              The website may contain links to third-party websites.
              Atlas Magzine does not control those websites or their
              content and policies.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-black text-slate-950">
              Accuracy
            </h2>

            <p className="mt-3">
              We aim to present useful and accurate information, but
              readers should independently verify information before
              making decisions based on published content.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-black text-slate-950">
              Contact
            </h2>

            <p className="mt-3">
              For questions regarding these terms, contact{" "}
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
