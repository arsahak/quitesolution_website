"use client";

import {
  Insight,
  InsightCategory,
  listInsightCategoriesAction,
  listInsightsAction,
} from "@/app/actions/insights";
import InsightCard from "@/component/insights/InsightCard";
import { formatArticleDate, sampleInsights } from "@/lib/sampleInsights";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BsArrowLeft, BsArrowRight } from "react-icons/bs";
import { LuImageOff } from "react-icons/lu";

const PAGE_SIZE = 9;

const BINARY_WATERMARK = "01001010 00110010 01010011 01000101 00100000 "
  .repeat(4)
  .concat("01000010 01010101 01001001 01001100 01000100 00100000 ".repeat(4))
  .repeat(6);

const InsightsList = () => {
  const [categories, setCategories] = useState<InsightCategory[]>([]);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [insights, setInsights] = useState<Insight[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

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
      const res = await listInsightsAction({
        page,
        limit: PAGE_SIZE,
        visibility: "published",
        category: activeCategory || undefined,
      });
      if (cancelled) return;

      if (res.ok && res.data) {
        setInsights(res.data.insights);
        setTotalPages(res.data.totalPages);
        setError(null);
      } else {
        setError(res.error || "Failed to load insights.");
      }
      setLoading(false);
    })();

    return () => {
      cancelled = true;
    };
  }, [page, activeCategory]);

  const handleCategoryClick = (id: string | null) => {
    setActiveCategory(id);
    setPage(1);
  };

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const updateScrollState = () => {
      setCanScrollLeft(el.scrollLeft > 4);
      setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
    };

    updateScrollState();
    el.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      el.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [categories.length]);

  const scrollFiltersBy = (direction: -1 | 1) => {
    scrollerRef.current?.scrollBy({
      left: direction * 240,
      behavior: "smooth",
    });
  };

  return (
    <section className="border-b border-black/8 bg-[#f7f5ef] transition-colors dark:border-white/10 dark:bg-ink">
      <div className="relative h-44 w-full overflow-hidden bg-linear-to-br from-[#20163d] via-ink to-[#0d1f16] sm:h-52 lg:h-60">
        <div
          aria-hidden="true"
          className="absolute -right-16 -top-20 size-64 rounded-full border-[3rem] border-brand/15"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-16 -left-10 size-56 rounded-full bg-brand-amber/15 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 select-none overflow-hidden whitespace-pre-wrap break-all font-mono text-[11px] leading-6 text-white/10"
        >
          {BINARY_WATERMARK}
        </div>

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-black/70 via-black/45 to-black/30"
        />

        <div className="relative z-10 mx-auto flex h-full w-full max-w-7xl flex-col justify-end px-5 py-6 sm:px-8 sm:py-8 lg:px-10">
          <p className="flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-brand-amber">
            Insights
            <span className="h-px w-10 bg-current opacity-30" />
          </p>
          <h1 className="mt-2 max-w-2xl text-[clamp(1.8rem,4.2vw,3rem)] font-semibold leading-[1.05] tracking-[-0.05em] text-white">
            Notes on building things.
          </h1>
        </div>
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 pb-16 pt-8 sm:px-8 sm:pb-20 sm:pt-10 lg:px-10">
        {/* In-house guides, shown above the filtered list */}
        {page === 1 && !activeCategory && (
          <section aria-labelledby="featured-guides" className="mb-14">
            <h2
              id="featured-guides"
              className="text-[28px] font-medium tracking-[-0.025em] text-ink sm:text-[32px]"
            >
              Featured guides
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {sampleInsights.map((article) => (
                <InsightCard
                  key={article.slug}
                  insight={{
                    key: article.slug,
                    href: `/insights/${article.slug}`,
                    title: article.title,
                    description: article.description,
                    category: article.category,
                    date: formatArticleDate(article.date),
                    image: article.image,
                  }}
                />
              ))}
            </div>
          </section>
        )}

        {/* Category filters */}
        <div className="relative border-y border-black/10 py-5 dark:border-white/10">
          <div
            ref={scrollerRef}
            aria-label="Filter insights by category"
            role="group"
            className="flex items-center gap-2 overflow-x-auto scroll-smooth scrollbar-none [-ms-overflow-style:none]"
          >
            <button
              type="button"
              onClick={() => handleCategoryClick(null)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                activeCategory === null
                  ? "bg-ink text-white dark:bg-[#f5f3ed] dark:text-ink"
                  : "bg-transparent text-[#66635b] hover:bg-black/5 dark:text-white/55 dark:hover:bg-white/10"
              }`}
            >
              All
            </button>
            {categories.map((category) => (
              <button
                key={category._id}
                type="button"
                onClick={() => handleCategoryClick(category._id)}
                className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  activeCategory === category._id
                    ? "bg-ink text-white dark:bg-[#f5f3ed] dark:text-ink"
                    : "bg-transparent text-[#66635b] hover:bg-black/5 dark:text-white/55 dark:hover:bg-white/10"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {canScrollLeft && (
            <>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-linear-to-r from-[#f7f5ef] to-transparent dark:from-ink"
              />
              <button
                type="button"
                onClick={() => scrollFiltersBy(-1)}
                aria-label="Scroll categories left"
                className="absolute left-0 top-1/2 flex -translate-y-1/2 items-center justify-center text-ink transition-colors hover:text-brand-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:text-white/85 dark:hover:text-brand-soft"
              >
                <BsArrowLeft aria-hidden="true" className="size-6" />
              </button>
            </>
          )}

          {canScrollRight && (
            <>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-linear-to-l from-[#f7f5ef] to-transparent dark:from-ink"
              />
              <button
                type="button"
                onClick={() => scrollFiltersBy(1)}
                aria-label="Scroll categories right"
                className="absolute right-0 top-1/2 flex -translate-y-1/2 items-center justify-center text-ink transition-colors hover:text-brand-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:text-white/85 dark:hover:text-brand-soft"
              >
                <BsArrowRight aria-hidden="true" className="size-6" />
              </button>
            </>
          )}
        </div>

        {/* Grid */}
        {loading ? (
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-video w-full rounded-2xl bg-black/5 dark:bg-white/5" />
                <div className="mt-4 h-3 w-20 rounded bg-black/5 dark:bg-white/5" />
                <div className="mt-2 h-5 w-3/4 rounded bg-black/5 dark:bg-white/5" />
              </div>
            ))}
          </div>
        ) : error ? (
          <p className="mt-16 text-center text-sm text-[#8a877e] dark:text-white/40">
            {error}
          </p>
        ) : insights.length === 0 ? (
          <p className="mt-16 text-center text-sm text-[#8a877e] dark:text-white/40">
            No insights found yet.
          </p>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {insights.map((insight) => (
              <Link
                key={insight._id}
                href={`/insights/${insight.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-black/10 bg-white/70 shadow-sm transition-shadow duration-300 hover:shadow-md dark:border-white/10 dark:bg-white/[0.03]"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-black/5 dark:bg-white/5">
                  {insight.featureImage ? (
                    <Image
                      src={insight.featureImage}
                      alt={insight.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-[#c8c5ba] dark:text-white/15">
                      <LuImageOff size={32} />
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-semibold leading-snug tracking-[-0.02em] text-ink transition-colors group-hover:text-brand-ink dark:text-[#f5f3ed]">
                    {insight.title}
                  </h3>
                  {insight.shortDescription && (
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#77746b] dark:text-white/45">
                      {insight.shortDescription}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Pagination */}
        {!loading && !error && totalPages > 1 && (
          <div className="mt-14 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page <= 1}
              className="rounded-full border border-black/10 px-4 py-2 text-sm font-medium text-[#393832] transition-colors hover:bg-black/5 disabled:opacity-40 disabled:hover:bg-transparent dark:border-white/10 dark:text-white/70 dark:hover:bg-white/10"
            >
              Previous
            </button>
            <span className="font-mono text-xs uppercase tracking-[0.15em] text-[#8a877e] dark:text-white/35">
              Page {page} of {totalPages}
            </span>
            <button
              type="button"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page >= totalPages}
              className="rounded-full border border-black/10 px-4 py-2 text-sm font-medium text-[#393832] transition-colors hover:bg-black/5 disabled:opacity-40 disabled:hover:bg-transparent dark:border-white/10 dark:text-white/70 dark:hover:bg-white/10"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default InsightsList;
