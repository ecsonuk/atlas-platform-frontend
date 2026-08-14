export default function SectionHeader({
  title,
}: {
  title: string;
}) {
  return (
    <div className="mb-6 flex items-center justify-between">

      <h2 className="text-3xl font-bold">
        {title}
      </h2>

      <button className="text-blue-600 hover:underline">
        View All →
      </button>

    </div>
  );
}
