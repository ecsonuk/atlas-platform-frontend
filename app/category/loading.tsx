export default function CategoryLoading() {
  return (
    <main className="bg-white">

      <section className="border-b border-slate-200">
        <div className="mx-auto max-w-[1450px] px-6 py-10">

          <div className="h-4 w-24 animate-pulse rounded bg-slate-200" />

          <div className="mt-3 h-12 w-64 animate-pulse rounded bg-slate-200" />

          <div className="mt-3 h-5 w-full max-w-2xl animate-pulse rounded bg-slate-100" />

        </div>
      </section>

      <div className="mx-auto max-w-[1450px] px-6 py-10">

        <div className="grid overflow-hidden rounded-2xl lg:grid-cols-2">

          <div className="h-[340px] animate-pulse bg-slate-200" />

          <div className="space-y-5 bg-slate-900 p-8 lg:p-12">
            <div className="h-6 w-24 animate-pulse rounded bg-slate-700" />
            <div className="h-12 w-full animate-pulse rounded bg-slate-700" />
            <div className="h-12 w-5/6 animate-pulse rounded bg-slate-700" />
            <div className="h-6 w-2/3 animate-pulse rounded bg-slate-800" />
          </div>

        </div>

        <div className="mt-10 space-y-6">

          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="grid gap-6 border-b border-slate-200 py-6 md:grid-cols-[260px_1fr]"
            >
              <div className="h-40 animate-pulse rounded-xl bg-slate-200" />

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
