import Link from "next/link";

interface Article {
  id: string;
  title: string;
  excerpt: string;
  slug: string;
  publishedAt: string;
  category?: {
    name: string;
  };
}

export default function ArticleCard({
  article,
}: {
  article: Article;
}) {
  return (
    <Link href={`/article/${article.slug}`}>
      <div className="rounded-xl border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

        <div className="mb-3 text-sm font-medium text-blue-600">
          {article.category?.name}
        </div>

        <h2 className="mb-3 text-2xl font-bold">
          {article.title}
        </h2>

        <p className="mb-5 text-gray-600">
          {article.excerpt}
        </p>

        <div className="text-sm text-gray-400">
          {new Date(
            article.publishedAt,
          ).toLocaleDateString()}
        </div>

      </div>
    </Link>
  );
}
