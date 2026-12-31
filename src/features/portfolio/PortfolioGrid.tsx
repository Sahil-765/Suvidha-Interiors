"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { ImageTypeBadge } from "@/components/ImageTypeBadge";
import type { Project, RoomType } from "@/types/database";

const ROOM_FILTERS: Array<"All" | RoomType> = [
  "All",
  "Living & Dining",
  "Modular Kitchen",
  "Bedroom",
  "Balcony",
  "Commercial",
];

interface PortfolioGridProps {
  projects: Project[];
}

export function PortfolioGrid({ projects }: PortfolioGridProps) {
  const [selectedRoom, setSelectedRoom] = useState<"All" | RoomType>("All");

  const filtered =
    selectedRoom === "All"
      ? projects
      : projects.filter((project) => project.room_type === selectedRoom);

  return (
    <div>
      {/* Room type filter */}
      <div
        role="group"
        aria-label="Filter projects by room type"
        className="flex flex-wrap gap-2 border-b border-hairline pb-6"
      >
        {ROOM_FILTERS.map((room) => {
          const active = selectedRoom === room;
          return (
            <button
              key={room}
              type="button"
              onClick={() => setSelectedRoom(room)}
              aria-pressed={active}
              className={`min-h-[44px] border px-4 text-sm font-medium transition-colors ${
                active
                  ? "border-ink bg-ink text-white"
                  : "border-hairline bg-white text-ink hover:border-brass"
              }`}
            >
              {room}
            </button>
          );
        })}
      </div>

      {/* Results grid */}
      <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => {
          const cover = project.images[0];
          return (
            <article
              key={project.id}
              className="group flex flex-col border border-hairline bg-white transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-brass hover:shadow-sm"
            >
              <Link
                href={`/portfolio/${project.slug}`}
                className="relative block aspect-[4/3] w-full overflow-hidden bg-linen"
              >
                {cover && (
                  <Image
                    src={cover.storage_path}
                    alt={cover.alt_text}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 will-change-transform group-hover:scale-[1.04]"
                  />
                )}
                {cover && (
                  <div className="absolute left-3 top-3">
                    <ImageTypeBadge type={cover.image_type} />
                  </div>
                )}
              </Link>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-deep-brass">
                    {project.room_type} · {project.location_area}
                  </p>
                  <h2 className="mt-2 font-heading text-2xl text-ink">
                    <Link href={`/portfolio/${project.slug}`} className="hover:text-deep-brass">
                      {project.title}
                    </Link>
                  </h2>
                  <p className="mt-2 text-base leading-relaxed text-ink/75">
                    {project.summary}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-hairline pt-4 text-sm">
                  <span className="text-ink/70">{project.timeline}</span>
                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 font-medium text-deep-brass hover:text-ink"
                  >
                    <span>Project details</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <p className="mt-10 border border-hairline bg-linen p-8 text-center text-base text-ink/80">
          No projects published in this category yet. Please check back soon or contact us for recent work examples.
        </p>
      )}
    </div>
  );
}
