import Link from "next/link";
import { api } from "@/lib/api";
import Breadcrumb from "@/components/Breadcrumb";
import ShareBar from "@/components/ShareBar";
import ReadingProgress from "@/components/ReadingProgress";
import { mediaUrl } from "@/lib/media";
import BackToTop from "@/components/BackToTop";

import type { Metadata } from "next";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata(
  { params }: PageProps,
): Promise<Metadata> {

  const { slug } = await params;

  try {

    const response: any = await api(
      `/articles/${slug}`,
    );

    const article = response.data;

    return {
      title: article.title,

      description:
        article.excerpt ??
        "Latest news and insights from Atlas Magzine.",

      alternates: {
        canonical: `/article/${slug}`,
      },

      openGraph: {
        title: article.title,

        description:
          article.excerpt ??
          "Latest news and insights from Atlas Magzine.",

        type: "article",

        url: `https://atlasmagzine.com/article/${slug}`,
      },

      twitter: {
        card: "summary_large_image",

        title: article.title,

        description:
          article.excerpt ??
          "Latest news and insights from Atlas Magzine.",
      },
    };

  } catch {

    return {
      title: "Article Not Found",
    };

  }
}

function calculateReadingTime(content: string) {

  const text = content.replace(
    /<[^>]*>/g,
    "",
  );

  const words =
    text.trim().split(/\s+/).length;

  return Math.max(
    1,
    Math.ceil(words / 200),
  );
}

export default async function ArticlePage({
  params,
}: PageProps) {

  const { slug } = await params;

  const response: any =
    await api(`/articles/${slug}`);

  const article =
    response.data;

  const readingTime =
    calculateReadingTime(
      article.content,
    );

const relatedResponse: any =
  article.category?.slug
    ? await api(
        `/articles/category/${article.category.slug}`,
      )
    : null;

const relatedArticles = Array.isArray(
  relatedResponse?.data,
)
  ? relatedResponse.data
      .filter(
        (item: any) =>
          item.id !== article.id,
      )
      .slice(0, 3)
  : [];

  const heroImage =
    article.featuredImage
	? mediaUrl(article.featuredImage.filePath)
        : null;

  const primaryAffiliateUrl =
    article.affiliateLinks?.[0]?.trackingUrl ?? null;

  return (
    <main className="bg-white">

    <ReadingProgress />
	<BackToTop />

      {/* ARTICLE HEADER */}

      <section className="border-b border-slate-200">

        <div className="mx-auto max-w-[1100px] px-6 py-10">

          <Breadcrumb
            category={
              article.category?.name ??
              "News"
            }
            title={article.title}
          />

          <div className="mt-8">

            <span className="inline-flex rounded bg-red-600 px-3 py-1 text-[10px] font-black uppercase tracking-[0.15em] text-white">
              {article.category?.name ?? "News"}
            </span>

            {primaryAffiliateUrl ? (
              <a
                href={primaryAffiliateUrl}
                className="group mt-5 block max-w-5xl cursor-pointer"
              >
                <h1 className="text-4xl font-black leading-tight tracking-tight text-slate-950 transition group-hover:text-blue-700 md:text-5xl lg:text-6xl">
                  {article.title}
                </h1>
              </a>
            ) : (
              <h1 className="mt-5 max-w-5xl text-4xl font-black leading-tight tracking-tight text-slate-950 md:text-5xl lg:text-6xl">
                {article.title}
              </h1>
            )}

            <p className="mt-6 max-w-4xl text-lg leading-8 text-slate-600 md:text-xl">
              {article.excerpt}
            </p>

<div className="mt-8 border-t border-slate-200 pt-6">

  <div className="flex flex-wrap items-center gap-3">

    {/* AUTHOR */}

    <div className="flex items-center gap-3 rounded-full bg-slate-50 px-4 py-2.5">

      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-950 text-[10px] font-black text-white">
        AE
      </div>

      <div className="leading-tight">

        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
          Written by
        </p>

        <p className="text-sm font-bold text-slate-900">
          Atlas Editorial Team
        </p>

      </div>

    </div>

    {/* DATE */}

    <div className="flex items-center gap-2 rounded-full bg-slate-50 px-4 py-3 text-sm">

      <span className="text-slate-400">
        ●
      </span>

      <div className="leading-tight">

        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
          Published
        </p>

        <p className="font-semibold text-slate-700">
          {article.publishedAt
            ? new Date(
                article.publishedAt,
              ).toLocaleDateString()
            : ""}
        </p>

      </div>

    </div>

    {/* READING TIME */}

    <div className="flex items-center gap-2 rounded-full bg-blue-50 px-4 py-3">

      <span className="text-blue-600">
        ⏱
      </span>

      <div className="leading-tight">

        <p className="text-[10px] font-bold uppercase tracking-wider text-blue-500">
          Reading time
        </p>

        <p className="font-bold text-blue-700">
          {readingTime} min read
        </p>

      </div>

    </div>

  </div>

  {/* SHARE */}

  <div className="mt-5 flex items-center border-t border-slate-100 pt-4">

    <ShareBar
      title={article.title}
    />

  </div>

</div>

          </div>

        </div>

      </section>

      {/* HERO IMAGE */}

      {heroImage && (

        <div className="mx-auto max-w-[1450px] px-6 py-8">

          <div className="overflow-hidden rounded-2xl bg-slate-100">

            {primaryAffiliateUrl ? (
              <a
                href={primaryAffiliateUrl}
                className="group block cursor-pointer"
              >
                <img
                  src={heroImage}
                  alt={article.title}
                  className="h-[260px] w-full object-cover transition duration-300 group-hover:scale-[1.01] sm:h-[360px] md:h-[560px]"
                />
              </a>
            ) : (
              <img
                src={heroImage}
                alt={article.title}
                className="h-[260px] w-full object-cover sm:h-[360px] md:h-[560px]"
              />
            )}

          </div>

        </div>

      )}

      {/* WHERE TO BUY */}

      {article.affiliateLinks?.length > 0 && (
        <section className="mx-auto max-w-[1200px] px-6 pb-4">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 md:p-8">
            <div className="mb-6">
              <h2 className="text-2xl font-black tracking-tight text-slate-950 md:text-3xl">
                Where to Buy
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Compare prices from our affiliate partners.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {article.affiliateLinks.map((link: any) => (
                <div
                  key={link.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div>
                    <p className="text-lg font-bold text-slate-950">
                      {link.brandName}
                    </p>

                    {link.network?.name && (
                      <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
                        {link.network.name}
                      </p>
                    )}
                  </div>

                  <a
                    href={link.trackingUrl}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                    className="mt-5 inline-flex w-full items-center justify-center rounded-lg bg-slate-950 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
                  >
                    Check Price
                    <span className="ml-2">→</span>
                  </a>
                </div>
              ))}
            </div>

            <p className="mt-6 text-xs leading-5 text-slate-500">
              Affiliate disclosure: We may earn a commission from qualifying
              purchases made through these links.
            </p>
          </div>
        </section>
      )}

      {/* ARTICLE CONTENT */}

      <div className="mx-auto grid max-w-[1200px] gap-12 px-6 pb-20 lg:grid-cols-[1fr_280px]">

<article
  className="
    prose
    prose-lg
    max-w-none

    text-slate-700

    prose-headings:font-black
    prose-headings:tracking-tight
    prose-headings:text-slate-950

    prose-h2:mb-5
    prose-h2:mt-12
    prose-h2:border-b
    prose-h2:border-slate-200
    prose-h2:pb-3
    prose-h2:text-2xl
    prose-h2:leading-tight

    prose-h3:mb-3
    prose-h3:mt-9
    prose-h3:text-xl
    prose-h3:leading-tight

    prose-p:my-5
    prose-p:leading-8
    prose-p:text-[17px]

    prose-strong:font-black
    prose-strong:text-slate-950

    prose-ul:my-6
    prose-ul:pl-6

    prose-ol:my-6
    prose-ol:pl-6

    prose-li:my-2
    prose-li:leading-7

    prose-a:font-semibold
    prose-a:text-blue-600
    prose-a:no-underline
    hover:prose-a:underline

    prose-img:rounded-xl
  "
  dangerouslySetInnerHTML={{
    __html: article.content,
  }}
/>

        {/* ARTICLE SIDEBAR */}

        <aside className="hidden lg:block">

<div className="sticky top-28 border-t-2 border-slate-950 pt-5">

  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-red-600">
    Article Info
  </p>

  <h3 className="mt-3 text-xl font-black text-slate-950">
    {article.category?.name ?? "News"}
  </h3>

  <div className="mt-6 space-y-4">

    <div>
      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
        Author
      </p>

      <p className="mt-1 text-sm font-bold text-slate-800">
        Atlas Editorial Team
      </p>
    </div>

    <div>
      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
        Published
      </p>

      <p className="mt-1 text-sm font-semibold text-slate-700">
        {article.publishedAt
          ? new Date(
              article.publishedAt,
            ).toLocaleDateString()
          : ""}
      </p>
    </div>

    <div className="rounded-xl bg-blue-50 p-4">

      <p className="text-[10px] font-bold uppercase tracking-wider text-blue-500">
        Reading time
      </p>

      <p className="mt-1 text-lg font-black text-blue-700">
        {readingTime} min
      </p>

      <p className="mt-1 text-xs text-blue-600">
        A quick read
      </p>

    </div>

  </div>

</div>

        </aside>

      </div>

        {/* RELATED STORIES */}

        {relatedArticles.length > 0 && (
          <section className="border-t border-slate-200 py-16">

            <div className="mx-auto max-w-[1200px] px-6">

              <div className="mb-8 flex items-end justify-between gap-6">

                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-red-600">
                    Keep Reading
                  </p>

                  <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-950">
                    Related Stories
                  </h2>

                  <p className="mt-2 text-sm text-slate-500">
                    More stories from{" "}
                    {article.category?.name ?? "this topic"}.
                  </p>
                </div>

                <Link
                  href={`/category/${article.category?.slug ?? ""}`}
                  className="hidden text-sm font-bold text-blue-600 transition hover:text-blue-800 sm:block"
                >
                  View all →
                </Link>

              </div>

              <div className="grid gap-6 md:grid-cols-3">

                {relatedArticles.map(
                  (related: any) => (

                    <Link
                      key={related.id}
                      href={`/article/${related.slug}`}
                      className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-xl"
                    >

                      {related.featuredImage && (
                        <div className="overflow-hidden">

                          <img
                            src={mediaUrl(
                              related.featuredImage.filePath,
                            )}
                            alt={related.title}
                            className="h-48 w-full object-cover transition duration-500 group-hover:scale-105"
                          />

                        </div>
                      )}

                      <div className="p-5">

                        <p className="text-[10px] font-black uppercase tracking-[0.16em] text-blue-600">
                          {related.category?.name ??
                            article.category?.name ??
                            "News"}
                        </p>

                        <h3 className="mt-2 line-clamp-3 text-lg font-black leading-tight text-slate-950 transition group-hover:text-blue-600">
                          {related.title}
                        </h3>

                        {related.excerpt && (
                          <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600">
                            {related.excerpt}
                          </p>
                        )}

                        <div className="mt-4 text-xs font-semibold text-slate-400">
                          {related.publishedAt
                            ? new Date(
                                related.publishedAt,
                              ).toLocaleDateString()
                            : ""}
                        </div>

                      </div>

                    </Link>

                  ),
                )}

              </div>

            </div>

          </section>
        )}

    </main>
  );
}
