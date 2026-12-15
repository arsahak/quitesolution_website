import RollText from "@/component/ui/RollText";
import type { ServicePage } from "@/lib/services";
import Link from "next/link";
import { LuCheck, LuChevronRight } from "react-icons/lu";

const ServiceHero = ({ service }: { service: ServicePage }) => {
  const { hero } = service;

  return (
    <section
      aria-labelledby="service-heading"
      className="relative isolate overflow-hidden bg-[#050302] pb-24 pt-32 text-white sm:pb-28"
    >
      {/* Same backdrop as the other page heroes: dot grid, top glow and a soft horizon. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 [background-image:radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_65%_60%_at_50%_35%,#000_25%,transparent_100%)]" />
        <div className="absolute left-1/2 top-0 h-44 w-[min(36rem,80vw)] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(closest-side,#ffe2c4_0%,#f0a35f_35%,#e2620f_60%,transparent_100%)] opacity-35 blur-2xl" />
        <div className="absolute left-1/2 top-[calc(100%-5rem)] h-[60rem] w-[max(115vw,64rem)] -translate-x-1/2 rounded-[50%] bg-[#e2620f] opacity-50 blur-[80px]" />
        <div className="absolute left-1/2 top-[calc(100%-3.5rem)] h-[60rem] w-[max(110vw,60rem)] -translate-x-1/2 rounded-[50%] bg-[#f3c49a] opacity-70 blur-[48px]" />
        <div className="absolute left-1/2 top-[calc(100%-2rem)] h-[60rem] w-[max(108vw,58rem)] -translate-x-1/2 rounded-[50%] bg-home-paper blur-xl" />
        <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-b from-transparent to-home-paper to-[calc(100%-4px)]" />
      </div>

      <div className="mx-auto flex w-full max-w-5xl flex-col items-center px-5 text-center sm:px-8">
        <nav aria-label="Breadcrumb" className="hero-reveal">
          <ol className="inline-flex items-center gap-1.5 rounded-full border border-transparent px-4 py-1.5 text-xs font-medium tracking-wide text-white/60 [background:linear-gradient(#140e09,#140e09)_padding-box,linear-gradient(90deg,rgba(255,255,255,0.08),rgba(247,128,31,0.65),rgba(255,255,255,0.08))_border-box]">
            <li>
              <Link href="/#expertise" className="transition-colors hover:text-white">
                Services
              </Link>
            </li>
            <li aria-hidden="true">
              <LuChevronRight className="size-3" />
            </li>
            <li>{service.group}</li>
            <li aria-hidden="true">
              <LuChevronRight className="size-3" />
            </li>
            <li aria-current="page" className="text-white/85">
              {service.title}
            </li>
          </ol>
        </nav>

        <h1
          id="service-heading"
          className="hero-reveal mt-7 text-balance text-[34px] font-medium leading-[1.12] tracking-[-0.035em] sm:text-5xl lg:text-[62px]"
          style={{ animationDelay: "100ms" }}
        >
          {hero.title} <span className="text-shimmer">{hero.highlight}</span>
        </h1>

        <p
          className="hero-reveal mt-6 max-w-2xl text-pretty text-base leading-[1.75] text-white/65 md:text-lg"
          style={{ animationDelay: "200ms" }}
        >
          {hero.description}
        </p>

        <div
          className="hero-reveal mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4"
          style={{ animationDelay: "300ms" }}
        >
          <Link
            href="/contact"
            className="roll-trigger inline-flex h-13 w-full items-center justify-center rounded-full bg-white px-9 text-sm font-bold uppercase tracking-[3px] text-ink shadow-[0_0_48px_-10px_rgba(251,184,54,0.5)] transition-[background-color,box-shadow] duration-300 hover:bg-brand-amber hover:shadow-[0_0_64px_-6px_rgba(251,184,54,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-[#050302] sm:h-14 sm:w-auto"
          >
            <RollText text="Start a project" />
          </Link>
          <a
            href="#included"
            className="roll-trigger inline-flex h-13 w-full items-center justify-center rounded-full border-2 border-white/25 bg-white/10 px-9 text-sm font-bold uppercase tracking-[3px] text-white backdrop-blur-md transition-colors hover:border-brand-amber/70 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-[#050302] sm:h-14 sm:w-auto"
          >
            <RollText text="What's included" />
          </a>
        </div>

        <ul
          className="hero-reveal mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3"
          style={{ animationDelay: "400ms" }}
        >
          {hero.highlights.map((item) => (
            <li key={item} className="inline-flex items-center gap-2 text-sm font-medium text-white/75">
              <span className="grid size-5 place-items-center rounded-full bg-brand/20 text-brand-amber">
                <LuCheck aria-hidden="true" className="size-3" />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ServiceHero;
