import ArticleCard from "./ArticleCard";

interface Props {
  title: string;
  articles: any[];
}

export default function CategorySection({
  title,
  articles,
}: Props) {
  if (!articles.length) {
    return null;
  }

  return (
    <section className="mt-16">

      <div className="mb-8 flex items-center justify-between">

        <h2 className="text-3xl font-bold">
          {title}
        </h2>

        <button className="text-blue-600 hover:underline">
          View All →
        </button>

      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {articles.map((article) => (
          <ArticleCard
            key={article.id}
            article={article}
          />
        ))}
      </div>

    </section>
  );
}
