"use client";

import {
  listInsightsAction,
  type Insight,
  type InsightCategoryRef,
} from "@/app/actions/insights";
import Reveal from "@/component/ui/Reveal";
import RollLink from "@/component/ui/RollLink";
import SectionHeader from "@/component/ui/SectionHeader";
import InsightCard, { type InsightCardData } from "@/component/insights/InsightCard";
import { formatArticleDate, sampleInsights as sampleArticles } from "@/lib/sampleInsights";
import { useEffect, useState } from "react";
import { LuBookOpen, LuRefreshCw } from "react-icons/lu";

/**
 * Show the three sample articles below instead of the latest published ones.
 * Set to false once real articles are ready to appear on the home page.
 */
const SHOW_SAMPLE_INSIGHTS = true;

const INSIGHT_LIMIT = 3;

// The in-house sample articles, each with its own page.
const sampleInsights: InsightCardData[] = sampleArticles.map((article) => ({
  key: article.slug,
  href: `/insights/${article.slug}`,
  title: article.title,
  description: article.description,
  category: article.category,
  date: formatArticleDate(article.date),
  image: article.image,
}));

const categoryName = (insight: Insight) => {
  const category = insight.category?.find(
    (item): item is InsightCategoryRef => typeof item !== "string",
  );

  return category?.name || "Engineering";
};

const formatDate = (value?: string) => {
  if (!value) return "Recent";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Recent";

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const toCardData = (insight: Insight): InsightCardData => ({
  key: insight._id,
  href: `/insights/${insight.slug}`,
  title: insight.title,
  description: insight.shortDescription,
  category: categoryName(insight),
  date: formatDate(insight.createdAt),
  image: insight.featureImage || undefined,
});

const columnClass: Record<number, string> = {
  1: "max-w-xl",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
};

const InsightsSkeleton = () => (
  <div role="status" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    <span className="sr-only">Loading insights…</span>
    {Array.from({ length: INSIGHT_LIMIT }, (_, index) => (
      <div
        key={index}
        aria-hidden="true"
        className="rounded-[28px] border border-black/[0.08] bg-white p-2.5 motion-safe:animate-pulse"
      >
        <div className="aspect-[16/11] rounded-[20px] bg-home-tint" />
        <div className="space-y-3 px-4 pb-4 pt-5">
          <div className="h-3 w-1/3 rounded-full bg-black/[0.06]" />
          <div className="h-5 w-full rounded-full bg-black/[0.06]" />
          <div className="h-5 w-2/3 rounded-full bg-black/[0.06]" />
        </div>
      </div>
    ))}
  </div>
);

const Insights = () => {
  const [insights, setInsights] = useState<InsightCardData[]>(
    SHOW_SAMPLE_INSIGHTS ? sampleInsights : [],
  );
  const [loading, setLoading] = useState(!SHOW_SAMPLE_INSIGHTS);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    if (SHOW_SAMPLE_INSIGHTS) return;

    let cancelled = false;

    const loadInsights = async () => {
      setLoading(true);
      setError(false);

      try {
        const result = await listInsightsAction({
          page: 1,
          limit: INSIGHT_LIMIT,
          visibility: "published",
        });

        if (cancelled) return;

        if (result.ok && result.data) {
          setInsights(result.data.insights.map(toCardData));
        } else {
          setError(true);
        }
      } catch {
        if (!cancelled) setError(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void loadInsights();
    return () => {
      cancelled = true;
    };
  }, [retry]);

  return (
    <section
      id="insights"
      aria-labelledby="insights-heading"
      className="bg-home-paper py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeader
            id="insights-heading"
            eyebrow="Insights"
            title={
              <>
                Notes, tips and lessons —{" "}
                <span className="text-[#9a978e]">from the projects we build.</span>
              </>
            }
            description="Practical writing from our team on software, AI, design and growth, and what we learn turning ideas into products."
            action={<RollLink href="/insights" text="View all insights" />}
          />
        </Reveal>

        <div aria-live="polite" aria-busy={loading} className="mt-12 sm:mt-16">
          {loading ? (
            <InsightsSkeleton />
          ) : error ? (
            <div role="alert" className="rounded-[28px] border border-dashed border-black/15 bg-white px-5 py-16 text-center">
              <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-home-tint text-brand-ink">
                <LuBookOpen aria-hidden="true" className="size-5" />
              </span>
              <p className="mt-5 text-lg font-medium text-ink">Insights couldn&apos;t be loaded.</p>
              <p className="mt-2 text-[15px] text-[#77746b]">Please try again in a moment.</p>
              <button
                type="button"
                onClick={() => setRetry((value) => value + 1)}
                className="mt-6 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-black/15 px-5 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                <LuRefreshCw aria-hidden="true" className="size-4" />
                Try again
              </button>
            </div>
          ) : insights.length === 0 ? (
            <div role="status" className="rounded-[28px] border border-dashed border-black/15 bg-white px-5 py-16 text-center">
              <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-home-tint text-brand-ink">
                <LuBookOpen aria-hidden="true" className="size-5" />
              </span>
              <p className="mt-5 text-lg font-medium text-ink">The first article is on the way.</p>
              <p className="mt-2 text-[15px] text-[#77746b]">
                New ideas, experiments and lessons will appear here soon.
              </p>
            </div>
          ) : (
            <div className={`grid gap-4 ${columnClass[Math.min(insights.length, 3)]}`}>
              {insights.map((insight, index) => (
                <Reveal key={insight.key} delay={index * 80}>
                  <InsightCard insight={insight} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Insights;
