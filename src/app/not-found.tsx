import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-start px-4 py-20 sm:px-6 lg:py-28">
      <p className="text-xs uppercase tracking-[0.2em] text-deep-brass">404</p>
      <h1 className="mt-2 font-heading text-4xl text-ink sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-4 text-base leading-relaxed text-ink/80">
        The page you are looking for may have moved or does not exist. Explore our completed projects or contact our Mulund West studio.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center bg-brass px-6 text-sm font-medium text-ink hover:bg-sandstone"
        >
          Go to home page
        </Link>
        <Link
          href="/portfolio"
          className="inline-flex min-h-[44px] items-center border border-hairline px-6 text-sm font-medium text-ink hover:border-brass"
        >
          Browse portfolio
        </Link>
      </div>
    </div>
  );
}
