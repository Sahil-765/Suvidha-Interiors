"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ImageTypeBadge } from "./ImageTypeBadge";

export interface HeroSlide {
  src: string;
  alt: string;
}

const DEFAULT_HERO_SLIDES: HeroSlide[] = [
  {
    src: "/images/projects/living-dining-fluted-arches.jpg",
    alt: "Living and dining room with fluted arches, TV unit, and pooja mandir",
  },
  {
    src: "/images/projects/modular-kitchen-warm-led.jpg",
    alt: "White modular kitchen with warm LED toe-kick and under-cabinet lighting",
  },
  {
    src: "/images/projects/contemporary-bedroom-backlit-wood.jpg",
    alt: "Contemporary bedroom with backlit sculpted timber headboard wall",
  },
  {
    src: "/images/projects/master-bedroom-blue-gold-fluted.jpg",
    alt: "Master bedroom with blue and brass fluted panelling and window seating",
  },
];

interface HeroSlideshowProps {
  slides?: HeroSlide[];
}

export function HeroSlideshow({ slides }: HeroSlideshowProps) {
  const activeSlides = slides && slides.length > 0 ? slides : DEFAULT_HERO_SLIDES;
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || activeSlides.length <= 1) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % activeSlides.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [activeSlides.length]);

  const nextIndex = (activeIndex + 1) % activeSlides.length;

  return (
    <div className="relative min-h-[320px] overflow-hidden sm:min-h-[440px] lg:col-span-6 lg:min-h-[620px]">
      {activeSlides.map((slide, idx) => {
        const isActive = idx === activeIndex;
        const isNext = idx === nextIndex;
        // Only mount active and next slide so initial load doesn't fetch all 4 high-res images at once
        if (!isActive && !isNext && idx !== 0) return null;

        return (
          <div
            key={`${slide.src}-${idx}`}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out will-change-opacity ${
              isActive ? "z-0 opacity-100" : "-z-10 opacity-0"
            }`}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={idx === 0}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className={`object-cover will-change-transform ${isActive ? "animate-ken-burns" : ""}`}
            />
          </div>
        );
      })}

      <div
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-walnut/75 via-walnut/15 to-transparent lg:bg-gradient-to-r lg:from-walnut/65 lg:via-transparent lg:to-transparent"
        aria-hidden="true"
      />

      <div className="absolute bottom-4 left-4 z-20 flex items-center gap-2">
        {activeSlides.map((slide, idx) => (
          <button
            key={`${slide.src}-dot-${idx}`}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`Show hero image ${idx + 1}`}
            className={`h-2 transition-all ${
              idx === activeIndex ? "w-6 bg-brass" : "w-2 bg-white/50 hover:bg-white"
            }`}
          />
        ))}
      </div>

      <div className="absolute bottom-4 right-4 z-20">
        <ImageTypeBadge type="completed_work" />
      </div>
    </div>
  );
}
