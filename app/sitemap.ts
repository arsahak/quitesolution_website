import type { MetadataRoute } from "next";
import { listPortfoliosAction } from "@/app/actions/portfolio";
import { listInsightsAction } from "@/app/actions/insights";
import { sampleInsights } from "@/lib/sampleInsights";
import { servicePages, serviceUrl } from "@/lib/services";
import { siteConfig } from "@/lib/site";

const SITE_URL = siteConfig.url;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [portfoliosRes, insightsRes] = await Promise.all([
    listPortfoliosAction({ limit: 200, visibility: "published" }),
    listInsightsAction({ limit: 200, visibility: "published" }),
  ]);

  const portfolioEntries: MetadataRoute.Sitemap = (
    portfoliosRes.ok && portfoliosRes.data ? portfoliosRes.data.portfolios : []
  ).map((portfolio) => ({
    url: `${SITE_URL}/work/${portfolio.slug}`,
    lastModified: portfolio.updatedAt,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const insightEntries: MetadataRoute.Sitemap = (
    insightsRes.ok && insightsRes.data ? insightsRes.data.insights : []
  ).map((insight) => ({
    url: `${SITE_URL}/insights/${insight.slug}`,
    lastModified: insight.updatedAt,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/work`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...servicePages.map((service) => ({
      url: `${SITE_URL}${serviceUrl(service.slug)}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    {
      url: `${SITE_URL}/insights`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/privacy-policy`,
      lastModified: new Date("2026-12-15"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms-and-conditions`,
      lastModified: new Date("2026-12-15"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    ...sampleInsights.map((article) => ({
      url: `${SITE_URL}/insights/${article.slug}`,
      lastModified: article.date,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    ...portfolioEntries,
    ...insightEntries,
  ];
}
