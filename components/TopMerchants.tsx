import Link from "next/link";

interface Props {
  merchants: any[];
}

export default function TopMerchants({ merchants }: Props) {
  if (!merchants?.length) return null;

return (
  <section className="section-container">

    <div className="mb-8 flex items-center justify-between">

      <h2 className="section-title">
        Top Brands
      </h2>

      <Link
        href="/merchants"
        className="text-sm font-semibold text-blue-600 hover:text-blue-800"
      >
        View All →
      </Link>

    </div>

    <div className="grid grid-cols-2 gap-8 border-y py-10 md:grid-cols-3 lg:grid-cols-6">

      {merchants.map((merchant) => (

        <Link
          key={merchant.id}
          href={`/merchant/${merchant.slug}`}
          className="group flex flex-col items-center"
        >

          <img
            src={
              merchant.logo ||
              "https://placehold.co/200x80?text=Logo"
            }
            alt={merchant.name}
            className="h-12 object-contain opacity-80 transition duration-300 group-hover:opacity-100"
          />

          <span className="mt-3 text-sm font-medium text-gray-600 group-hover:text-blue-600">
            {merchant.name}
          </span>

        </Link>

      ))}

    </div>

  </section>
);

}
