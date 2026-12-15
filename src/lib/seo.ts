import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { locations } from "@/content/locations";
import type { ServiceItem } from "@/content/services";
import type { PostItem } from "@/content/posts";

export function getBaseUrl(): string {
  return siteConfig.siteUrl.replace(/\/$/, "");
}

export function buildPageMetadata({
  title,
  description,
  path,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
}): Metadata {
  const baseUrl = getBaseUrl();
  const normalizedPath = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  const url = `${baseUrl}${normalizedPath || "/"}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      type,
    },
  };
}

export function buildPlumberJsonLd(): Record<string, unknown> {
  const baseUrl = getBaseUrl();
  const areaServed = [
    {
      "@type": "City",
      name: `${siteConfig.suburb} ${siteConfig.state} ${siteConfig.postcode}`,
    },
    ...locations.map((loc) => ({
      "@type": "City",
      name: `${loc.name} ${siteConfig.state} ${loc.postcode}`,
    })),
  ];

  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Plumber",
    name: siteConfig.name,
    url: baseUrl,
    telephone: siteConfig.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.suburb,
      addressRegion: siteConfig.state,
      postalCode: siteConfig.postcode,
      addressCountry: "AU",
    },
    areaServed,
  };

  if (siteConfig.email) {
    data.email = siteConfig.email;
  }

  if (siteConfig.hours) {
    data.openingHours = siteConfig.hours;
  }

  return data;
}

export function buildServiceJsonLd(service: ServiceItem): Record<string, unknown> {
  const baseUrl = getBaseUrl();

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.h1,
    description: service.answerParagraph,
    url: `${baseUrl}/services/${service.slug}`,
    provider: {
      "@type": "Plumber",
      name: siteConfig.name,
      telephone: siteConfig.phone,
      url: baseUrl,
    },
    areaServed: [
      siteConfig.suburb,
      ...locations.map((loc) => loc.name),
    ],
  };
}

export function buildBlogPostingJsonLd(post: PostItem): Record<string, unknown> {
  const baseUrl = getBaseUrl();

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    datePublished: post.date,
    mainEntityOfPage: `${baseUrl}/blog/${post.slug}`,
    author: {
      "@type": "Organization",
      name: siteConfig.name,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: baseUrl,
    },
  };
}
