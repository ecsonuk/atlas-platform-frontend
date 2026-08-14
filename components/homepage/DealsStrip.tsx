import Link from "next/link";

interface Props {
  offers: any[];
}

export default function DealsStrip({
  offers,
}: Props) {
  if (!offers?.length) return null;

  return (
    <section className="bg-white py-8">

      <div className="mx-auto max-w-[1450px] px-6">

        <div className="mb-6 flex items-end justify-between border-b border-slate-900 pb-4">

          <div>

            <p className="text-xs font-black uppercase tracking-[0.2em] text-red-600">
              Deals
            </p>

            <h2 className="mt-1 text-3xl font-black tracking-tight text-slate-900">
              Today's Best Deals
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

        <div
          className={
            offers.length === 1
              ? "w-full"
              : "grid gap-5 md:grid-cols-2 xl:grid-cols-4"
          }
        >

          {offers.slice(0, 4).map((offer) => (

            <Link
              key={offer.id}
              href={offer.affiliateUrl ?? "#"}
              target="_blank"
              rel="noopener noreferrer"
              className={`group block overflow-hidden rounded-xl border border-slate-200 bg-white p-4 transition duration-300 hover:-translate-y-1 hover:shadow-xl ${
                offers.length === 1
                  ? "w-full"
                  : ""
              }`}
            >

              {offers.length === 1 ? (

                <div className="grid gap-5 md:grid-cols-[220px_1fr_auto] md:items-center">

		{offer.image && (
		  <img
		    src={offer.image}
		    className="h-36 w-full rounded-lg object-cover"
		    alt={offer.title}
		  />
		)}

                  <div>

                    <p className="text-sm leading-6 text-slate-600">
                      {offer.description}
                    </p>

                    <div className="mt-2 text-xs font-black uppercase tracking-widest text-blue-600">
                      {offer.merchant?.name ?? "Featured Store"}
                    </div>

                    <h3 className="mt-1 text-xl font-extrabold text-slate-900 transition group-hover:text-blue-600">
                      {offer.title}
                    </h3>

                  </div>

                  <div className="flex items-center justify-between gap-4 md:flex-col md:items-end">

                    <span className="text-2xl font-black text-slate-900">
                      {offer.price}
                    </span>

                    <span className="rounded bg-red-600 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-white">
                      DEAL
                    </span>

                  </div>

                </div>

              ) : (

                <>

		{offer.image && (
		  <img
		    src={offer.image}
		    className="h-44 w-full rounded-lg object-cover transition duration-500 group-hover:scale-[1.03]"
		    alt={offer.title}
		  />
		)}
                  <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600">
                    {offer.description}
                  </p>

                  <div className="mt-3 text-xs font-black uppercase tracking-widest text-blue-600">
                    {offer.merchant?.name ?? "Featured Store"}
                  </div>

                  <h3 className="mt-2 text-lg font-extrabold leading-snug text-slate-900 transition group-hover:text-blue-600">
                    {offer.title}
                  </h3>

                  <div className="mt-4 flex items-center justify-between">

                    <span className="text-2xl font-black text-slate-900">
                      {offer.price}
                    </span>

                    <span className="rounded bg-red-600 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-white">
                      DEAL
                    </span>

                  </div>

                </>

              )}

            </Link>

          ))}

        </div>

      </div>

    </section>
  );
}
