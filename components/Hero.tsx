import Link from "next/link";

interface HeroProps {
  article: {
    title: string;
    excerpt: string;
    slug: string;
    category?: {
      name: string;
    };
  };
}

export default function Hero({
  article,
}: HeroProps) {
  return (
    <section className="mb-12 rounded-2xl bg-slate-900 px-12 py-24 text-white">

      <p className="mb-3 uppercase tracking-widest text-blue-300">
        {article.category?.name}
      </p>

      <h1 className="mb-6 max-w-4xl text-6xl font-bold leading-tight">
        {article.title}
      </h1>

      <p className="mb-8 max-w-3xl text-xl text-slate-300">
        {article.excerpt}
      </p>

      <Link
        href={`/article/${article.slug}`}
        className="inline-block rounded-lg bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-700"
      >
        Read Article →
      </Link>

    </section>
  );
}
