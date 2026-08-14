import Link from "next/link";
import { mediaUrl } from "@/lib/media";

export default function FeaturedCard({
  article,
}: {
  article: any;
}) {
  return (
    <Link href={`/article/${article.slug}`}>
      <article className="rounded-xl bg-white shadow hover:shadow-lg transition overflow-hidden">

        <img
          src={
		article.featuredImage
		  ? mediaUrl(article.featuredImage.filePath)
                  : undefined
          }
          className="h-48 w-full object-cover"
        />

        <div className="p-5">

          <span className="text-xs uppercase text-blue-600 font-semibold">
            {article.category?.name}
          </span>

          <h3 className="mt-2 text-xl font-bold">
            {article.title}
          </h3>

          <p className="mt-3 text-gray-600 line-clamp-3">
            {article.excerpt}
          </p>

        </div>

      </article>
    </Link>
  );
}
