export default function SearchLoading() {
  return (
    <main className="min-h-screen bg-white">

      <section className="border-b border-slate-200">
        <div className="mx-auto max-w-[1450px] px-6 py-10">

          <div className="h-4 w-20 animate-pulse rounded bg-slate-200" />

          <div className="mt-3 h-10 w-80 max-w-full animate-pulse rounded bg-slate-200" />

          <div className="mt-7 flex max-w-4xl gap-3">
            <div className="h-14 flex-1 animate-pulse rounded-lg bg-slate-100" />
            <div className="h-14 w-28 animate-pulse rounded-lg bg-slate-200" />
          </div>

        </div>
      </section>

      <div className="mx-auto max-w-[1450px] px-6 py-10">

        <div className="space-y-6">

          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="grid gap-6 border-b border-slate-200 py-6 md:grid-cols-[220px_1fr]"
            >
              <div className="h-32 animate-pulse rounded-xl bg-slate-200" />

              <div className="space-y-4">
                <div className="h-4 w-24 animate-pulse rounded bg-slate-200" />
                <div className="h-7 w-full animate-pulse rounded bg-slate-200" />
                <div className="h-5 w-5/6 animate-pulse rounded bg-slate-100" />
              </div>
            </div>
          ))}

        </div>

      </div>

    </main>
  );
}
