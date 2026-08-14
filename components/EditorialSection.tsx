import Link from "next/link";
import { mediaUrl } from "@/lib/media";

export default function EditorialSection({
  title,
  articles,
}: {
  title: string;
  articles: any[];
}) {
  if (!articles.length) return null;

  const hero = articles[0];
  const others = articles.slice(1, 5);

  return (
	<section className="section-container pt-8">
      <div className="mb-8 flex items-center justify-between">

	<h2 className="section-title">
          {title}
        </h2>

	<button className="rounded-full border border-blue-600 px-4 py-2 text-sm font-semibold text-blue-600 transition hover:bg-blue-600 hover:text-white">
          View All →
        </button>

      </div>

      <div className="grid gap-8 lg:grid-cols-3">

        {/* Left Hero */}

        <Link
          href={`/article/${hero.slug}`}
          className="lg:col-span-2"
        >

	<article className="atlas-card atlas-shadow group overflow-hidden hover:-translate-y-1 hover:shadow-2xl">
            <img
              src={
		hero.featuredImage
		  ? mediaUrl(hero.featuredImage.filePath)
                  : undefined
              }
		className="h-80 w-full object-cover transition duration-500 group-hover:scale-105"
              alt={hero.title}
            />

            <div className="p-6">

		<span className="atlas-category">
                {hero.category?.name}
              </span>

		<h3 className="mt-4 text-2xl font-extrabold leading-tight transition group-hover:text-blue-600">
                {hero.title}
              </h3>

		<p className="mt-3 text-base leading-7 text-slate-600">
                {hero.excerpt}
              </p>

            </div>

          </article>

        </Link>

        {/* Right List */}

        <div className="space-y-5">

          {others.map((article) => (

            <Link
              key={article.id}
              href={`/article/${article.slug}`}
            >

		<article className="atlas-card group flex gap-4 p-4 hover:border-blue-500">
                <img
                  src={
		     article.featuredImage
		      ? mediaUrl(article.featuredImage.filePath)
                      : undefined
                  }
		className="h-24 w-28 rounded object-cover transition duration-300 group-hover:scale-105"
                  alt={article.title}
                />

                <div>

                  <p className="text-xs uppercase text-blue-600">
                    {article.category?.name}
                  </p>

		<h4 className="mt-3 text-lg font-bold leading-snug transition group-hover:text-blue-600">
                    {article.title}
                  </h4>

                </div>

              </article>

            </Link>

          ))}

        </div>

      </div>

    </section>
  );
}
