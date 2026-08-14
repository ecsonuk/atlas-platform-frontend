import Link from "next/link";
import { mediaUrl } from "@/lib/media";

interface Props {
  hero: any;
  side: any[];
}

export default function MagazineHero({
  hero,
  side,
}: Props) {
  return (

<section className="section-container">

<div className="mb-8">
  <span className="atlas-category">
    Featured Today
  </span>

  <h2 className="mt-4 text-4xl font-black">
    Top Stories
  </h2>

  <p className="mt-2 text-gray-500">
    Latest technology news, reviews and buying guides from Atlas Editorial.
  </p>
</div>

<div className="grid gap-8 lg:grid-cols-3">

    <section className="mx-auto mt-8 max-w-7xl px-6">

      <div className="grid gap-6 lg:grid-cols-3">

        {/* HERO */}

        <Link
          href={`/article/${hero.slug}`}
          className="group lg:col-span-2"
        >
          <div className="relative h-[480px] overflow-hidden rounded-3xl">

            <img
              src={
		hero.featuredImage
		  ? mediaUrl(hero.featuredImage.filePath)
                  : undefined
              }
              alt={hero.title}
		className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

            <div className="absolute bottom-0 left-0 p-10 text-white">

              <span className="rounded-full bg-blue-600 px-4 py-2 text-xs font-semibold uppercase tracking-wider">
                {hero.category?.name ?? "Technology"}
              </span>

              <h1 className="mt-5 text-5xl font-extrabold leading-tight">
                {hero.title}
              </h1>


		<div className="mt-6 flex flex-wrap items-center gap-6 text-sm text-white">
		<span>👤 Atlas Editorial</span>

		<span>
		🗓 {new Date(hero.publishedAt).toLocaleDateString()}
		</span>

		<span>⏱ 6 min read</span>

		<span>👁 12.8K Views</span>

		</div>

            </div>

          </div>
        </Link>

        {/* RIGHT COLUMN */}

        <div className="space-y-6">

          {side.slice(0, 4).map((article) => (

            <Link
              key={article.id}
              href={`/article/${article.slug}`}
className="atlas-card group block overflow-hidden"
            >

              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">

                <img
                  src={
			article.featuredImage
		    	? mediaUrl(article.featuredImage.filePath)
                        : undefined
                  }
                  alt={article.title}
                  className="h-48 w-full object-cover transition duration-500 group-hover:scale-105"
                />

                <div className="p-5">

                  <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                    {article.category?.name ?? "Technology"}
                  </span>

                  <h3 className="mt-2 line-clamp-2 text-xl font-bold text-slate-900">
                    {article.title}
                  </h3>

                  <p className="mt-3 line-clamp-2 text-sm text-slate-600">
                    {article.excerpt}
                  </p>

                </div>

              </div>

            </Link>

          ))}

        </div>

      </div>
      </section>

    </div>

  </section>

    );
}

