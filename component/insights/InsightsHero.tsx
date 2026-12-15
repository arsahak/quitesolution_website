import { LuBookOpen } from "react-icons/lu";

const InsightsHero = () => {
  return (
    <section
      aria-labelledby="insights-page-heading"
      className="relative isolate overflow-hidden bg-[#050302] pb-24 pt-32 text-white sm:pb-28"
    >
      {/* Same backdrop as the About hero: dot grid, top glow and a soft horizon into the page colour. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 [background-image:radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_65%_60%_at_50%_35%,#000_25%,transparent_100%)]" />
        <div className="absolute left-1/2 top-0 h-44 w-[min(36rem,80vw)] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(closest-side,#ffe2c4_0%,#f0a35f_35%,#e2620f_60%,transparent_100%)] opacity-35 blur-2xl" />
        <div className="absolute left-1/2 top-[calc(100%-5rem)] h-[60rem] w-[max(220vw,72rem)] -translate-x-1/2 rounded-[50%] bg-[#e2620f] opacity-50 blur-[80px]" />
        <div className="absolute left-1/2 top-[calc(100%-3.5rem)] h-[60rem] w-[max(215vw,68rem)] -translate-x-1/2 rounded-[50%] bg-[#f3c49a] opacity-70 blur-[48px]" />
        <div className="absolute left-1/2 top-[calc(100%-2rem)] h-[60rem] w-[max(210vw,66rem)] -translate-x-1/2 rounded-[50%] bg-home-paper blur-xl" />
        <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-b from-transparent to-home-paper to-[calc(100%-4px)]" />
      </div>

      <div className="mx-auto flex w-full max-w-4xl flex-col items-center px-5 text-center sm:px-8">
        <p className="hero-reveal inline-flex items-center gap-2 rounded-full border border-transparent px-4 py-1.5 text-xs font-medium tracking-wide text-white/80 [background:linear-gradient(#140e09,#140e09)_padding-box,linear-gradient(90deg,rgba(255,255,255,0.08),rgba(247,128,31,0.65),rgba(255,255,255,0.08))_border-box]">
          <LuBookOpen aria-hidden="true" className="size-3.5 text-brand-amber" />
          Insights · Our blog
        </p>

        <h1
          id="insights-page-heading"
          className="hero-reveal mt-7 text-balance text-[34px] font-medium leading-[1.12] tracking-[-0.035em] sm:text-5xl lg:text-[62px]"
          style={{ animationDelay: "100ms" }}
        >
          Notes on building <span className="text-shimmer">what&apos;s next.</span>
        </h1>

        <p
          className="hero-reveal mt-6 max-w-2xl text-pretty text-base leading-[1.75] text-white/65 md:text-lg"
          style={{ animationDelay: "200ms" }}
        >
          Guides, lessons and ideas from our team on software, AI, design and growth.
        </p>
      </div>
    </section>
  );
};

export default InsightsHero;
