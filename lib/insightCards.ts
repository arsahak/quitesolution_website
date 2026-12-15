import type { Insight, InsightCategoryRef } from "@/app/actions/insights";
import type { InsightCardData } from "@/component/insights/InsightCard";
import { formatArticleDate, type SampleInsight } from "@/lib/sampleInsights";

/** Name of an article's first category, for its card label. */
export const insightCategoryName = (insight: Insight) => {
  const category = insight.category?.find(
    (item): item is InsightCategoryRef => typeof item !== "string",
  );

  return category?.name || "Engineering";
};

export const formatInsightDate = (value?: string) => {
  if (!value) return "Recent";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Recent";

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

/** Card data for an article from the CMS. */
export const insightToCardData = (insight: Insight): InsightCardData => ({
  key: insight._id,
  href: `/insights/${insight.slug}`,
  title: insight.title,
  description: insight.shortDescription,
  category: insightCategoryName(insight),
  date: formatInsightDate(insight.createdAt),
  image: insight.featureImage || undefined,
});

/** Card data for one of the in-house sample articles. */
export const sampleToCardData = (article: SampleInsight): InsightCardData => ({
  key: article.slug,
  href: `/insights/${article.slug}`,
  title: article.title,
  description: article.description,
  category: article.category,
  date: formatArticleDate(article.date),
  image: article.image,
});
