import Link from "next/link";
import SectionHeader from "./SectionHeader";
import { mediaUrl } from "@/lib/media";

interface Props {
  articles: any[];
}

export default function LatestNews({
  articles,
}: Props) {

  if (!articles?.length) return null;

  return (

    <section className="section-container">

      <SectionHeader
        title="Latest News"
        subtitle="Breaking news, reviews and buying guides"
        href="/news"
      />

      <div className="grid gap-10 lg:grid-cols-3">

        {/* LATEST STORIES */}

        <div className="lg:col-span-2 divide-y divide-slate-200">

          {articles.slice(0, 5).map((article) => (

            <Link
              key={article.id}
              href={`/article/${article.slug}`}
              className="group grid grid-cols-[180px_1fr] gap-6 py-6"
            >

              <div className="h-28 w-full overflow-hidden rounded-lg bg-slate-200">

                <img
                  src={
                    article.featuredImage
			? mediaUrl(article.featuredImage.filePath)
			: undefined
                  }
                  alt={article.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />

              </div>

              <div>

                <span className="atlas-category">
                  {article.category?.name}
                </span>

                <h3 className="mt-2 text-xl font-extrabold leading-tight tracking-tight transition group-hover:text-blue-600">
                  {article.title}
                </h3>

                <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">
                  {article.excerpt}
                </p>

                <div className="mt-3 flex items-center gap-3 text-xs text-slate-500">

                  <span>
                    {new Date(
                      article.publishedAt,
                    ).toLocaleDateString()}
                  </span>

                  <span>•</span>

                  <span>6 min read</span>

                  <span>•</span>

                  <span>Atlas Editorial</span>

                </div>

              </div>

            </Link>

          ))}

        </div>

        {/* TRENDING NOW */}

        <aside className="lg:border-l lg:pl-8">

          <div className="flex items-center justify-between border-b border-slate-900 pb-3">

            <h3 className="text-2xl font-black tracking-tight">
              Trending Now
            </h3>

          </div>

          <div>

            {articles.slice(0, 5).map((article, index) => (

              <Link
                key={`trending-${article.id}`}
                href={`/article/${article.slug}`}
                className="group flex gap-4 border-b border-slate-200 py-5"
              >

                <span className="text-3xl font-black leading-none text-red-600">
                  {index + 1}
                </span>

                <div>

                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-600">
                    {article.category?.name}
                  </span>

                  <h4 className="mt-1 text-base font-extrabold leading-snug transition group-hover:text-blue-600">
                    {article.title}
                  </h4>

                  <p className="mt-1 text-xs text-slate-500">
                    {new Date(
                      article.publishedAt,
                    ).toLocaleDateString()}
                  </p>

                </div>

              </Link>

            ))}

          </div>

        </aside>

      </div>

    </section>

  );

}
