import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { locations } from "@/content/locations";
import { getPublishedPosts } from "@/content/posts";
import { getBaseUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getBaseUrl();

  const staticRoutes = ["/", "/services", "/areas", "/blog", "/contact"].map(
    (route) => ({
      url: route === "/" ? `${baseUrl}/` : `${baseUrl}${route}`,
    })
  );

  const serviceRoutes = services.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
  }));

  const locationRoutes = locations.map((location) => ({
    url: `${baseUrl}/areas/${location.slug}`,
  }));

  const postRoutes = getPublishedPosts().map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.date,
  }));

  return [...staticRoutes, ...serviceRoutes, ...locationRoutes, ...postRoutes];
}
