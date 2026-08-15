import Link from "next/link";
import ArticleMeta from "./ArticleMeta";
import { mediaUrl } from "@/lib/media";

interface Props {
  hero: any;
  side: any[];
}

export default function FeaturedHero({
  hero,
  side,
}: Props) {
  if (!hero) return null;

  return (


	<section className="max-w-[1500px] mx-auto px-6 py-8">
	  <div className="grid gap-5 lg:grid-cols-12">

        {/* LEFT FEATURE */}

	<Link
	  href={`/article/${hero.slug}`}
	  className="group relative overflow-hidden rounded-xl lg:col-span-8"
	>

<article className="relative h-[560px] overflow-hidden rounded-xl bg-slate-950">

  <img
    src={
      hero.featuredImage
	? mediaUrl(hero.featuredImage.filePath)
	: undefined
    }
    alt={hero.title}
    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
  />

  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />

  <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-10">

    <span className="inline-flex rounded bg-red-600 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-white">
      {hero.category?.name}
    </span>

    <h1 className="mt-4 max-w-4xl text-4xl font-black leading-tight tracking-tight text-white transition group-hover:text-blue-200 lg:text-5xl">
      {hero.title}
    </h1>

    <p className="mt-4 max-w-3xl text-base leading-7 text-slate-200 lg:text-lg">
      {hero.excerpt}
    </p>

    <div className="mt-5 text-sm text-slate-300">
      <ArticleMeta article={hero} />
    </div>

  </div>

</article>

        </Link>

        {/* RIGHT COLUMN */}

	<div className="space-y-4 lg:col-span-4">

          {side.slice(0, 4).map((article: any) => (

            <Link
              key={article.id}
              href={`/article/${article.slug}`}
		className="group flex gap-4 border-b border-slate-200 pb-4"
            >

<div className="relative h-28 w-40 shrink-0 overflow-hidden rounded-lg bg-slate-200">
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

		<h3 className="mt-2 text-xl font-extrabold leading-snug tracking-tight transition group-hover:text-blue-600">
                  {article.title}
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  {new Date(article.publishedAt).toLocaleDateString()}
                </p>

              </div>

            </Link>

          ))}

        </div>

      </div>

    </section>
  );
}
