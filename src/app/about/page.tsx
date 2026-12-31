import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ImageTypeBadge } from "@/components/ImageTypeBadge";
import { Reveal } from "@/components/Reveal";
import { BUSINESS_INFO, PROCESS_STEPS } from "@/data/site-data";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Suvidha Kitchen & Interiors in Thane — over 25 years of residential and commercial interior craftsmanship.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <Reveal direction="left" className="lg:col-span-6">
          <p className="text-xs uppercase tracking-[0.2em] text-deep-brass">About us</p>
          <h1 className="mt-2 font-heading text-4xl text-ink sm:text-5xl">
            Crafted homes backed by {BUSINESS_INFO.experienceYears} years of experience
          </h1>
          <p className="mt-5 text-base leading-relaxed text-ink/85 sm:text-lg">
            {BUSINESS_INFO.ownerOverview}
          </p>
          <p className="mt-4 text-base leading-relaxed text-ink/80">
            {BUSINESS_INFO.leadershipNote}
          </p>
        </Reveal>

        <Reveal direction="right" className="group relative aspect-[4/3] overflow-hidden bg-linen lg:col-span-6">
          <Image
            src="/images/projects/contemporary-bedroom-backlit-wood.jpg"
            alt="Contemporary bedroom with backlit sculpted wood headboard by Suvidha Kitchen & Interiors"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 will-change-transform group-hover:scale-[1.03]"
          />
          <div className="absolute left-3 top-3">
            <ImageTypeBadge type="completed_work" />
          </div>
        </Reveal>
      </div>

      <section className="mt-16 border-t border-hairline pt-12">
        <Reveal>
          <h2 className="font-heading text-3xl text-ink">Our way of working</h2>
        </Reveal>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item, idx) => (
            <Reveal key={item.step} delayMs={idx * 70}>
              <div className="h-full border border-hairline bg-linen/50 p-6 transition-colors hover:border-brass">
                <p className="font-heading text-2xl text-deep-brass">{item.step}</p>
                <h3 className="mt-2 font-heading text-xl text-ink">{item.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-ink/75">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Reveal className="mt-16">
        <section className="border border-hairline bg-walnut p-8 text-white sm:p-10">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <h2 className="font-heading text-3xl text-white">Areas we serve</h2>
              <p className="mt-2 text-base text-sandstone">
                Based in Khopat, Thane, our studio regularly handles projects across{" "}
                {BUSINESS_INFO.serviceAreas.join(", ")}.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Link
                href="/contact#enquiry"
                className="inline-flex min-h-[48px] items-center justify-center bg-brass px-6 text-base font-medium text-ink transition-transform duration-150 hover:bg-sandstone active:scale-[0.99]"
              >
                Visit our studio
              </Link>
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
