import Link from "next/link";

export default function Breadcrumb({
  category,
  title,
}: {
  category: string;
  title: string;
}) {
  return (
    <nav className="mb-8 text-sm text-gray-500">

      <Link
        href="/"
        className="hover:text-blue-600"
      >
        Home
      </Link>

      <span className="mx-2">/</span>

      <Link
        href={`/category/${category.toLowerCase()}`}
        className="hover:text-blue-600"
      >
        {category}
      </Link>

      <span className="mx-2">/</span>

      <span className="font-medium text-gray-700">
        {title}
      </span>

    </nav>
  );
}
