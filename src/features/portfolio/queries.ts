import { createClient } from "@supabase/supabase-js";
import { unstable_cache } from "next/cache";
import { SEED_PROJECTS, SEED_SERVICES, SEED_TESTIMONIALS } from "@/data/site-data";
import type { Project, ProjectImage, Service, Testimonial } from "@/types/database";

function createPublicSupabaseClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) return null;
  return createClient(url, anonKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

const fetchPublishedProjectsCached = unstable_cache(
  async (): Promise<Project[]> => {
    try {
      const supabase = createPublicSupabaseClient();
      if (!supabase) return SEED_PROJECTS;

      const { data, error } = await supabase
        .from("projects")
        .select("*, project_images(*)")
        .order("featured", { ascending: false })
        .order("created_at", { ascending: false });

      if (error || !data || data.length === 0) {
        return SEED_PROJECTS;
      }

      const dbSlugs = new Set(data.map((row) => row.slug));
      const dbProjects: Project[] = data
        .filter((row) => row.published)
        .map((row) => ({
          id: row.id,
          title: row.title,
          slug: row.slug,
          room_type: row.room_type,
          location_area: row.location_area,
          scope: row.scope,
          materials: row.materials ?? [],
          timeline: row.timeline,
          summary: row.summary ?? "",
          featured: row.featured,
          published: row.published,
          images: ((row.project_images as ProjectImage[]) ?? []).sort(
            (a, b) => a.sort_order - b.sort_order
          ),
        }));

      const remainingSeed = SEED_PROJECTS.filter((p) => !dbSlugs.has(p.slug));
      return [...dbProjects, ...remainingSeed];
    } catch {
      return SEED_PROJECTS;
    }
  },
  ["published-projects"],
  { revalidate: 60, tags: ["projects"] }
);

export async function getPublishedProjects(): Promise<Project[]> {
  return fetchPublishedProjectsCached();
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const projects = await getPublishedProjects();
  return projects.find((project) => project.slug === slug) ?? null;
}

export async function getPublishedServices(): Promise<Service[]> {
  return SEED_SERVICES;
}

export async function getPublishedTestimonials(): Promise<Testimonial[]> {
  return SEED_TESTIMONIALS;
}
