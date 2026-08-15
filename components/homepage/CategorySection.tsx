import Link from "next/link";
import { mediaUrl } from "@/lib/media";

interface Props {
  title: string;
  subtitle: string;
  href: string;
  articles: any[];
}

export default function CategorySection({
  title,
  subtitle,
  href,
  articles,
}: Props) {
  if (!articles?.length) return null;

  const hero = articles[0];
  const side = articles.slice(1, 5);

  return (
    <section className="section-container py-10">

      {/* SECTION HEADER */}

      <div className="mb-6 flex items-end justify-between border-b border-slate-900 pb-3">

        <div>

          <p className="text-xs font-black uppercase tracking-[0.2em] text-red-600">
            {title}
          </p>

          <h2 className="mt-1 text-3xl font-black tracking-tight text-slate-950">
            {title}
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            {subtitle}
          </p>

        </div>

        <Link
          href={href}
          className="text-sm font-bold text-blue-600 transition hover:text-blue-800"
        >
          View All →
        </Link>

      </div>

      {/* MAGAZINE GRID */}

      <div className="grid gap-6 lg:grid-cols-3">

        {/* HERO STORY */}

        <Link
          href={`/article/${hero.slug}`}
          className="group lg:col-span-2"
        >

          <article className="relative h-[420px] overflow-hidden rounded-xl bg-slate-950">

            <img
              src={
                hero.featuredImage
		? mediaUrl(hero.featuredImage.filePath)
		: undefined
              }
              alt={hero.title}
              className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

            <div className="absolute bottom-0 left-0 right-0 p-7">

              <span className="inline-flex rounded bg-red-600 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-white">
                {hero.category?.name}
              </span>

              <h3 className="mt-3 max-w-3xl text-3xl font-black leading-tight tracking-tight text-white transition group-hover:text-blue-200 lg:text-4xl">
                {hero.title}
              </h3>

              <p className="mt-3 line-clamp-2 max-w-3xl text-sm leading-6 text-slate-200">
                {hero.excerpt}
              </p>

              <p className="mt-3 text-xs font-medium text-slate-300">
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

        {/* SIDE STORIES */}

        <div className="space-y-0">

          {side.map((article) => (

            <Link
              key={article.id}
              href={`/article/${article.slug}`}
              className="group flex gap-4 border-b border-slate-200 py-4 first:pt-0 last:border-b-0"
            >

              <div className="h-24 w-32 shrink-0 overflow-hidden rounded-lg bg-slate-200">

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

              <div className="min-w-0">

                <p className="text-[10px] font-black uppercase tracking-wider text-blue-600">
                  {article.category?.name}
                </p>

                <h4 className="mt-1 text-lg font-extrabold leading-snug tracking-tight text-slate-900 transition group-hover:text-blue-600">
                  {article.title}
                </h4>

                <p className="mt-2 text-xs text-slate-500">
                  {article.publishedAt
                    ? new Date(
                        article.publishedAt,
                      ).toLocaleDateString()
                    : ""}
                </p>

              </div>

            </Link>

          ))}

        </div>

      </div>

    </section>
  );
}
