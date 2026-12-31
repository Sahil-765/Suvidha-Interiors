import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin } from "lucide-react";
import { ImageTypeBadge } from "@/components/ImageTypeBadge";
import { getProjectBySlug, getPublishedProjects } from "@/features/portfolio/queries";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projects = await getPublishedProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
      <Link
        href="/portfolio"
        className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-deep-brass hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to portfolio</span>
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-xs uppercase tracking-[0.2em] text-deep-brass">
            {project.room_type}
          </p>
          <h1 className="mt-2 font-heading text-3xl text-ink sm:text-4xl">
            {project.title}
          </h1>
          <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-ink/75">
            <MapPin className="h-4 w-4 text-deep-brass" aria-hidden="true" />
            <span>{project.location_area}</span>
          </p>

          <p className="mt-5 text-base leading-relaxed text-ink/85">
            {project.summary}
          </p>

          <dl className="mt-8 space-y-5 border-t border-hairline pt-6 text-sm">
            <div>
              <dt className="text-xs uppercase tracking-[0.15em] text-deep-brass">Scope</dt>
              <dd className="mt-1 text-base text-ink">{project.scope}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.15em] text-deep-brass">Timeline</dt>
              <dd className="mt-1 text-base text-ink">{project.timeline}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.15em] text-deep-brass">Materials &amp; finishes</dt>
              <dd className="mt-2 flex flex-wrap gap-2">
                {project.materials.map((material) => (
                  <span
                    key={material}
                    className="border border-hairline bg-linen px-3 py-1 text-sm text-ink"
                  >
                    {material}
                  </span>
                ))}
              </dd>
            </div>
          </dl>

          <div className="mt-8 border-t border-hairline pt-6">
            <Link
              href="/contact#enquiry"
              className="inline-flex min-h-[48px] items-center justify-center bg-brass px-6 text-base font-medium text-ink hover:bg-sandstone"
            >
              Enquire about a similar project
            </Link>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-7">
          {project.images.map((image) => (
            <figure key={image.id} className="border border-hairline bg-linen">
              <div className="relative aspect-[16/11] w-full overflow-hidden">
                <Image
                  src={image.storage_path}
                  alt={image.alt_text}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
                <div className="absolute left-3 top-3">
                  <ImageTypeBadge type={image.image_type} />
                </div>
              </div>
              <figcaption className="px-4 py-3 text-sm text-ink/75">
                {image.alt_text}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
