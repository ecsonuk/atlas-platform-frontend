export default function ContactPage() {
  return (
    <main className="bg-white">

      <section className="border-b border-slate-200">
        <div className="mx-auto max-w-[1100px] px-6 py-14">

          <p className="text-xs font-black uppercase tracking-[0.2em] text-red-600">
            Contact
          </p>

          <h1 className="mt-2 text-4xl font-black tracking-tight text-slate-950 md:text-5xl">
            Contact Atlas Magzine
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            Have a question, story suggestion or business enquiry?
            We'd like to hear from you.
          </p>

        </div>
      </section>

      <section className="mx-auto max-w-[1100px] px-6 py-14">

        <div className="max-w-xl rounded-2xl border border-slate-200 bg-slate-50 p-8">

          <p className="text-sm font-bold text-slate-900">
            Email
          </p>

          <a
            href="mailto:hello@atlasmagzine.com"
            className="mt-2 inline-block text-lg font-bold text-blue-600 hover:text-blue-800"
          >
            hello@atlasmagzine.com
          </a>

          <p className="mt-6 text-sm leading-6 text-slate-600">
            For editorial feedback, partnership enquiries,
            advertising and general questions, please contact
            our team by email.
          </p>

        </div>

      </section>

    </main>
  );
}
