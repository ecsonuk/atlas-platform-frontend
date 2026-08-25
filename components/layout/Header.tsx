"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

interface Category {
  id: string;
  name: string;
  slug: string;
}


const interests = [
  "Technology",
  "AI",
  "Mobile",
  "Gaming",
  "Reviews",
];

export default function Header() {
  const [menus, setMenus] = useState<Category[]>([]);

  useEffect(() => {
    async function loadCategories() {
      try {
        const response = await api<{
          data: Category[];
        }>("/categories");

        setMenus(response.data ?? []);
      } catch (error) {
        console.error("Failed to load categories:", error);
      }
    }

    loadCategories();
  }, []);
  const [showSubscribe, setShowSubscribe] =
    useState(false);

  const [email, setEmail] =
    useState("");

  const [selectedInterests, setSelectedInterests] =
    useState<string[]>([]);

  const [submitted, setSubmitted] =
    useState(false);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setShowSubscribe(false);
      }
    };

    if (showSubscribe) {
      document.addEventListener(
        "keydown",
        handleEscape,
      );
    }

    return () => {
      document.removeEventListener(
        "keydown",
        handleEscape,
      );
    };
  }, [showSubscribe]);

  function toggleInterest(
    interest: string,
  ) {
    setSelectedInterests((current) =>
      current.includes(interest)
        ? current.filter(
            (item) => item !== interest,
          )
        : [...current, interest],
    );
  }

  function handleSubscribe(
    event: React.FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    if (!email.trim()) {
      return;
    }

    setSubmitted(true);
  }

  function closeSubscribe() {
    setShowSubscribe(false);

    setTimeout(() => {
      setSubmitted(false);
      setEmail("");
      setSelectedInterests([]);
    }, 200);
  }

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">

        {/* TOP BRAND BAR */}

        <div className="border-b border-slate-200">

          <div className="mx-auto flex h-[76px] max-w-[1450px] items-center justify-between px-6">

            <Link
              href="/"
              className="flex items-center gap-3"
            >

              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-600 text-2xl font-black text-white shadow-md">
                A
              </div>

              <div className="leading-none">

                <div className="text-2xl font-black tracking-tight text-slate-950">
                  ATLAS
                </div>

                <div className="-mt-0.5 text-[10px] font-black uppercase tracking-[0.28em] text-red-600">
                  Magzine
                </div>

              </div>

            </Link>

            {/* SEARCH */}

            <form
              action="/search"
              className="hidden flex-1 justify-center px-12 lg:flex"
            >

              <input
                type="search"
                name="q"
                placeholder="Search articles..."
                className="w-full max-w-xl rounded-full border border-slate-300 bg-slate-50 px-5 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:bg-white"
              />

            </form>

            {/* MOBILE SEARCH */}

            <Link
              href="/search"
              aria-label="Search Atlas Magzine"
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition hover:border-blue-600 hover:text-blue-600 lg:hidden"
            >
              <span className="text-lg">
                ⌕
              </span>
            </Link>

            {/* SUBSCRIBE */}

            <button
              type="button"
              onClick={() =>
                setShowSubscribe(true)
              }
		className="rounded-lg bg-slate-950 px-3 py-2.5 text-sm font-bold text-white transition hover:bg-blue-600 sm:px-5 sm:py-3"
            >
              Subscribe
            </button>

          </div>

        </div>

        {/* NAVIGATION */}

        <div className="border-b border-slate-200 bg-white">

<nav className="mx-auto flex max-w-[1450px] flex-wrap items-center justify-center gap-x-7 gap-y-3 px-6 py-3">

{menus.map((menu) => (

  <Link
    key={menu.id}
    href={`/category/${menu.slug}`}
    className="whitespace-nowrap text-sm font-bold text-slate-700 transition hover:text-blue-600"
  >
    {menu.name}
  </Link>

))}

          </nav>

        </div>

      </header>

      {/* SUBSCRIBE MODAL */}

      {showSubscribe && (

        <div
	className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/70 px-4 py-6 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeSubscribe();
            }
          }}
        >

          <div
	className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_30px_80px_rgba(15,23,42,0.25)]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="subscribe-title"
          >

            {/* CLOSE */}

            <button
              type="button"
              onClick={closeSubscribe}
              aria-label="Close subscribe dialog"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-lg text-slate-600 transition hover:bg-slate-200 hover:text-slate-950"
            >
              ×
            </button>

            {!submitted ? (

		<div className="p-7 sm:p-9 md:p-10">

                <div className="pr-10">

                  <p className="text-xs font-black uppercase tracking-[0.2em] text-red-600">
                    Atlas Magzine
                  </p>

                  <h2
                    id="subscribe-title"
		className="mt-2 max-w-md text-3xl font-black leading-tight tracking-tight text-slate-950 md:text-4xl"
                  >
                    Stay connected with the stories that matter.
                  </h2>

                  <p className="mt-4 text-sm leading-6 text-slate-600 md:text-base">
                    Get the latest technology news, expert
                    reviews, buying guides and important
                    industry updates delivered directly to
                    your inbox.
                  </p>

                </div>

                <form
                  onSubmit={handleSubscribe}
                  className="mt-7"
                >

                  <label
                    htmlFor="subscribe-email"
                    className="mb-2 block text-sm font-bold text-slate-900"
                  >
                    Email address
                  </label>

                  <input
                    id="subscribe-email"
                    type="email"
                    required
                    value={email}
                    onChange={(event) =>
                      setEmail(event.target.value)
                    }
                    placeholder="you@example.com"
		className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3.5 text-sm text-slate-900 shadow-sm outline-none transition focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-100"
                  />

                  <div className="mt-6">

                    <p className="text-sm font-bold text-slate-900">
                      What interests you?
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Choose the topics you want to hear about.
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2">

                      {interests.map((interest) => {

                        const selected =
                          selectedInterests.includes(
                            interest,
                          );

                        return (
                          <button
                            key={interest}
                            type="button"
                            onClick={() =>
                              toggleInterest(
                                interest,
                              )
                            }
                            className={`rounded-full border px-4 py-2 text-xs font-bold transition ${
                              selected
                                ? "border-blue-600 bg-blue-600 text-white"
                                : "border-slate-300 bg-white text-slate-700 hover:border-blue-400 hover:text-blue-600"
                            }`}
                          >
                            {interest}
                          </button>
                        );
                      })}

                    </div>

                  </div>

                  <button
                    type="submit"
		className="mt-7 w-full rounded-lg bg-slate-950 px-5 py-3.5 text-sm font-black text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-blue-600 hover:shadow-md"
                  >
                    Subscribe to Atlas Magzine
                  </button>

                  <p className="mt-4 text-center text-xs leading-5 text-slate-500">
                    No spam. Unsubscribe anytime.
                  </p>

                </form>

              </div>

            ) : (

              <div className="p-10 text-center">

                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-2xl text-emerald-600">
                  ✓
                </div>

                <p className="mt-5 text-xs font-black uppercase tracking-[0.2em] text-red-600">
                  You're in
                </p>

                <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-950">
                  Thanks for subscribing.
                </h2>

                <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-slate-600">
                  We'll keep you updated with the latest
                  Atlas Magzine stories, reviews and insights.
                </p>

                {selectedInterests.length > 0 && (
                  <div className="mt-5 flex flex-wrap justify-center gap-2">

                    {selectedInterests.map(
                      (interest) => (
                        <span
                          key={interest}
                          className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700"
                        >
                          {interest}
                        </span>
                      ),
                    )}

                  </div>
                )}

                <button
                  type="button"
                  onClick={closeSubscribe}
                  className="mt-7 rounded-lg bg-slate-950 px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-600"
                >
                  Continue Reading
                </button>

              </div>

            )}

          </div>

        </div>

      )}

    </>
  );
}
