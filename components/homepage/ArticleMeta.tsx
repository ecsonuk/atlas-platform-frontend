interface Props {
  article: any;
}

export default function ArticleMeta({
  article,
}: Props) {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-5 text-sm text-slate-500">

      <span>👤 Atlas Editorial</span>

      <span>
        🗓{" "}
        {new Date(article.publishedAt).toLocaleDateString()}
      </span>

      <span>⏱ 6 min read</span>

    </div>
  );
}
