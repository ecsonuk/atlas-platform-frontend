import Link from "next/link";

interface Props {
  title: string;
  subtitle?: string;
  href?: string;
}

export default function SectionHeader({
  title,
  subtitle,
  href,
}: Props) {
  return (
    <div className="mb-8 flex items-end justify-between">
      <div>
        <h2 className="text-4xl font-extrabold tracking-tight text-slate-900">
          {title}
        </h2>

        {subtitle && (
          <p className="mt-2 text-lg text-slate-500">
            {subtitle}
          </p>
        )}
      </div>

      {href && (
        <Link
          href={href}
          className="font-semibold text-blue-600 transition hover:text-blue-800"
        >
          View All →
        </Link>
      )}
    </div>
  );
}
