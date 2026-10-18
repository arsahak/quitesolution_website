"use client";

import {
  listInsightsAction,
  type Insight,
  type InsightCategoryRef,
} from "@/app/actions/insights";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  LuArrowUpRight,
  LuBookOpen,
  LuImageOff,
  LuRefreshCw,
} from "react-icons/lu";

const INSIGHT_LIMIT = 4;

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

const ImageFallback = ({ compact = false }: { compact?: boolean }) => (
  <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#dedad0] text-[#77746b] dark:bg-white/[0.055] dark:text-white/30">
    <div
      aria-hidden="true"
      className="absolute -right-10 -top-12 size-36 rounded-full border-[2rem] border-brand/15"
    />
    <div
      aria-hidden="true"
      className="absolute -bottom-10 -left-8 size-28 rounded-full bg-brand-amber/30 blur-2xl"
    />
    <LuImageOff aria-hidden="true" className={compact ? "size-5" : "size-8"} />
  </div>
);

const FeaturedInsight = ({ insight }: { insight: Insight }) => (
  <Link
    href={`/insights/${insight.slug}`}
    className="group relative flex min-h-[34rem] overflow-hidden rounded-[2rem] bg-ink text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand lg:min-h-[39rem]"
  >
    {insight.featureImage ? (
      <Image
        src={insight.featureImage}
        alt={insight.title}
        fill
        sizes="(max-width: 1024px) 100vw, 58vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
    ) : (
      <ImageFallback />
    )}

    <div
      aria-hidden="true"
      className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/5"
    />
    <div className="absolute inset-x-0 bottom-0 z-10 p-6 sm:p-8 lg:p-10">
      <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-white/65">
        <span className="rounded-full bg-brand-amber px-3 py-1.5 font-semibold text-ink">
          {categoryName(insight)}
        </span>
        <span>{formatDate(insight.createdAt)}</span>
      </div>
      <h3 className="mt-5 max-w-3xl text-[clamp(1.9rem,4vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.055em]">
        {insight.title}
      </h3>
      {insight.shortDescription && (
        <p className="mt-4 max-w-2xl line-clamp-2 text-sm leading-6 text-white/65 sm:text-base sm:leading-7">
          {insight.shortDescription}
        </p>
      )}
    </div>

    <span className="absolute right-5 top-5 z-10 grid size-12 place-items-center rounded-full border border-white/25 bg-black/20 backdrop-blur-md transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:bg-brand-amber group-hover:text-ink sm:right-7 sm:top-7">
      <LuArrowUpRight aria-hidden="true" className="size-5" />
    </span>
  </Link>
);

const CompactInsight = ({ insight, index }: { insight: Insight; index: number }) => (
  <Link
    href={`/insights/${insight.slug}`}
    className="group grid min-h-40 grid-cols-[7.5rem_1fr] overflow-hidden rounded-[1.5rem] border border-black/10 bg-white/55 transition duration-300 hover:-translate-y-1 hover:border-brand/35 hover:shadow-[0_20px_45px_-34px_rgba(17,13,7,0.55)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand dark:border-white/10 dark:bg-white/[0.035] dark:hover:border-brand-soft/45 sm:grid-cols-[10rem_1fr] lg:grid-cols-[9rem_1fr]"
  >
    <div className="relative min-h-full overflow-hidden">
      {insight.featureImage ? (
        <Image
          src={insight.featureImage}
          alt={insight.title}
          fill
          sizes="(max-width: 640px) 30vw, (max-width: 1024px) 25vw, 12vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.06]"
        />
      ) : (
        <ImageFallback compact />
      )}
      <span className="absolute left-3 top-3 grid size-7 place-items-center rounded-full bg-ink/75 font-mono text-[9px] text-white backdrop-blur-sm dark:bg-[#f5f3ed]/85 dark:text-ink">
        0{index + 2}
      </span>
    </div>

    <div className="flex min-w-0 flex-col p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3 font-mono text-[9px] uppercase tracking-[0.13em] text-[#77746b] dark:text-white/40">
        <span className="truncate text-brand-ink dark:text-brand-amber">
          {categoryName(insight)}
        </span>
        <LuArrowUpRight
          aria-hidden="true"
          className="size-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </div>
      <h3 className="mt-3 line-clamp-3 text-base font-semibold leading-snug tracking-[-0.025em] text-ink transition-colors group-hover:text-brand-ink dark:text-[#f5f3ed] sm:text-lg">
        {insight.title}
      </h3>
      <p className="mt-auto pt-3 text-xs text-[#8a877e] dark:text-white/35">
        {formatDate(insight.createdAt)}
      </p>
    </div>
  </Link>
);

const InsightsSkeleton = () => (
  <div role="status" className="grid gap-4 lg:grid-cols-[1.35fr_0.65fr]">
    <span className="sr-only">Loading insights…</span>
    <div className="min-h-[34rem] animate-pulse rounded-[2rem] bg-black/5 dark:bg-white/5 lg:min-h-[39rem]" />
    <div className="grid gap-4">
      {Array.from({ length: 3 }, (_, index) => (
        <div
          key={index}
          className="grid min-h-40 animate-pulse grid-cols-[7.5rem_1fr] overflow-hidden rounded-[1.5rem] border border-black/5 dark:border-white/5 sm:grid-cols-[10rem_1fr] lg:grid-cols-[9rem_1fr]"
        >
          <div className="bg-black/5 dark:bg-white/5" />
          <div className="space-y-3 p-5">
            <div className="h-2.5 w-20 rounded bg-black/5 dark:bg-white/5" />
            <div className="h-5 w-full rounded bg-black/5 dark:bg-white/5" />
            <div className="h-5 w-3/4 rounded bg-black/5 dark:bg-white/5" />
          </div>
        </div>
      ))}
    </div>
  </div>
);

const Insights = () => {
  const [insights, setInsights] = useState<Insight[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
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
          setInsights(result.data.insights);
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

  const featuredInsight = insights[0];
  const supportingInsights = insights.slice(1);

  return (
    <section
      id="insights"
      aria-labelledby="insights-heading"
      className="relative overflow-hidden border-b border-black/8 bg-home-paper py-20 transition-colors dark:border-white/10 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-28 size-80 rounded-full bg-brand/[0.055] blur-3xl dark:bg-brand/10"
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-8 flex items-center gap-4">
          <p className="shrink-0 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-brand-ink dark:text-brand-amber">
            06 / Notes from the studio
          </p>
          <span aria-hidden="true" className="h-px flex-1 bg-black/10 dark:bg-white/10" />
        </div>

        <div className="grid items-end gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <h2
            id="insights-heading"
            className="text-[clamp(2.8rem,6.5vw,5.5rem)] font-semibold leading-none tracking-[-0.065em] text-ink dark:text-[#f5f3ed]"
          >
            Thinking in public<span className="text-brand-ink dark:text-brand-soft">.</span>
          </h2>
          <p className="max-w-xl text-base leading-7 text-[#66635b] dark:text-white/65">
            Practical notes from our team on software, AI, architecture, and the
            lessons we learn turning complex ideas into useful products.
          </p>
        </div>

        <div aria-live="polite" aria-busy={loading} className="mt-12 lg:mt-16">
          {loading ? (
            <InsightsSkeleton />
          ) : error ? (
            <div role="alert" className="rounded-[2rem] border border-dashed border-black/15 px-5 py-16 text-center dark:border-white/15">
              <LuBookOpen aria-hidden="true" className="mx-auto size-9 text-brand-ink dark:text-brand-soft" />
              <p className="mt-5 text-base font-medium text-[#393832] dark:text-white/85">
                Insights couldn&apos;t be loaded.
              </p>
              <p className="mt-2 text-sm text-[#77746b] dark:text-white/55">
                Please try again in a moment.
              </p>
              <button
                type="button"
                onClick={() => setRetry((value) => value + 1)}
                className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-black/15 px-5 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:border-white/20 dark:text-white/85 dark:hover:text-brand-soft"
              >
                <LuRefreshCw aria-hidden="true" className="size-4" />
                Try again
              </button>
            </div>
          ) : insights.length === 0 ? (
            <div role="status" className="rounded-[2rem] border border-dashed border-black/15 px-5 py-16 text-center dark:border-white/15">
              <LuBookOpen aria-hidden="true" className="mx-auto size-9 text-brand-ink dark:text-brand-soft" />
              <p className="mt-5 text-base font-medium text-[#393832] dark:text-white/85">
                The first field note is on the way.
              </p>
              <p className="mt-2 text-sm text-[#77746b] dark:text-white/55">
                New ideas, experiments, and lessons will appear here soon.
              </p>
            </div>
          ) : (
            <div className={`grid gap-4 ${supportingInsights.length ? "lg:grid-cols-[1.35fr_0.65fr]" : ""}`}>
              <FeaturedInsight insight={featuredInsight} />
              {supportingInsights.length > 0 && (
                <div className="grid gap-4">
                  {supportingInsights.map((insight, index) => (
                    <CompactInsight key={insight._id} insight={insight} index={index} />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="mt-9 flex flex-col gap-5 border-t border-black/10 pt-6 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-sm leading-6 text-[#77746b] dark:text-white/55">
            Longer articles, technical breakdowns, and useful observations from
            real projects and ongoing experiments.
          </p>
          <Link
            href="/insights"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-3 rounded-full bg-ink px-6 text-sm font-semibold text-white transition-colors hover:bg-brand hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand dark:bg-[#f5f3ed] dark:text-ink dark:hover:bg-brand-amber"
          >
            View all insights
            <LuArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Insights;
