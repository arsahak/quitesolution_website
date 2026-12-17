"use client";

import {
  type InsightCategory,
  listInsightCategoriesAction,
  listInsightsAction,
} from "@/app/actions/insights";
import InsightCard, { type InsightCardData } from "@/component/insights/InsightCard";
import Reveal from "@/component/ui/Reveal";
import { Eyebrow } from "@/component/ui/SectionHeader";
import { insightToCardData } from "@/lib/insightCards";
import { formatArticleDate, sampleInsights } from "@/lib/sampleInsights";
import Image from "next/image";
import Link from "next/link";
import { type ReactNode, useEffect, useRef, useState } from "react";
import {
  LuArrowLeft,
  LuArrowRight,
  LuArrowUpRight,
  LuBookOpen,
  LuClock,
  LuRefreshCw,
} from "react-icons/lu";

const PAGE_SIZE = 9;

const chipClass = (active: boolean) =>
  `shrink-0 cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
    active
      ? "border-ink bg-ink text-white"
      : "border-black/10 bg-white text-[#5f5c54] hover:border-black/25 hover:text-ink"
  }`;

/** The newest in-house guide as a large card, the next two beside it. */
const FeaturedGuides = () => {
  const [lead, ...rest] = sampleInsights;
  if (!lead) return null;

  return (
    <section aria-labelledby="featured-heading">
      <Reveal>
        <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:items-end sm:justify-between sm:text-left">
          <div>
            <Eyebrow>Featured</Eyebrow>
            <h2
              id="featured-heading"
              className="mt-5 text-[30px] font-medium leading-[1.1] tracking-[-0.03em] text-ink sm:text-[40px]"
            >
              Guides from our team
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-7 text-[#6f6c64]">
            Practical playbooks we use with clients, written to help you plan your next build.
          </p>
        </div>
      </Reveal>

      <div className="section-gap grid gap-4 lg:grid-cols-[1.35fr_1fr]">
        <Reveal>
          <Link
            href={`/insights/${lead.slug}`}
            className="group flex h-full flex-col rounded-[28px] border border-black/[0.08] bg-white p-2.5 transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_28px_60px_-30px_rgba(17,13,7,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            <div className="relative aspect-[16/9] overflow-hidden rounded-[20px] bg-home-tint lg:aspect-auto lg:min-h-[20rem] lg:flex-1">
              <Image
                src={lead.image}
                alt=""
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-ink backdrop-blur-md">
                {lead.category}
              </span>
            </div>
            <div className="flex flex-col px-3 pb-3 pt-6 sm:px-5 sm:pb-5">
              <p className="flex items-center gap-3 text-sm font-medium text-[#9a978e]">
                {formatArticleDate(lead.date)}
                <span aria-hidden="true" className="size-1 rounded-full bg-current" />
                <span className="inline-flex items-center gap-1.5">
                  <LuClock aria-hidden="true" className="size-3.5" />
                  {lead.readTime}
                </span>
              </p>
              <h3 className="mt-3 text-balance text-2xl font-medium leading-tight tracking-[-0.025em] text-ink sm:text-[30px]">
                {lead.title}
              </h3>
              <p className="mt-3 max-w-2xl text-[15px] leading-7 text-[#6f6c64] sm:text-base">
                {lead.description}
              </p>
              <span className="inline-flex items-center gap-2 pt-6 text-[15px] font-semibold text-ink transition-colors group-hover:text-brand-ink">
                Read the guide
                <LuArrowUpRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </span>
            </div>
          </Link>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {rest.map((article, index) => (
            <Reveal key={article.slug} delay={(index + 1) * 80}>
              <Link
                href={`/insights/${article.slug}`}
                className="group flex h-full flex-col rounded-[28px] border border-black/[0.08] bg-white p-2.5 transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_28px_60px_-30px_rgba(17,13,7,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                <div className="relative aspect-[16/9] shrink-0 overflow-hidden rounded-[20px] bg-home-tint lg:aspect-[16/7]">
                  <Image
                    src={article.image}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                </div>
                <div className="flex min-w-0 flex-1 flex-col px-3 pb-3 pt-5 sm:px-4 sm:pb-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-ink">
                    {article.category}
                  </p>
                  <h3 className="mt-2 line-clamp-2 text-lg font-medium leading-snug tracking-[-0.015em] text-ink">
                    {article.title}
                  </h3>
                  <p className="mt-auto flex items-center gap-3 pt-3 text-sm font-medium text-[#9a978e]">
                    {formatArticleDate(article.date)}
                    <span aria-hidden="true" className="size-1 rounded-full bg-current" />
                    {article.readTime}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

const ArticlesSkeleton = () => (
  <div role="status" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    <span className="sr-only">Loading articles…</span>
    {Array.from({ length: 6 }, (_, index) => (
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

const EmptyState = ({
  title,
  text,
  action,
}: {
  title: string;
  text: string;
  action?: ReactNode;
}) => (
  <div className="rounded-[28px] border border-dashed border-black/15 bg-white px-5 py-16 text-center">
    <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-home-tint text-brand-ink">
      <LuBookOpen aria-hidden="true" className="size-5" />
    </span>
    <p className="mt-5 text-lg font-medium text-ink">{title}</p>
    <p className="mt-2 text-[15px] text-[#77746b]">{text}</p>
    {action}
  </div>
);

const InsightsList = () => {
  const [categories, setCategories] = useState<InsightCategory[]>([]);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [insights, setInsights] = useState<InsightCardData[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);
  const listRef = useRef<HTMLElement>(null);

  useEffect(() => {
    (async () => {
      const res = await listInsightCategoriesAction();
      if (res.ok && res.data) {
        setCategories(res.data.filter((category) => category.insightCount > 0));
      }
    })();
  }, []);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      setLoading(true);
      setError(false);
      const res = await listInsightsAction({
        page,
        limit: PAGE_SIZE,
        visibility: "published",
        category: activeCategory || undefined,
      });
      if (cancelled) return;

      if (res.ok && res.data) {
        setInsights(res.data.insights.map(insightToCardData));
        setTotalPages(Math.max(1, res.data.totalPages));
      } else {
        setError(true);
      }
      setLoading(false);
    })();

    return () => {
      cancelled = true;
    };
  }, [page, activeCategory, retry]);

  const selectCategory = (id: string | null) => {
    setActiveCategory(id);
    setPage(1);
  };

  const goToPage = (next: number) => {
    setPage(next);
    listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
      <div className="pt-6 sm:pt-8">
        <FeaturedGuides />
      </div>

      {/* The rest of the articles, filtered by category, under the featured guides. */}
      <section
        ref={listRef}
        aria-label="All articles"
        className="scroll-mt-28 pt-12 sm:pt-14"
      >
        {categories.length > 0 && (
          <div
            role="group"
            aria-label="Filter articles by category"
            className="mb-8 flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <button
              type="button"
              aria-pressed={activeCategory === null}
              onClick={() => selectCategory(null)}
              className={chipClass(activeCategory === null)}
            >
              All
            </button>
            {categories.map((category) => (
              <button
                key={category._id}
                type="button"
                aria-pressed={activeCategory === category._id}
                onClick={() => selectCategory(category._id)}
                className={chipClass(activeCategory === category._id)}
              >
                {category.name}
                <span className="ml-1.5 text-xs opacity-50">{category.insightCount}</span>
              </button>
            ))}
          </div>
        )}

        <div aria-live="polite" aria-busy={loading}>
          {loading ? (
            <ArticlesSkeleton />
          ) : error ? (
            <EmptyState
              title="Articles couldn't be loaded."
              text="Please try again in a moment."
              action={
                <button
                  type="button"
                  onClick={() => setRetry((value) => value + 1)}
                  className="mt-6 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-black/15 px-5 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  <LuRefreshCw aria-hidden="true" className="size-4" />
                  Try again
                </button>
              }
            />
          ) : insights.length === 0 ? (
            <EmptyState
              title={activeCategory ? "No articles in this category yet." : "More articles are on the way."}
              text="New ideas, experiments and lessons will appear here soon."
              action={
                activeCategory ? (
                  <button
                    type="button"
                    onClick={() => selectCategory(null)}
                    className="mt-6 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-black/15 px-5 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                  >
                    Show all articles
                  </button>
                ) : undefined
              }
            />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {insights.map((insight) => (
                <InsightCard key={insight.key} insight={insight} />
              ))}
            </div>
          )}
        </div>

        {!loading && !error && totalPages > 1 && (
          <nav aria-label="Pagination" className="mt-12 flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => goToPage(page - 1)}
              disabled={page <= 1}
              aria-label="Previous page"
              className="grid size-11 cursor-pointer place-items-center rounded-full border border-black/10 bg-white text-ink transition-colors hover:border-black/25 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <LuArrowLeft aria-hidden="true" className="size-4" />
            </button>
            {Array.from({ length: totalPages }, (_, index) => index + 1).map((number) => (
              <button
                key={number}
                type="button"
                onClick={() => goToPage(number)}
                aria-current={number === page ? "page" : undefined}
                className={`grid size-11 cursor-pointer place-items-center rounded-full border text-sm font-semibold transition-colors ${
                  number === page
                    ? "border-ink bg-ink text-white"
                    : "border-black/10 bg-white text-ink hover:border-black/25"
                }`}
              >
                {number}
              </button>
            ))}
            <button
              type="button"
              onClick={() => goToPage(page + 1)}
              disabled={page >= totalPages}
              aria-label="Next page"
              className="grid size-11 cursor-pointer place-items-center rounded-full border border-black/10 bg-white text-ink transition-colors hover:border-black/25 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <LuArrowRight aria-hidden="true" className="size-4" />
            </button>
          </nav>
        )}
      </section>
    </div>
  );
};

export default InsightsList;
