"use client";

export default function ShareBar({
  title,
}: {
  title: string;
}) {

  const copyLink = async () => {

    await navigator.clipboard.writeText(
      window.location.href,
    );

    alert("Article link copied!");
  };

  return (
	<div className="flex flex-wrap items-center gap-1.5 sm:gap-2">

      <span className="mr-2 text-xs font-black uppercase tracking-wider text-slate-500">
        Share
      </span>

      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 transition hover:border-blue-600 hover:text-blue-600"
      >
        Facebook
      </a>

      <a
        href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(window.location.href)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 transition hover:border-slate-900 hover:text-slate-900"
      >
        X
      </a>

      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 transition hover:border-blue-700 hover:text-blue-700"
      >
        LinkedIn
      </a>

      <button
        type="button"
        onClick={copyLink}
        className="rounded-md border border-slate-200 bg-slate-950 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-blue-600"
      >
        Copy Link
      </button>

    </div>
  );
}
