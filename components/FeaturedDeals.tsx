import Link from "next/link";
import { mediaUrl } from "@/lib/media";

export default function FeaturedDeals({
  offers,
}: {
  offers: any[];
}) {
  if (!offers.length) return null;

  return (
    <section className="section-container pt-12 pb-4">

      <div className="mb-6 flex items-end justify-between border-b border-slate-900 pb-4">

        <div>
          <p className="text-xs font-black uppercase tracking-[0.2em] text-red-600">
            Deals
          </p>

          <h2 className="mt-1 text-3xl font-black tracking-tight text-slate-900">
            Featured Deals
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Editor's selected offers and discounts
          </p>
        </div>

        <Link
          href="/deals"
          className="text-sm font-bold text-blue-600 transition hover:text-blue-800"
        >
          View All →
        </Link>

      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

        {offers.slice(0, 3).map((offer) => (

          <article
            key={offer.id}
            className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          >

            <div className="relative overflow-hidden">

              <img
                src={
                  offer.featuredImage
                    ? mediaUrl(offer.featuredImage.filePath)
                    : undefined
                }
                className="h-48 w-full object-cover transition duration-500 group-hover:scale-105"
                alt={offer.title}
              />

              {offer.isExclusive && (
                <span className="absolute left-4 top-4 rounded bg-red-600 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-white">
                  Exclusive
                </span>
              )}

            </div>

            <div className="p-5">

              <span className="text-xs font-black uppercase tracking-wider text-blue-600">
                {offer.category?.name}
              </span>

              <h3 className="mt-2 text-xl font-extrabold leading-tight tracking-tight text-slate-900 transition group-hover:text-blue-600">
                {offer.title}
              </h3>

              <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">
                {offer.shortDescription}
              </p>

              <div className="mt-4 flex items-end gap-3">

                <span className="text-2xl font-black text-slate-900">
                  ${offer.salePrice}
                </span>

                <span className="pb-0.5 text-sm text-slate-400 line-through">
                  ${offer.originalPrice}
                </span>

              </div>

              {offer.couponCode && (
                <div className="mt-4 flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2">

                  <span className="text-xs font-semibold text-slate-500">
                    Coupon
                  </span>

                  <span className="text-xs font-black tracking-widest text-slate-900">
                    {offer.couponCode}
                  </span>

                </div>
              )}

              <a
                href={offer.affiliateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 block rounded-lg bg-slate-950 py-3 text-center text-sm font-bold text-white transition hover:bg-blue-600"
              >
                Shop Now →
              </a>

            </div>

          </article>

        ))}

      </div>

    </section>

  );
}
