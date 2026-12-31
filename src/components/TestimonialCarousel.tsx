"use client";

import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useState } from "react";
import type { Testimonial } from "@/types/database";

interface TestimonialCarouselProps {
  testimonials: Testimonial[];
}

export function TestimonialCarousel({ testimonials }: TestimonialCarouselProps) {
  const [startIndex, setStartIndex] = useState(0);
  const total = testimonials.length;

  if (total === 0) return null;

  function prev() {
    setStartIndex((curr) => (curr - 1 + total) % total);
  }

  function next() {
    setStartIndex((curr) => (curr + 1) % total);
  }

  const visible = [0, 1, 2]
    .filter((offset) => offset < total)
    .map((offset) => testimonials[(startIndex + offset) % total]);

  return (
    <div>
      <div className="grid gap-6 md:grid-cols-3">
        {visible.map((item) => (
          <blockquote
            key={item.id}
            className="flex flex-col justify-between border border-hairline bg-linen/60 p-6 transition-colors hover:border-brass"
          >
            <div>
              <div className="flex gap-1 text-brass" aria-label={`${item.rating} out of 5 stars`}>
                {Array.from({ length: item.rating }).map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-brass" aria-hidden="true" />
                ))}
              </div>
              <p className="mt-4 text-base leading-relaxed text-ink">“{item.quote}”</p>
            </div>
            <footer className="mt-6 border-t border-hairline pt-4 text-sm">
              <p className="font-medium text-ink">{item.client_display_name}</p>
              <p className="text-ink/70">
                {[item.project_label, item.location_area].filter(Boolean).join(" · ")}
              </p>
            </footer>
          </blockquote>
        ))}
      </div>

      {total > 3 && (
        <div className="mt-6 flex items-center justify-between">
          <div className="flex gap-2">
            {testimonials.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setStartIndex(idx)}
                aria-label={`View review ${idx + 1}`}
                className={`h-2.5 transition-all ${
                  idx === startIndex ? "w-6 bg-deep-brass" : "w-2.5 bg-hairline hover:bg-brass"
                }`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous review"
              className="inline-flex h-11 w-11 items-center justify-center border border-hairline bg-white text-ink hover:border-brass"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next review"
              className="inline-flex h-11 w-11 items-center justify-center border border-hairline bg-white text-ink hover:border-brass"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
