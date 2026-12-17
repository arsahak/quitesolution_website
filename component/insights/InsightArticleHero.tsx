import Link from "next/link";
import type { ReactNode } from "react";
import { LuArrowLeft, LuBookOpen } from "react-icons/lu";

/**
 * Compact dark hero for a single insight, in the same style as the Insights and Contact page heroes:
 * dot grid, top glow and a soft horizon into the page colour. Just the category, title and one
 * meta line (back link, date, read time); the summary sits in the article body.
 */
const InsightArticleHero = ({
  category,
  title,
  meta,
}: {
  category: string;
  title: ReactNode;
  meta?: ReactNode;
}) => (
  <section className="relative isolate overflow-hidden bg-[#050302] pb-16 pt-28 text-white sm:pb-20 sm:pt-32">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-0 [background-image:radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_65%_60%_at_50%_35%,#000_25%,transparent_100%)]" />
      <div className="absolute left-1/2 top-0 h-44 w-[min(36rem,80vw)] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(closest-side,#ffe2c4_0%,#f0a35f_35%,#e2620f_60%,transparent_100%)] opacity-35 blur-2xl" />
      <div className="absolute left-1/2 top-[calc(100%-5rem)] h-[60rem] w-[max(220vw,72rem)] -translate-x-1/2 rounded-[50%] bg-[#e2620f] opacity-50 blur-[80px]" />
      <div className="absolute left-1/2 top-[calc(100%-3.5rem)] h-[60rem] w-[max(215vw,68rem)] -translate-x-1/2 rounded-[50%] bg-[#f3c49a] opacity-70 blur-[48px]" />
      <div className="absolute left-1/2 top-[calc(100%-2rem)] h-[60rem] w-[max(210vw,66rem)] -translate-x-1/2 rounded-[50%] bg-background blur-xl" />
      <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-b from-transparent to-background to-[calc(100%-4px)]" />
    </div>

    <div className="mx-auto flex w-full max-w-4xl flex-col items-center px-5 text-center sm:px-8">
      <p className="hero-reveal inline-flex max-w-full items-center gap-2 rounded-full border border-transparent px-4 py-1.5 text-xs font-medium tracking-wide text-white/80 [background:linear-gradient(#140e09,#140e09)_padding-box,linear-gradient(90deg,rgba(255,255,255,0.08),rgba(247,128,31,0.65),rgba(255,255,255,0.08))_border-box]">
        <LuBookOpen aria-hidden="true" className="size-3.5 shrink-0 text-brand-amber" />
        <span className="truncate">{category}</span>
      </p>

      <h1
        className="hero-reveal mt-5 text-balance text-[26px] font-medium leading-[1.2] tracking-[-0.03em] sm:text-[34px] lg:text-[42px]"
        style={{ animationDelay: "100ms" }}
      >
        {title}
      </h1>

      <div
        className="hero-reveal mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-white/60"
        style={{ animationDelay: "200ms" }}
      >
        <Link
          href="/insights"
          className="group inline-flex items-center gap-1.5 rounded-full font-medium text-white/80 transition-colors hover:text-brand-amber focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
        >
          <LuArrowLeft
            aria-hidden="true"
            className="size-4 transition-transform duration-300 group-hover:-translate-x-1"
          />
          All insights
        </Link>
        {meta && <span aria-hidden="true" className="h-4 w-px bg-white/20" />}
        {meta}
      </div>
    </div>
  </section>
);

export default InsightArticleHero;
