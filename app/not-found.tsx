import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#070708] px-6 text-white">
      <section className="max-w-xl text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-4 text-5xl font-semibold">This page is still offstage.</h1>
        <p className="mt-5 text-white/62">
          The portfolio is a single-page experience. Head back home to explore the work.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-[#58a6ff]"
        >
          Back to Home
        </Link>
      </section>
    </main>
  );
}
