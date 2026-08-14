import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-24 bg-slate-900 text-gray-300">

      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-4">

        <div>

          <h2 className="text-2xl font-bold text-white">
            Atlas
          </h2>

          <p className="mt-4 text-sm leading-7">
            Atlas is your destination for technology news,
            product reviews, buying guides and exclusive
            affiliate deals.
          </p>

        </div>

        <div>

          <h3 className="mb-5 font-semibold text-white">
            Categories
          </h3>

          <ul className="space-y-3">

            <li><Link href="/category/technology">Technology</Link></li>
            <li><Link href="/category/mobile">Mobile</Link></li>
            <li><Link href="/category/laptops">Laptops</Link></li>
            <li><Link href="/category/gaming">Gaming</Link></li>

          </ul>

        </div>

        <div>

          <h3 className="mb-5 font-semibold text-white">
            Company
          </h3>

          <ul className="space-y-3">

            <li><Link href="/about">About</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><Link href="/privacy">Privacy Policy</Link></li>
            <li><Link href="/terms">Terms</Link></li>

          </ul>

        </div>

        <div>

          <h3 className="mb-5 font-semibold text-white">
            Follow Us
          </h3>

          <div className="space-y-3">

            <p>X (Twitter)</p>

            <p>Facebook</p>

            <p>LinkedIn</p>

            <p>YouTube</p>

          </div>

        </div>

      </div>

      <div className="border-t border-slate-800 py-6 text-center text-sm">

        © 2026 Atlas Publisher Platform.
        All Rights Reserved.

      </div>

    </footer>
  );
}
