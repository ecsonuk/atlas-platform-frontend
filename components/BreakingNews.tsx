import Link from "next/link";

interface Props {
  articles: any[];
}

export default function BreakingNews({
  articles,
}: Props) {

  if (!articles?.length) {
    return null;
  }

  const ticker = [...articles, ...articles];

  return (

      <section className="border-y border-slate-800 bg-slate-950 text-white">

        <div className="section-container flex h-10 items-center">

          {/* TRENDING LABEL */}

          <div className="flex h-full shrink-0 items-center gap-2 bg-red-600 px-4">

            <span className="h-2 w-2 animate-pulse rounded-full bg-white" />

            <span className="text-[10px] font-black uppercase tracking-[0.18em]">
              Trending
            </span>

          </div>

          {/* TICKER */}

          <div className="min-w-0 flex-1 overflow-hidden">

            <div className="ticker-track hover:[animation-play-state:paused]">

              {ticker.map((article, index) => (

                <Link
                  key={`${article.id}-${index}`}
                  href={`/article/${article.slug}`}
                  className="ticker-item inline-flex items-center text-xs font-semibold text-slate-200 transition hover:text-white"
                >

                  {article.title}

                  <span className="mx-6 text-red-500">
                    •
                  </span>

                </Link>

              ))}

            </div>

          </div>

        </div>

      </section>

  );
}
