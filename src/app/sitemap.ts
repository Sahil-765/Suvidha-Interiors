import type { MetadataRoute } from "next";
import { getPublishedProjects } from "@/features/portfolio/queries";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://suvidhainteriors.com";
  const projects = await getPublishedProjects();

  const staticRoutes = ["", "/about", "/services", "/portfolio", "/contact", "/privacy"].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
    })
  );

  const projectRoutes = projects.map((project) => ({
    url: `${baseUrl}/portfolio/${project.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...projectRoutes];
}
