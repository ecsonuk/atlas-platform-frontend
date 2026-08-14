export default function PrivacyPage() {
  return (
    <main className="bg-white">

      <section className="border-b border-slate-200">
        <div className="mx-auto max-w-[1100px] px-6 py-14">

          <p className="text-xs font-black uppercase tracking-[0.2em] text-red-600">
            Legal
          </p>

          <h1 className="mt-2 text-4xl font-black tracking-tight text-slate-950 md:text-5xl">
            Privacy
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
            Atlas Magzine respects your privacy and aims to
            provide a transparent reading experience.
          </p>

        </div>
      </section>

      <section className="mx-auto max-w-[1100px] px-6 py-14">

        <div className="max-w-3xl space-y-10 text-[17px] leading-8 text-slate-700">

          <div>
            <h2 className="text-2xl font-black text-slate-950">
              Information you provide
            </h2>

            <p className="mt-3">
              Information you voluntarily provide to Atlas Magzine,
              such as an email address submitted through a newsletter
              form, may be used to provide the requested communication.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-black text-slate-950">
              Website usage
            </h2>

            <p className="mt-3">
              We may use technical information and analytics to
              understand how visitors use the website and to improve
              the experience.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-black text-slate-950">
              Third-party services
            </h2>

            <p className="mt-3">
              Some website features may rely on third-party services,
              including analytics, hosting, advertising or affiliate
              services. Those services may process information according
              to their own policies.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-black text-slate-950">
              Contact
            </h2>

            <p className="mt-3">
              Questions about privacy can be sent to{" "}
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
