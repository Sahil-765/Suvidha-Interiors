import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Mail, MapPin, Phone, Star } from "lucide-react";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { HeroSlideshow } from "@/components/HeroSlideshow";
import { ImageTypeBadge } from "@/components/ImageTypeBadge";
import { Reveal } from "@/components/Reveal";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";
import { BUSINESS_INFO, PROCESS_STEPS } from "@/data/site-data";
import { EnquiryForm } from "@/features/enquiry/EnquiryForm";
import {
  getPublishedProjects,
  getPublishedServices,
  getPublishedTestimonials,
} from "@/features/portfolio/queries";

export default async function HomePage() {
  const [projects, services, testimonials] = await Promise.all([
    getPublishedProjects(),
    getPublishedServices(),
    getPublishedTestimonials(),
  ]);

  const featuredProjects = projects.slice(0, 4);
  const heroSlides = featuredProjects
    .map((p) => p.images[0])
    .filter((img): img is NonNullable<typeof img> => Boolean(img))
    .map((img) => ({ src: img.storage_path, alt: img.alt_text }));

  return (
    <>
      {/* Hero section with Ken Burns slideshow */}
      <section className="relative bg-walnut text-white">
        <div className="relative mx-auto grid max-w-7xl lg:grid-cols-12">
          <div className="relative z-10 flex flex-col justify-center px-4 py-14 sm:px-6 lg:col-span-6 lg:px-8 lg:py-24">
            <p className="animate-hero-rise text-xs uppercase tracking-[0.2em] text-sandstone">
              Thane · Mulund · Mumbai
            </p>
            <h1
              style={{ animationDelay: "70ms" }}
              className="animate-hero-rise mt-4 font-heading text-3xl leading-[1.15] text-white sm:text-5xl"
            >
              Warm, functional interiors crafted for how you live
            </h1>
            <p
              style={{ animationDelay: "140ms" }}
              className="animate-hero-rise mt-5 max-w-xl text-base leading-relaxed text-sandstone sm:text-lg"
            >
              Over {BUSINESS_INFO.experienceYears} years of home interiors, modular kitchens, custom furniture, and turnkey execution—designed with 3D clarity and built by our in-house team.
            </p>

            <div
              style={{ animationDelay: "210ms" }}
              className="animate-hero-rise mt-8 flex flex-wrap items-center gap-3"
            >
              <Link
                href="/contact#enquiry"
                className="inline-flex min-h-[48px] items-center justify-center bg-brass px-6 text-base font-medium text-ink transition-transform duration-150 hover:bg-sandstone active:scale-[0.99]"
              >
                Book a studio visit
              </Link>
              <Link
                href="/portfolio"
                className="inline-flex min-h-[48px] items-center justify-center border border-sandstone/45 px-6 text-base font-medium text-white transition-colors hover:border-brass hover:text-brass"
              >
                View portfolio
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-6 text-sm text-sandstone">
              <span className="inline-flex items-center gap-1.5 text-white">
                <Star className="h-4 w-4 fill-brass text-brass" aria-hidden="true" />
                <span>{BUSINESS_INFO.rating} / 5</span>
                <span className="text-sandstone">({BUSINESS_INFO.reviewCount} Google reviews)</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-brass" aria-hidden="true" />
                <span>Khopat, Thane 400601</span>
              </span>
            </div>
          </div>

          <HeroSlideshow slides={heroSlides} />
        </div>
      </section>

      {/* Selected projects */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-deep-brass">
                Selected work
              </p>
              <h2 className="mt-2 font-heading text-3xl text-ink sm:text-4xl">
                Completed homes, kitchens &amp; studios
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-deep-brass hover:text-ink"
            >
              <span>Explore all {projects.length} projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-8 md:grid-cols-12">
          {featuredProjects.map((project, index) => {
            const cover = project.images[0];
            const isWide = index === 0 || index === 3;
            return (
              <Reveal
                key={project.id}
                delayMs={index * 75}
                className={isWide ? "md:col-span-7" : "md:col-span-5"}
              >
                <article className="group flex h-full flex-col border border-hairline bg-white transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-brass hover:shadow-sm">
                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="relative block aspect-[16/10] w-full overflow-hidden bg-linen"
                  >
                    {cover && (
                      <Image
                        src={cover.storage_path}
                        alt={cover.alt_text}
                        fill
                        sizes={isWide ? "(max-width: 768px) 100vw, 58vw" : "(max-width: 768px) 100vw, 42vw"}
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
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs uppercase tracking-[0.14em] text-deep-brass">
                        <span>{project.room_type}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.location_area}</span>
                      </div>
                      <h3 className="mt-2 font-heading text-2xl text-ink">
                        <Link href={`/portfolio/${project.slug}`} className="hover:text-deep-brass">
                          {project.title}
                        </Link>
                      </h3>
                      <p className="mt-2 text-base leading-relaxed text-ink/75">
                        {project.summary}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-hairline pt-4 text-sm">
                      <span className="text-ink/70">Timeline: {project.timeline}</span>
                      <Link
                        href={`/portfolio/${project.slug}`}
                        className="inline-flex min-h-[44px] items-center gap-1.5 font-medium text-deep-brass hover:text-ink"
                      >
                        <span>View project</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Services overview with slide-in overlay cards (inspired by suvidhainteriors.com) */}
      <section className="border-y border-hairline bg-linen fluted-surface">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal direction="left" className="lg:col-span-4">
              <p className="text-xs uppercase tracking-[0.2em] text-deep-brass">
                What we do
              </p>
              <h2 className="mt-2 font-heading text-3xl text-ink sm:text-4xl">
                Design through execution, under one roof
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink/80">
                Whether you are fitting out a new 2 BHK or renovating an older kitchen, we handle layouts, 3D views, material sourcing, and full site execution.
              </p>
              <Link
                href="/services"
                className="mt-6 inline-flex min-h-[44px] items-center gap-2 border border-ink/25 bg-white px-5 text-sm font-medium text-ink transition-colors hover:border-brass"
              >
                <span>Compare services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>

            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
              {services.map((service, idx) => (
                <Reveal key={service.id} delayMs={idx * 75}>
                  <div className="service-card flex h-full flex-col justify-between border border-hairline bg-white p-6">
                    <div>
                      <h3 className="font-heading text-2xl text-ink">{service.name}</h3>
                      <p className="mt-2 text-base leading-relaxed text-ink/75">
                        {service.summary}
                      </p>
                      {service.highlights.length > 0 && (
                        <ul className="mt-4 space-y-2 border-t border-hairline pt-4 text-sm text-ink/80">
                          {service.highlights.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-deep-brass" aria-hidden="true" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                    <div className="mt-5">
                      <Link
                        href={`/services#${service.slug}`}
                        className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-deep-brass hover:text-ink"
                      >
                        <span>Learn more</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>

                    {/* Slide-in hover/focus overlay */}
                    <div className="service-card-overlay flex flex-col justify-between p-6 text-white">
                      <div>
                        <p className="text-xs uppercase tracking-[0.18em] text-brass">
                          {service.name}
                        </p>
                        <p className="mt-3 text-base leading-relaxed text-sandstone">
                          {service.description}
                        </p>
                      </div>
                      <Link
                        href={`/services#${service.slug}`}
                        className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-brass hover:text-white"
                      >
                        <span>Explore {service.name.toLowerCase()}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive space comparison showcase (F11) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <Reveal direction="left" className="lg:col-span-5">
            <p className="text-xs uppercase tracking-[0.2em] text-deep-brass">
              Crafted in detail
            </p>
            <h2 className="mt-2 font-heading text-3xl text-ink sm:text-4xl">
              Compare bedroom &amp; living finishes side by side
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink/80">
              Drag the slider or use your keyboard arrow keys to compare two of our completed bedroom styles—from warm backlit oak veneer to fluted blue and brushed brass panelling.
            </p>
            <Link
              href="/portfolio"
              className="mt-6 inline-flex min-h-[44px] items-center gap-2 bg-brass px-6 text-sm font-medium text-ink hover:bg-sandstone"
            >
              <span>Browse all rooms</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <Reveal direction="right" className="lg:col-span-7">
            <BeforeAfterSlider
              beforeSrc="/images/projects/contemporary-bedroom-backlit-wood.jpg"
              beforeAlt="Contemporary bedroom with backlit sculpted wood headboard wall"
              beforeLabel="Backlit wood bedroom"
              afterSrc="/images/projects/master-bedroom-blue-gold-fluted.jpg"
              afterAlt="Master bedroom with blue and brass fluted panelling"
              afterLabel="Fluted blue & brass suite"
            />
          </Reveal>
        </div>
      </section>

      {/* Process */}
      <section className="border-t border-hairline bg-linen/50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.2em] text-deep-brass">
                How we work
              </p>
              <h2 className="mt-2 font-heading text-3xl text-ink sm:text-4xl">
                Clear stages from first sketch to handover
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item, idx) => (
              <Reveal key={item.step} delayMs={idx * 75}>
                <div className="border-t-2 border-brass pt-5">
                  <p className="font-heading text-2xl text-deep-brass">{item.step}</p>
                  <h3 className="mt-2 font-heading text-xl text-ink">{item.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-ink/75">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* About summary */}
      <section className="bg-walnut text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
          <Reveal direction="left" className="relative aspect-[4/3] overflow-hidden lg:col-span-5">
            <Image
              src="/images/projects/modular-kitchen-warm-led.jpg"
              alt="Completed white modular kitchen with warm LED lighting"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
            <div className="absolute bottom-3 left-3">
              <ImageTypeBadge type="completed_work" />
            </div>
          </Reveal>

          <Reveal direction="right" className="lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.2em] text-sandstone">
              About Suvidha
            </p>
            <h2 className="mt-2 font-heading text-3xl text-white sm:text-4xl">
              Over {BUSINESS_INFO.experienceYears} years of hands-on craftsmanship in Thane &amp; Mulund
            </h2>
            <p className="mt-4 text-base leading-relaxed text-sandstone">
              {BUSINESS_INFO.ownerOverview}
            </p>
            <p className="mt-3 text-base leading-relaxed text-sandstone/90">
              {BUSINESS_INFO.leadershipNote}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="inline-flex min-h-[44px] items-center bg-brass px-6 text-sm font-medium text-ink hover:bg-sandstone"
              >
                Read our story
              </Link>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex min-h-[44px] items-center gap-2 border border-sandstone/40 px-5 text-sm font-medium text-white hover:border-brass"
              >
                <Phone className="h-4 w-4 text-brass" aria-hidden="true" />
                <span>Call {BUSINESS_INFO.phones[0]}</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Testimonials carousel */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-deep-brass">
                Client reviews
              </p>
              <h2 className="mt-2 font-heading text-3xl text-ink sm:text-4xl">
                Trusted by homeowners across Mumbai &amp; Thane
              </h2>
            </div>
            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-deep-brass hover:text-ink"
            >
              <Star className="h-4 w-4 fill-brass text-brass" aria-hidden="true" />
              <span>{BUSINESS_INFO.rating} stars ({BUSINESS_INFO.reviewCount} Google reviews)</span>
            </a>
          </div>
        </Reveal>

        <div className="mt-10">
          <TestimonialCarousel testimonials={testimonials} />
        </div>
      </section>

      {/* Enquiry section */}
      <section className="border-t border-hairline bg-linen">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
          <Reveal direction="left" className="lg:col-span-5">
            <p className="text-xs uppercase tracking-[0.2em] text-deep-brass">
              Start a conversation
            </p>
            <h2 className="mt-2 font-heading text-3xl text-ink sm:text-4xl">
              Tell us about your home or kitchen
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink/80">
              Share your flat layout, location, and timeline. You can also visit our Thane studio, email us, or message us on WhatsApp.
            </p>
            <div className="mt-6 space-y-3 border-t border-hairline pt-6 text-sm text-ink/85">
              <p>
                <span className="font-medium text-ink">Address:</span>{" "}
                {BUSINESS_INFO.address.full}
              </p>
              <p>
                <span className="font-medium text-ink">Phone:</span>{" "}
                <a href={BUSINESS_INFO.phoneHref} className="underline hover:text-deep-brass">
                  {BUSINESS_INFO.phones[0]}
                </a>{" "}
                /{" "}
                <a href={BUSINESS_INFO.secondaryPhoneHref} className="underline hover:text-deep-brass">
                  {BUSINESS_INFO.phones[1]}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-deep-brass" aria-hidden="true" />
                <a href={BUSINESS_INFO.emailHref} className="underline hover:text-deep-brass">
                  {BUSINESS_INFO.email}
                </a>
              </p>
              <p>
                <span className="font-medium text-ink">Hours:</span> {BUSINESS_INFO.hoursSummary}
              </p>
            </div>
          </Reveal>

          <Reveal direction="right" className="border border-hairline bg-white p-6 sm:p-8 lg:col-span-7">
            <EnquiryForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
