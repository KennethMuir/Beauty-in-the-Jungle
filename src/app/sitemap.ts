import type { MetadataRoute } from "next";
import { beautyServices } from "@/data/beauty-services";

const siteUrl = "https://www.beautyinthejungle.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${siteUrl}/beauty`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/fashion`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/home-decor`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/about`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/contact`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  const servicePages: MetadataRoute.Sitemap = beautyServices.map((service) => ({
    url: `${siteUrl}/beauty/${service.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticPages, ...servicePages];
}
