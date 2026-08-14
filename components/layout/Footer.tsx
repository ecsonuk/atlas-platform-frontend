export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">

      {/* MAIN FOOTER */}

	<div className="mx-auto grid max-w-[1450px] gap-10 px-6 py-14 md:grid-cols-2 lg:grid-cols-4">

        {/* BRAND */}

        <div className="lg:col-span-2">

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-600 text-xl font-black text-white">
              A
            </div>

            <div className="leading-none">

              <div className="text-2xl font-black tracking-tight text-slate-950">
                ATLAS
              </div>

              <div className="mt-1 text-[9px] font-black uppercase tracking-[0.25em] text-red-600">
                Magzine
              </div>

            </div>

          </div>

          <p className="mt-5 max-w-md text-sm leading-7 text-slate-600">
            Atlas Magzine delivers trusted technology news, product
            reviews, AI updates, mobile innovations, gaming coverage
            and industry insights for modern readers.
          </p>

        </div>

        {/* QUICK LINKS */}

        <div>

          <h3 className="mb-5 text-xs font-black uppercase tracking-[0.18em] text-slate-900">
            Quick Links
          </h3>

          <ul className="space-y-3 text-sm text-slate-600">

            <li>
              <a
                href="/"
                className="transition hover:text-blue-600"
              >
                Home
              </a>
            </li>

            <li>
              <a
                href="/about"
                className="transition hover:text-blue-600"
              >
                About
              </a>
            </li>

            <li>
              <a
                href="/contact"
                className="transition hover:text-blue-600"
              >
                Contact
              </a>
            </li>

            <li>
              <a
                href="/advertise"
                className="transition hover:text-blue-600"
              >
                Advertise
              </a>
            </li>

            <li>
              <a
                href="/privacy"
                className="transition hover:text-blue-600"
              >
                Privacy
              </a>
            </li>

          </ul>

        </div>

        {/* CATEGORIES */}

        <div>

          <h3 className="mb-5 text-xs font-black uppercase tracking-[0.18em] text-slate-900">
            Categories
          </h3>

          <ul className="space-y-3 text-sm text-slate-600">

            <li>
              <a
                href="/category/technology"
                className="transition hover:text-blue-600"
              >
                Technology
              </a>
            </li>

            <li>
              <a
                href="/category/ai"
                className="transition hover:text-blue-600"
              >
                AI
              </a>
            </li>

            <li>
              <a
                href="/category/mobile"
                className="transition hover:text-blue-600"
              >
                Mobile
              </a>
            </li>

            <li>
              <a
                href="/category/gaming"
                className="transition hover:text-blue-600"
              >
                Gaming
              </a>
            </li>

            <li>
              <a
                href="/category/reviews"
                className="transition hover:text-blue-600"
              >
                Reviews
              </a>
            </li>

            <li>
              <a
                href="/category/business"
                className="transition hover:text-blue-600"
              >
                Business
              </a>
            </li>

          </ul>

        </div>

      </div>

      {/* CONTACT / COPYRIGHT BAR */}

      <div className="border-t border-slate-200">

        <div className="mx-auto flex max-w-[1450px] flex-col gap-5 px-6 py-6 md:flex-row md:items-center md:justify-between">

          <div>

            <p className="text-sm font-bold text-slate-900">
              Contact Us
            </p>

            <p className="mt-1 text-sm text-slate-500">
              hello@atlasmagzine.com
            </p>

          </div>

          <div className="text-sm text-slate-500">
            © 2026 Atlas Magzine. All rights reserved.
          </div>

          <div className="flex flex-wrap gap-5 text-sm text-slate-500">

            <a
              href="/terms"
              className="transition hover:text-blue-600"
            >
              Terms
            </a>

            <a
              href="/privacy"
              className="transition hover:text-blue-600"
            >
              Privacy
            </a>

            <a
              href="/cookies"
              className="transition hover:text-blue-600"
            >
              Cookies
            </a>

            <a
              href="/sitemap.xml"
              className="transition hover:text-blue-600"
            >
              Sitemap
            </a>

          </div>

        </div>

      </div>

    </footer>
  );
}
