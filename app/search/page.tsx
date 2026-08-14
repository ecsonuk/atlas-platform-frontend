import Link from "next/link";
import { api } from "@/lib/api";
import { mediaUrl } from "@/lib/media";

interface PageProps {
  searchParams: Promise<{
    q?: string;
  }>;
}

export default async function SearchPage({
  searchParams,
}: PageProps) {

  const params = await searchParams;

  const query =
    params.q?.trim() ?? "";

  let results: any = null;

  if (query) {
    results = await api(
      `/search?q=${encodeURIComponent(query)}`,
    );
  }

  const articles =
    results?.data?.articles ?? [];

  const offers =
    results?.data?.offers ?? [];

  return (
    <main className="min-h-screen bg-white">

      {/* SEARCH HEADER */}

      <section className="border-b border-slate-200">

        <div className="mx-auto max-w-[1450px] px-6 py-10">

          <p className="text-xs font-black uppercase tracking-[0.2em] text-red-600">
            Search
          </p>

          <h1 className="mt-2 text-4xl font-black tracking-tight text-slate-950 md:text-5xl">
            Search Atlas Magzine
          </h1>

          <form
            action="/search"
            className="mt-7 flex max-w-4xl gap-3"
          >

            <input
              type="text"
              name="q"
              defaultValue={query}
              placeholder="Search articles, deals and more..."
              className="flex-1 rounded-lg border border-slate-300 bg-slate-50 px-5 py-4 text-base outline-none transition focus:border-blue-600 focus:bg-white"
            />

            <button
              type="submit"
              className="rounded-lg bg-slate-950 px-7 py-4 text-sm font-bold text-white transition hover:bg-blue-600"
            >
              Search
            </button>

          </form>

        </div>

      </section>

      {/* NO QUERY */}

      {!query && (

        <section className="mx-auto max-w-[1450px] px-6 py-20">

          <div className="border-y border-slate-200 py-16 text-center">

            <p className="text-sm text-slate-500">
              Search Atlas Magzine for technology news,
              reviews, buying guides and deals.
            </p>

          </div>

        </section>

      )}

      {/* RESULTS */}

      {query && (

        <div className="mx-auto max-w-[1450px] px-6 py-10">

<div className="mb-10">

  <p className="text-xs font-black uppercase tracking-[0.2em] text-red-600">
    Search Results
  </p>

  <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">
    Results for “{query}”
  </h2>

  <p className="mt-2 text-sm text-slate-500">
    {articles.length + offers.length} results found across
    Atlas Magzine.
  </p>

</div>

          {/* ARTICLES */}

          <section className="mb-14">

            <div className="mb-5 flex items-end justify-between border-b border-slate-900 pb-3">

              <div>

                <p className="text-xs font-black uppercase tracking-[0.2em] text-red-600">
                  Articles
                </p>

                <h3 className="mt-1 text-2xl font-black text-slate-950">
                  {articles.length} Results
                </h3>

              </div>

            </div>

            {articles.length > 0 ? (

              <div className="divide-y divide-slate-200">

                {articles.map(
                  (article: any) => (

                    <Link
                      key={article.id}
                      href={`/article/${article.slug}`}
                      className="group grid gap-6 py-6 md:grid-cols-[220px_1fr]"
                    >

{article.featuredImage && (
  <div className="h-32 overflow-hidden rounded-xl bg-slate-100">

    <img
      src={mediaUrl(article.featuredImage.filePath)}
      alt={article.title}
      className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
    />

  </div>
)}

                      <div>

                        <p className="text-xs font-black uppercase tracking-[0.15em] text-blue-600">
                          {article.category?.name ?? "News"}
                        </p>

                        <h4 className="mt-2 text-2xl font-black leading-tight tracking-tight text-slate-950 transition group-hover:text-blue-600">
                          {article.title}
                        </h4>

                        <p className="mt-3 line-clamp-2 max-w-4xl text-sm leading-6 text-slate-600">
                          {article.excerpt}
                        </p>

                        <p className="mt-3 text-sm text-slate-500">
                          {article.publishedAt
                            ? new Date(
                                article.publishedAt,
                              ).toLocaleDateString()
                            : ""}
                          {" • "}
                          Atlas Editorial
                        </p>

                      </div>

                    </Link>

                  ),
                )}

              </div>

) : (

  <div className="rounded-2xl border border-slate-200 bg-slate-50 px-6 py-12 text-center">

    <p className="text-xs font-black uppercase tracking-[0.2em] text-red-600">
      No Articles Found
    </p>

    <h4 className="mt-2 text-xl font-black text-slate-950">
      We couldn't find anything for “{query}”
    </h4>

    <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-slate-500">
      Try a broader keyword such as technology, AI, mobile,
      gaming or reviews.
    </p>

    <Link
      href="/search"
      className="mt-5 inline-flex rounded-lg bg-slate-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-600"
    >
      New Search
    </Link>

  </div>

)}

          </section>

          {/* DEALS */}

          <section>

            <div className="mb-5 border-b border-slate-900 pb-3">

              <p className="text-xs font-black uppercase tracking-[0.2em] text-red-600">
                Deals
              </p>

              <h3 className="mt-1 text-2xl font-black text-slate-950">
                {offers.length} Results
              </h3>

            </div>

            {offers.length > 0 ? (

              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">

                {offers.map(
                  (offer: any) => (

                    <a
                      key={offer.id}
                      href={offer.affiliateUrl ?? "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group rounded-xl border border-slate-200 p-4 transition hover:-translate-y-1 hover:shadow-lg"
                    >

                      <img
                        src={
                          offer.image ?? undefined
                        }
                        alt={offer.title}
                        className="h-44 w-full rounded-lg object-cover"
                      />

                      <p className="mt-4 text-xs font-black uppercase tracking-wider text-blue-600">
                        {offer.merchant?.name ??
                          "Featured Store"}
                      </p>

                      <h4 className="mt-2 text-lg font-black leading-snug text-slate-950 transition group-hover:text-blue-600">
                        {offer.title}
                      </h4>

                      <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">
                        {offer.shortDescription}
                      </p>

                    </a>

                  ),
                )}

              </div>

) : (

  <div className="rounded-2xl border border-slate-200 bg-slate-50 px-6 py-10 text-center">

    <p className="text-xs font-black uppercase tracking-[0.2em] text-red-600">
      Deals
    </p>

    <h4 className="mt-2 text-xl font-black text-slate-950">
      No matching deals
    </h4>

    <p className="mt-2 text-sm text-slate-500">
      We couldn't find a deal matching “{query}”.
    </p>

  </div>

)}
          </section>

        </div>

      )}

    </main>
  );
}
