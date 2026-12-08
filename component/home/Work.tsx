"use client";

import {
  listCategoriesAction,
  listPortfoliosAction,
  type Portfolio,
  type PortfolioCategory,
  type PortfolioCategoryRef,
} from "@/app/actions/portfolio";
import Reveal from "@/component/ui/Reveal";
import RollLink from "@/component/ui/RollLink";
import SectionHeader from "@/component/ui/SectionHeader";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BsArrowLeft, BsArrowRight } from "react-icons/bs";
import { FaAward } from "react-icons/fa6";
import { LuArrowUpRight, LuFolderOpen, LuImageOff, LuRefreshCw } from "react-icons/lu";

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

const ProjectCard = ({
  portfolio,
  featured = false,
}: {
  portfolio: Portfolio;
  featured?: boolean;
}) => (
  <Link
    href={`/work/${portfolio.slug}`}
    className="group flex h-full flex-col rounded-[28px] border border-black/[0.08] bg-white p-2.5 transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_28px_60px_-30px_rgba(17,13,7,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
  >
    <div
      className={`relative overflow-hidden rounded-[20px] bg-home-tint ${
        featured ? "aspect-[16/10] lg:aspect-auto lg:min-h-[22rem] lg:flex-1" : "aspect-[16/10]"
      }`}
    >
      {portfolio.featureImage ? (
        <Image
          src={portfolio.featureImage}
          alt={portfolio.title}
          fill
          sizes={featured ? "(max-width: 1024px) 100vw, 66vw" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center text-brand-ink/40">
          <LuImageOff aria-hidden="true" className="size-9" />
        </div>
      )}

      {portfolio.isBestProject && (
        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-ink/85 px-3 py-1.5 text-xs font-semibold text-brand-amber backdrop-blur-md">
          <FaAward aria-hidden="true" className="size-3.5" />
          Best project
        </span>
      )}
    </div>

    <div className="flex items-start justify-between gap-4 px-3 pb-3 pt-5 sm:px-4 sm:pb-4">
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-ink">
          {featuredCategoryName(portfolio)}
          <span className="text-[#9a978e]"> · {formatProjectDate(portfolio.createdAt)}</span>
        </p>
        <h3
          className={`mt-2 font-medium leading-snug tracking-[-0.02em] text-ink ${
            featured ? "text-2xl sm:text-[28px]" : "text-xl"
          }`}
        >
          {portfolio.title}
        </h3>
      </div>
      <span className="grid size-11 shrink-0 place-items-center rounded-full border-2 border-brand/15 text-brand-ink transition-colors duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-ink">
        <span aria-hidden="true" className="relative block size-[18px] overflow-hidden">
          <LuArrowUpRight className="absolute inset-0 size-full transition-transform duration-300 group-hover:-translate-y-5 group-hover:translate-x-5" />
          <LuArrowUpRight className="absolute inset-0 size-full -translate-x-5 translate-y-5 transition-transform duration-300 group-hover:translate-x-0 group-hover:translate-y-0" />
        </span>
      </span>
    </div>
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
      className="bg-background py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeader
            id="work-heading"
            eyebrow="Our work"
            title={
              <>
                Real projects for real businesses —{" "}
                <span className="text-[#9a978e]">built to last and built to grow.</span>
              </>
            }
            description="A closer look at what we build: the products, the thinking behind them and the technology that brings each idea to life."
            action={<RollLink href="/work" text="View all projects" />}
          />
        </Reveal>

        <div className="relative mt-12 sm:mt-14">
          <div
            ref={scrollerRef}
            aria-label="Filter projects by category"
            role="group"
            className="flex items-center gap-2 overflow-x-auto scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none]"
          >
            {filters.map((filter) => (
              <button
                key={filter.id ?? "all"}
                type="button"
                aria-pressed={activeCategory === filter.id}
                aria-controls="home-projects"
                onClick={() => selectCategory(filter.id)}
                className={`min-h-11 shrink-0 cursor-pointer rounded-full border px-5 py-2 text-[15px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                  activeCategory === filter.id
                    ? "border-ink bg-ink text-white"
                    : "border-black/10 bg-white text-[#3b3933] hover:border-brand/50 hover:text-ink"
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
                className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-linear-to-r from-background to-transparent"
              />
              <button
                type="button"
                onClick={() => scrollFiltersBy(-1)}
                aria-label="Scroll categories left"
                className="absolute left-0 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-ink text-white transition-colors hover:bg-brand hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                <BsArrowLeft aria-hidden="true" className="size-4" />
              </button>
            </>
          )}

          {canScrollRight && (
            <>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-linear-to-l from-background to-transparent"
              />
              <button
                type="button"
                onClick={() => scrollFiltersBy(1)}
                aria-label="Scroll categories right"
                className="absolute right-0 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-ink text-white transition-colors hover:bg-brand hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                <BsArrowRight aria-hidden="true" className="size-4" />
              </button>
            </>
          )}
        </div>

        <div id="home-projects" aria-busy={loading} className="mt-8">
          {loading ? (
            <div role="status">
              <span className="sr-only">Loading projects…</span>
              <div aria-hidden="true" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: PROJECT_LIMIT }, (_, index) => (
                  <div
                    key={index}
                    className={`flex flex-col rounded-[28px] border border-black/[0.08] bg-white p-2.5 motion-safe:animate-pulse ${
                      index === 0 ? "sm:col-span-2 lg:row-span-2" : ""
                    }`}
                  >
                    <div className={`rounded-[20px] bg-home-tint ${index === 0 ? "aspect-[16/10] lg:flex-1" : "aspect-[16/10]"}`} />
                    <div className="space-y-3 px-4 pb-4 pt-5">
                      <div className="h-3 w-1/3 rounded-full bg-black/[0.06]" />
                      <div className="h-5 w-3/4 rounded-full bg-black/[0.06]" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : error ? (
            <div
              role="alert"
              className="rounded-[28px] border border-dashed border-black/15 bg-white px-5 py-16 text-center"
            >
              <p className="text-lg font-medium text-ink">Projects couldn&apos;t be loaded.</p>
              <p className="mt-2 text-[15px] text-[#77746b]">Please try again in a moment.</p>
              <button
                type="button"
                onClick={() => {
                  setLoading(true);
                  setRetry((value) => value + 1);
                }}
                className="mt-6 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-black/15 px-5 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                <LuRefreshCw aria-hidden="true" className="size-4" />
                Try again
              </button>
            </div>
          ) : portfolios.length === 0 ? (
            <div
              role="status"
              className="rounded-[28px] border border-dashed border-black/15 bg-white px-5 py-16 text-center"
            >
              <span className="mx-auto mb-5 grid size-12 place-items-center rounded-2xl bg-home-tint text-brand-ink">
                <LuFolderOpen aria-hidden="true" className="size-5" />
              </span>
              <p className="text-lg font-medium text-ink">
                {activeCategory ? "No projects in this category yet." : "New projects are on the way."}
              </p>
              <p className="mt-2 text-[15px] text-[#77746b]">
                {activeCategory
                  ? "Choose another category to explore more work."
                  : "Check back soon to see what we’ve been building."}
              </p>
            </div>
          ) : (
            <div
              className={`grid gap-4 ${
                portfolios.length === 1
                  ? "grid-cols-1"
                  : portfolios.length === 2
                    ? "sm:grid-cols-2"
                    : "sm:grid-cols-2 lg:grid-cols-3"
              }`}
            >
              {orderedPortfolios.map((portfolio, index) => {
                const isFeatured = orderedPortfolios.length > 2 && index === 0;
                return (
                  <Reveal
                    key={portfolio._id}
                    delay={(index % 3) * 80}
                    className={isFeatured ? "sm:col-span-2 lg:row-span-2" : undefined}
                  >
                    <ProjectCard
                      portfolio={portfolio}
                      featured={isFeatured || orderedPortfolios.length === 1}
                    />
                  </Reveal>
                );
              })}
            </div>
          )}
        </div>

        <p
          aria-live="polite"
          aria-atomic="true"
          className="mt-8 text-center text-sm text-[#77746b]"
        >
          {!loading && !error && portfolios.length > 0
            ? `Showing ${portfolios.length} of ${total} ${activeCategory ? "projects in this category" : "projects"}`
            : ""}
        </p>
      </div>
    </section>
  );
};

export default Work;
