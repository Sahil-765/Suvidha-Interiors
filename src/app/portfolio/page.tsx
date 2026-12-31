import type { Metadata } from "next";
import { PortfolioGrid } from "@/features/portfolio/PortfolioGrid";
import { getPublishedProjects } from "@/features/portfolio/queries";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Explore completed home interiors, modular kitchens, bedrooms, balconies, and commercial spaces by Suvidha Kitchen & Interiors.",
};

export default async function PortfolioPage() {
  const projects = await getPublishedProjects();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
      <div className="max-w-2xl">
        <p className="text-xs uppercase tracking-[0.2em] text-deep-brass">Portfolio</p>
        <h1 className="mt-2 font-heading text-4xl text-ink sm:text-5xl">
          Real homes &amp; completed interiors
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink/80 sm:text-lg">
          Filter by room type to view completed projects across Mulund, Thane, and Mumbai. Every photograph is labelled as completed work or 3D design.
        </p>
      </div>

      <div className="mt-10">
        <PortfolioGrid projects={projects} />
      </div>
    </div>
  );
}
