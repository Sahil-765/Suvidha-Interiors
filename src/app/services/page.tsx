import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { ImageTypeBadge } from "@/components/ImageTypeBadge";
import { Reveal } from "@/components/Reveal";
import { getPublishedServices } from "@/features/portfolio/queries";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Home interiors, modular kitchens, custom furniture, and turnkey interior execution by Suvidha Kitchen & Interiors in Thane.",
};

const SERVICE_IMAGES: Record<string, { src: string; alt: string }> = {
  "home-interiors": {
    src: "/images/projects/living-dining-fluted-arches.jpg",
    alt: "Living and dining room with fluted arches and pooja mandir",
  },
  "modular-kitchens": {
    src: "/images/projects/modular-kitchen-warm-led.jpg",
    alt: "White modular kitchen with warm LED lighting",
  },
  furniture: {
    src: "/images/projects/master-bedroom-blue-gold-fluted.jpg",
    alt: "Master bedroom with custom fluted headboard, wardrobe, and window seating",
  },
  turnkey: {
    src: "/images/projects/commercial-office-sage-fluted.jpg",
    alt: "Turnkey commercial office interior with sage fluted partition",
  },
};

export default async function ServicesPage() {
  const services = await getPublishedServices();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
      <Reveal>
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-deep-brass">Services</p>
          <h1 className="mt-2 font-heading text-4xl text-ink sm:text-5xl">
            Tailored interior design &amp; turnkey execution
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink/80 sm:text-lg">
            Every project begins with practical space planning and 3D visualisation, followed by supervised execution across civil, carpentry, electrical, plumbing, and finishing.
          </p>
        </div>
      </Reveal>

      <div className="mt-14 space-y-16">
        {services.map((service, index) => {
          const media = SERVICE_IMAGES[service.slug] ?? SERVICE_IMAGES["home-interiors"];
          const reverse = index % 2 === 1;
          return (
            <Reveal key={service.id} delayMs={index * 60}>
              <section
                id={service.slug}
                className="group grid items-center gap-8 border-t border-hairline pt-12 lg:grid-cols-12"
              >
                <div
                  className={`relative aspect-[16/10] overflow-hidden bg-linen lg:col-span-6 ${
                    reverse ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={media.src}
                    alt={media.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 will-change-transform group-hover:scale-[1.03]"
                  />
                  <div className="absolute left-3 top-3">
                    <ImageTypeBadge type="completed_work" />
                  </div>
                </div>

                <div className={`lg:col-span-6 ${reverse ? "lg:order-1" : ""}`}>
                  <h2 className="font-heading text-3xl text-ink">{service.name}</h2>
                  <p className="mt-3 text-base leading-relaxed text-ink/85">
                    {service.description}
                  </p>
                  {service.highlights.length > 0 && (
                    <ul className="mt-5 space-y-2.5 text-base text-ink/85">
                      {service.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check className="mt-1 h-4 w-4 shrink-0 text-deep-brass" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="mt-7">
                    <Link
                      href="/contact#enquiry"
                      className="inline-flex min-h-[44px] items-center bg-brass px-6 text-sm font-medium text-ink transition-transform duration-150 hover:bg-sandstone active:scale-[0.99]"
                    >
                      Enquire about {service.name.toLowerCase()}
                    </Link>
                  </div>
                </div>
              </section>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
