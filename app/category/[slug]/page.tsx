import { api } from "@/lib/api";
import Link from "next/link";
import { mediaUrl } from "@/lib/media";
import BackToTop from "@/components/BackToTop";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function CategoryPage({
  params,
}: PageProps) {

  const { slug } = await params;
  const response: any = await api(
    `/categories/${slug}`,
  );

  const category = response.data;
  const articles = category.articles ?? [];
  const hero = articles[0];
  const rest = articles.slice(1);
  return (
    <main className="bg-white">

<BackToTop />

      {/* CATEGORY HEADER */}
      <section className="border-b border-slate-200">
        <div className="mx-auto max-w-[1450px] px-6 py-10">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-red-600">
                Category
              </p>
              <h1 className="mt-2 text-4xl font-black tracking-tight text-slate-950 md:text-5xl">
                {category.name}
              </h1>
              <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
                Latest {category.name} news, reviews,
                insights and updates from Atlas Magzine.
              </p>
              <p className="mt-3 text-sm font-semibold text-slate-500">
                {articles.length} articles
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ARTICLES */}
      <div className="mx-auto max-w-[1450px] px-6 py-10">
        {articles.length > 0 ? (
          <>
            {/* FEATURED STORY */}
            {hero && (
              <Link
                href={`/article/${hero.slug}`}
                className="group mb-10 block"
              >
                <article className="grid overflow-hidden rounded-2xl bg-slate-950 lg:grid-cols-2">
                  <div className="relative min-h-[340px] overflow-hidden bg-slate-900">
                    <img
                      src={
                        hero.featuredImage
                          ? mediaUrl(hero.featuredImage.filePath)
                          : undefined
                      }
                      alt={hero.title}
                      className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  </div>
                  <div className="flex flex-col justify-center p-8 md:p-10 lg:p-12">
                    <span className="w-fit rounded bg-red-600 px-3 py-1 text-[10px] font-black uppercase tracking-[0.15em] text-white">
                      Featured
                    </span>
                    <p className="mt-5 text-xs font-black uppercase tracking-[0.18em] text-blue-300">
                      {hero.category?.name ?? category.name}
                    </p>
                    <h2 className="mt-3 text-3xl font-black leading-tight tracking-tight text-white md:text-4xl">
                      {hero.title}
                    </h2>
                    <p className="mt-4 line-clamp-3 text-base leading-7 text-slate-300">
                      {hero.excerpt}
                    </p>
                    <p className="mt-6 text-sm text-slate-400">
                      {hero.publishedAt
                        ? new Date(
                            hero.publishedAt,
                          ).toLocaleDateString()
                        : ""}
                      {" • "}
                      6 min read
                    </p>
                  </div>
                </article>
              </Link>
            )}

            {/* LATEST STORIES */}
            <div className="flex items-end justify-between border-b border-slate-900 pb-3">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.2em] text-red-600">
                  Latest
                </p>
                <h2 className="mt-1 text-3xl font-black tracking-tight text-slate-950">
                  Latest {category.name}
                </h2>
              </div>
            </div>
            <div className="divide-y divide-slate-200">
              {rest.map((article: any) => (

                <Link
                  key={article.id}
                  href={`/article/${article.slug}`}
                  className="group grid gap-6 py-6 md:grid-cols-[260px_1fr] md:items-center"
                >

                  <div className="h-40 overflow-hidden rounded-xl bg-slate-100">

                    <img
                      src={
                        article.featuredImage
                          ? mediaUrl(article.featuredImage.filePath)
                          : undefined
                      }
                      alt={article.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    />

                  </div>

                  <div>

                    <p className="text-xs font-black uppercase tracking-[0.15em] text-blue-600">
                      {article.category?.name ?? category.name}
                    </p>

                    <h3 className="mt-2 text-2xl font-black leading-tight tracking-tight text-slate-950 transition group-hover:text-blue-600">
                      {article.title}
                    </h3>

                    <p className="mt-3 line-clamp-2 max-w-4xl text-base leading-7 text-slate-600">
                      {article.excerpt}
                    </p>

                    <div className="mt-4 text-sm text-slate-500">

                      <span>
                        {article.publishedAt
                          ? new Date(
                              article.publishedAt,
                            ).toLocaleDateString()
                          : ""}
                      </span>

                      <span className="mx-2">
                        •
                      </span>

                      <span>
                        6 min read
                      </span>

                      <span className="mx-2">
                        •
                      </span>

                      <span>
                        Atlas Editorial
                      </span>

                    </div>

                  </div>

                </Link>

              ))}

            </div>

          </>

        ) : (

          <section className="border-y border-slate-200 py-20 text-center">

            <p className="text-xs font-black uppercase tracking-[0.2em] text-red-600">
              {category.name}
            </p>

            <h2 className="mt-3 text-3xl font-black text-slate-950">
              No articles available
            </h2>

            <p className="mx-auto mt-3 max-w-lg text-slate-500">
              Articles for this category will appear here
              once they are published.
            </p>

          </section>

        )}

      </div>

    </main>
  );
}
