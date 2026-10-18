"use client";

import {
  listCategoriesAction,
  listPortfoliosAction,
  type Portfolio,
  type PortfolioCategory,
  type PortfolioCategoryRef,
} from "@/app/actions/portfolio";
import PortfolioCard from "@/component/work/PortfolioCard";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BsArrowLeft, BsArrowRight, BsArrowUpRight } from "react-icons/bs";
import { FaAward } from "react-icons/fa6";
import { LuFolderOpen, LuImageOff, LuRefreshCw } from "react-icons/lu";

const PROJECT_LIMIT = 6;

const featuredCategoryName = (portfolio: Portfolio) => {
  const category = portfolio.category.find(
    (item): item is PortfolioCategoryRef => typeof item !== "string",
  );
  return category?.name || "Featured";
};

const formatProjectDate = (value?: string) => {
  if (!value) return "Recent";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Recent";

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const FeaturedPortfolioCard = ({ portfolio }: { portfolio: Portfolio }) => (
  <Link
    href={`/work/${portfolio.slug}`}
    className="group relative flex h-full min-h-[22rem] overflow-hidden rounded-[2rem] bg-ink text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
  >
    {portfolio.featureImage ? (
      <Image
        src={portfolio.featureImage}
        alt={portfolio.title}
        fill
        sizes="(max-width: 1024px) 100vw, 60vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
    ) : (
      <div className="absolute inset-0 flex items-center justify-center bg-[#271e13] text-white/25">
        <LuImageOff aria-hidden="true" className="size-10" />
      </div>
    )}

    <div
      aria-hidden="true"
      className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/5"
    />

    <div className="absolute inset-x-0 bottom-0 z-10 p-6 sm:p-8">
      <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-white/65">
        <span className="rounded-full bg-brand-amber px-3 py-1.5 font-semibold text-ink">
          {featuredCategoryName(portfolio)}
        </span>
        <span>{formatProjectDate(portfolio.createdAt)}</span>
      </div>
      <h3 className="text-[clamp(1.5rem,2.6vw,2rem)] font-semibold leading-[1.08] tracking-[-0.045em]">
        {portfolio.title}
      </h3>
    </div>

    <span className="absolute right-5 top-5 z-10 grid size-11 place-items-center rounded-full border border-white/25 bg-black/20 backdrop-blur-md transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:bg-brand-amber group-hover:text-ink">
      <BsArrowUpRight aria-hidden="true" className="size-5" />
    </span>
  </Link>
);

const OverlayPortfolioCard = ({ portfolio }: { portfolio: Portfolio }) => (
  <Link
    href={`/work/${portfolio.slug}`}
    className="group relative flex aspect-video w-full flex-col justify-end overflow-hidden rounded-xl bg-ink text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
  >
    {portfolio.featureImage ? (
      <Image
        src={portfolio.featureImage}
        alt={portfolio.title}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
      />
    ) : (
      <div className="absolute inset-0 flex items-center justify-center bg-[#271e13] text-white/25">
        <LuImageOff aria-hidden="true" className="size-8" />
      </div>
    )}

    <div
      aria-hidden="true"
      className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/0"
    />

    {portfolio.isBestProject && (
      <span
        title="Best Project"
        aria-label="Best Project"
        className="absolute right-3 top-3 z-10 text-[#f5b700] drop-shadow-[0_1px_3px_rgba(0,0,0,0.4)]"
      >
        <FaAward size={20} />
      </span>
    )}

    <div className="relative z-10 p-5">
      <h3 className="text-lg font-semibold leading-snug tracking-[-0.02em] transition-colors group-hover:text-brand-amber">
        {portfolio.title}
      </h3>
    </div>

    <span className="pointer-events-none absolute bottom-4 right-4 z-10 grid size-9 place-items-center rounded-full bg-white text-ink opacity-0 shadow-lg transition-all duration-300 group-hover:opacity-100">
      <BsArrowUpRight size={16} />
    </span>
  </Link>
);

const Work = () => {
  const [categories, setCategories] = useState<PortfolioCategory[]>([]);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [portfolios, setPortfolios] = useState<Portfolio[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const loadCategories = async () => {
      try {
        const result = await listCategoriesAction();
        if (!cancelled && result.ok && result.data) {
          setCategories(
            result.data.filter((category) => category.productCount > 0),
          );
        }
      } catch {
        // Projects remain browsable through the All projects filter.
      }
    };

    void loadCategories();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    const loadProjects = async () => {
      setLoading(true);
      setError(false);

      try {
        const result = await listPortfoliosAction({
          page: 1,
          limit: PROJECT_LIMIT,
          visibility: "published",
          category: activeCategory || undefined,
          sort: "newest",
        });
        if (cancelled) return;

        if (result.ok && result.data) {
          setPortfolios(result.data.portfolios);
          setTotal(result.data.total);
        } else {
          setError(true);
        }
      } catch {
        if (!cancelled) setError(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void loadProjects();
    return () => {
      cancelled = true;
    };
  }, [activeCategory, retry]);

  const selectCategory = (category: string | null) => {
    if (category === activeCategory) return;
    setLoading(true);
    setActiveCategory(category);
  };

  const filters = [
    { id: null, name: "All projects" },
    ...categories.map((category) => ({
      id: category._id,
      name: category.name,
    })),
  ];

  const bestIndex = portfolios.findIndex((portfolio) => portfolio.isBestProject);
  const orderedPortfolios =
    bestIndex > 0
      ? [
          portfolios[bestIndex],
          ...portfolios.filter((_, index) => index !== bestIndex),
        ]
      : portfolios;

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
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-b border-black/8 bg-[#f7f5ef] py-20 transition-colors dark:border-white/10 dark:bg-ink sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-8 flex items-center gap-4">
          <p className="shrink-0 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-brand-ink dark:text-brand-amber">
            03 / Ideas put into practice
          </p>
          <span
            aria-hidden="true"
            className="h-px flex-1 bg-black/10 dark:bg-white/10"
          />
        </div>

        <div className="grid items-end gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <h2
            id="work-heading"
            className="text-[clamp(2.8rem,6.5vw,5.5rem)] font-semibold leading-none tracking-[-0.065em] text-ink dark:text-[#f5f3ed]"
          >
            Selected work
            <span className="text-brand-ink dark:text-brand-soft">.</span>
          </h2>
          <p className="max-w-xl text-base leading-7 text-[#66635b] dark:text-white/65">
            A closer look at what we build. Explore the projects, the thinking
            behind them, and the technologies that bring each idea to life.
          </p>
        </div>

        <div className="relative mt-10 border-y border-black/10 py-5 dark:border-white/10 lg:mt-12">
          <div
            ref={scrollerRef}
            aria-label="Filter projects by category"
            role="group"
            className="flex items-center gap-2 overflow-x-auto scroll-smooth scrollbar-none [-ms-overflow-style:none]"
          >
            {filters.map((filter) => (
              <button
                key={filter.id ?? "all"}
                type="button"
                aria-pressed={activeCategory === filter.id}
                aria-controls="home-projects"
                onClick={() => selectCategory(filter.id)}
                className={`min-h-11 shrink-0 rounded-full px-5 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                  activeCategory === filter.id
                    ? "bg-ink text-white dark:bg-[#f5f3ed] dark:text-ink"
                    : "text-[#66635b] hover:bg-black/5 hover:text-ink dark:text-white/60 dark:hover:bg-white/10 dark:hover:text-white"
                }`}
              >
                {filter.name}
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

        <div id="home-projects" aria-busy={loading} className="mt-8 sm:mt-10">
          {loading ? (
            <div role="status">
              <span className="sr-only">Loading projects…</span>
              <div
                aria-hidden="true"
                className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
              >
                {Array.from({ length: PROJECT_LIMIT }, (_, index) => (
                  <div
                    key={index}
                    className={`flex flex-col overflow-hidden rounded-xl border border-black/8 bg-white/50 motion-safe:animate-pulse dark:border-white/10 dark:bg-white/[0.03] ${
                      index === 0 ? "sm:col-span-2 lg:row-span-2" : ""
                    }`}
                  >
                    <div className="aspect-video bg-black/5 dark:bg-white/5" />
                    <div className="flex-1 space-y-3 p-5">
                      <div className="h-5 w-3/4 rounded bg-black/5 dark:bg-white/5" />
                      <div className="h-3 w-full rounded bg-black/5 dark:bg-white/5" />
                      <div className="h-3 w-2/3 rounded bg-black/5 dark:bg-white/5" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : error ? (
            <div
              role="alert"
              className="rounded-2xl border border-dashed border-black/15 px-5 py-14 text-center dark:border-white/15"
            >
              <p className="text-base font-medium text-[#393832] dark:text-white/85">
                Projects couldn&apos;t be loaded.
              </p>
              <p className="mt-2 text-sm text-[#77746b] dark:text-white/60">
                Please try again in a moment.
              </p>
              <button
                type="button"
                onClick={() => {
                  setLoading(true);
                  setRetry((value) => value + 1);
                }}
                className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-black/15 px-5 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:border-white/20 dark:text-white/85 dark:hover:text-brand-soft"
              >
                <LuRefreshCw aria-hidden="true" className="size-4" />
                Try again
              </button>
            </div>
          ) : portfolios.length === 0 ? (
            <div
              role="status"
              className="rounded-2xl border border-dashed border-black/15 px-5 py-14 text-center dark:border-white/15"
            >
              <LuFolderOpen
                aria-hidden="true"
                className="mx-auto mb-4 size-8 text-brand-ink dark:text-brand-soft"
              />
              <p className="text-base font-medium text-[#393832] dark:text-white/85">
                {activeCategory
                  ? "No projects in this category yet."
                  : "New projects are on the way."}
              </p>
              <p className="mt-2 text-sm text-[#77746b] dark:text-white/60">
                {activeCategory
                  ? "Choose another category to explore more work."
                  : "Check back soon to see what we’ve been building."}
              </p>
            </div>
          ) : (
            <div
              className={`grid gap-6 ${portfolios.length === 1 ? "grid-cols-1" : portfolios.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`}
            >
              {orderedPortfolios.map((portfolio, index) => {
                const isFeatured = orderedPortfolios.length > 2 && index === 0;
                return (
                  <div
                    key={portfolio._id}
                    className={
                      isFeatured
                        ? "sm:col-span-2 lg:row-span-2 [&>a]:h-full"
                        : undefined
                    }
                  >
                    {isFeatured ? (
                      <FeaturedPortfolioCard portfolio={portfolio} />
                    ) : orderedPortfolios.length === 1 ? (
                      <PortfolioCard portfolio={portfolio} showcase />
                    ) : (
                      <OverlayPortfolioCard portfolio={portfolio} />
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="mt-9 flex flex-col gap-5 border-t border-black/10 pt-6 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between">
          <p
            aria-live="polite"
            aria-atomic="true"
            className="text-sm text-[#77746b] dark:text-white/55"
          >
            {!loading && !error && portfolios.length > 0
              ? `Showing ${portfolios.length} of ${total} ${activeCategory ? "projects in this category" : "projects"}`
              : "Explore the full project collection."}
          </p>
          <Link
            href="/work"
            className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-ink px-6 text-sm font-semibold text-white transition-colors hover:bg-brand hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand dark:bg-[#f5f3ed] dark:text-ink dark:hover:bg-brand-amber"
          >
            View all projects
            <BsArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Work;
