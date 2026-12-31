import Image from "next/image";
import Link from "next/link";

interface BrandMarkProps {
  inverted?: boolean;
}

export function BrandMark({ inverted = false }: BrandMarkProps) {
  return (
    <Link
      href="/"
      className="inline-flex min-h-[44px] items-center gap-3 focus-visible:outline-2"
      aria-label="Suvidha Kitchen & Interiors — Home"
    >
      <span
        className={`inline-flex shrink-0 items-center justify-center ${
          inverted ? "bg-white px-1.5 py-1" : ""
        }`}
      >
        <Image
          src="/images/logo.png"
          alt="Suvidha Kitchen & Interiors logo"
          width={56}
          height={36}
          priority
          className="h-9 w-auto object-contain"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-heading text-lg tracking-wide sm:text-xl ${
            inverted ? "text-white" : "text-ink"
          }`}
        >
          Suvidha
        </span>
        <span
          className={`mt-0.5 text-[11px] uppercase tracking-[0.18em] ${
            inverted ? "text-sandstone" : "text-deep-brass"
          }`}
        >
          Kitchen &amp; Interiors
        </span>
      </span>
    </Link>
  );
}
