import Link from "next/link";
import { mediaUrl } from "@/lib/media";

export default function NewsGrid({
  articles,
}: {
  articles: any[];
}) {
  if (!articles.length) return null;

  const main = articles[0];
  const side = articles.slice(1, 5);

  return (
	<section className="section-container">

	<div className="grid gap-8 lg:grid-cols-3 items-start">

        {/* Large Story */}

        <Link
          href={`/article/${main.slug}`}
          className="group lg:col-span-2"
        >

	<div className="atlas-card atlas-shadow group-hover:shadow-2xl transition-all duration-300">

	<img
	  src={
	    main.featuredImage
	      ? mediaUrl(main.featuredImage.filePath)
	      : undefined
	  }
	  alt={main.title}
		className="h-[420px] w-full object-cover transition duration-700 group-hover:scale-105"
	/>

	<div className="space-y-3 p-6">

		<span className="atlas-category">
                {main.category?.name}
              </span>

		<h2>className="atlas-heading text-4xl leading-tight transition group-hover:text-blue-600"
                {main.title}
              </h2>

		<p className="atlas-text text-lg">
                {main.excerpt}
              </p>

		<div className="mt-6 flex items-center gap-6 text-sm text-gray-500">
	
		  <span>Atlas Editorial</span>

		  <span>
		    {new Date(
		      main.publishedAt,
		    ).toLocaleDateString()}
		  </span>

		  <span>6 min read</span>

		</div>

            </div>

          </div>

        </Link>

        {/* Right Column */}

        <div className="space-y-6">

          {side.map((article) => (

            <Link
              key={article.id}
              href={`/article/${article.slug}`}
		className="atlas-card group flex gap-4 p-4 hover:border-blue-500"
            >

              <img
		src={
		  article.featuredImage
		    ? mediaUrl(article.featuredImage.filePath)
		    : undefined
		}

                alt={article.title}
		className="h-28 w-40 rounded-xl object-cover transition duration-500 group-hover:scale-105"
              />

		<div className="flex flex-1 flex-col justify-between">

		<span className="atlas-category">
                  {article.category?.name}
                </span>

		<h3 className="text-lg font-bold leading-snug transition group-hover:text-blue-600">
                  {article.title}
                </h3>

		<div className="mt-3 flex items-center gap-3 text-xs text-slate-500">
		  <span>Atlas Editorial</span>
		  <span>
		    {new Date(article.publishedAt).toLocaleDateString()}
		  </span>
		</div>

              </div>

            </Link>

          ))}

        </div>

      </div>

    </section>
  );
}
