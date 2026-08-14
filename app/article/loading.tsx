export default function ArticleLoading() {
  return (
    <main className="bg-white">
      <div className="mx-auto max-w-[1100px] px-6 py-10">

        <div className="h-4 w-32 animate-pulse rounded bg-slate-200" />

        <div className="mt-8 h-6 w-24 animate-pulse rounded bg-slate-200" />

        <div className="mt-5 h-16 w-full max-w-4xl animate-pulse rounded bg-slate-200" />

        <div className="mt-4 h-16 w-5/6 max-w-4xl animate-pulse rounded bg-slate-200" />

        <div className="mt-8 flex flex-wrap gap-3">
          <div className="h-12 w-40 animate-pulse rounded-full bg-slate-100" />
          <div className="h-12 w-40 animate-pulse rounded-full bg-slate-100" />
          <div className="h-12 w-40 animate-pulse rounded-full bg-blue-50" />
        </div>

      </div>

      <div className="mx-auto max-w-[1450px] px-6 py-8">
        <div className="h-[260px] w-full animate-pulse rounded-2xl bg-slate-200 sm:h-[360px] md:h-[560px]" />
      </div>

      <div className="mx-auto max-w-[1200px] px-6 pb-20">

        <div className="space-y-4">
          <div className="h-5 w-full animate-pulse rounded bg-slate-100" />
          <div className="h-5 w-11/12 animate-pulse rounded bg-slate-100" />
          <div className="h-5 w-10/12 animate-pulse rounded bg-slate-100" />
          <div className="h-8 w-2/3 animate-pulse rounded bg-slate-200" />
          <div className="h-5 w-full animate-pulse rounded bg-slate-100" />
          <div className="h-5 w-10/12 animate-pulse rounded bg-slate-100" />
        </div>

      </div>
    </main>
  );
}
