import CountUp from "@/component/ui/CountUp";
import RollText from "@/component/ui/RollText";
import { siteConfig } from "@/lib/site";
import Link from "next/link";
import { LuMapPin } from "react-icons/lu";

// Company figures: update these as the business grows.
const facts = [
  { value: 5, suffix: "+", label: "Years of experience" },
  { value: 100, suffix: "+", label: "Clients served" },
  { value: 8, suffix: "+", label: "Own products" },
  { value: 15, suffix: "+", label: "Core team" },
];

const AboutHero = () => {
  return (
    <section
      aria-labelledby="about-page-heading"
      className="relative isolate overflow-hidden bg-[#050302] pb-8 pt-32 text-white sm:pb-16 sm:pt-40 md:pt-44"
    >
      {/* Background: dot grid, a faint glow at the top, and a soft horizon into the page colour.
          The horizon sits lower on phones, matching the smaller bottom padding. It is
          about twice the screen width so its edges stay warm instead of dark at the sides. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 [background-image:radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_65%_60%_at_50%_35%,#000_25%,transparent_100%)]" />
        <div className="absolute left-1/2 top-0 h-44 w-[min(36rem,80vw)] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(closest-side,#ffe2c4_0%,#f0a35f_35%,#e2620f_60%,transparent_100%)] opacity-35 blur-2xl" />
        <div className="absolute left-1/2 top-[calc(100%-3rem)] h-[60rem] sm:top-[calc(100%-5rem)] w-[max(220vw,72rem)] -translate-x-1/2 rounded-[50%] bg-[#e2620f] opacity-50 blur-[80px]" />
        <div className="absolute left-1/2 top-[calc(100%-1.5rem)] h-[60rem] sm:top-[calc(100%-3.5rem)] w-[max(215vw,68rem)] -translate-x-1/2 rounded-[50%] bg-[#f3c49a] opacity-70 blur-[48px]" />
        <div className="absolute left-1/2 top-[calc(100%-1rem)] h-[60rem] sm:top-[calc(100%-2rem)] w-[max(210vw,66rem)] -translate-x-1/2 rounded-[50%] bg-home-paper blur-xl" />
        <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-b from-transparent to-home-paper to-[calc(100%-4px)]" />
      </div>

      <div className="mx-auto flex w-full max-w-5xl flex-col items-center px-5 text-center sm:px-8">
        <p className="hero-reveal inline-flex items-center gap-2 rounded-full border border-transparent px-4 py-1.5 text-xs font-medium tracking-wide text-white/80 [background:linear-gradient(#140e09,#140e09)_padding-box,linear-gradient(90deg,rgba(255,255,255,0.08),rgba(247,128,31,0.65),rgba(255,255,255,0.08))_border-box]">
          <LuMapPin aria-hidden="true" className="size-3.5 text-brand-amber" />
          About us · {siteConfig.location}
        </p>

        <h1
          id="about-page-heading"
          className="hero-reveal mt-7 text-balance text-[34px] font-medium leading-[1.12] tracking-[-0.035em] sm:text-5xl lg:text-[62px]"
          style={{ animationDelay: "100ms" }}
        >
          One team to build, grow and source{" "}
          <span className="text-shimmer">what&apos;s next</span> for your business.
        </h1>

        <p
          className="hero-reveal mt-6 max-w-2xl text-pretty text-base leading-[1.75] text-white/65 md:text-lg"
          style={{ animationDelay: "200ms" }}
        >
          {siteConfig.name} is a Dhaka-based team of{" "}
          <span className="text-white">designers, engineers and marketers</span>. We help startups
          and growing businesses turn ideas into products people use — and then help those
          products find their market.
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
          <Link
            href="#team"
            className="roll-trigger inline-flex h-13 w-full items-center justify-center rounded-full border-2 border-white/25 bg-white/10 px-9 text-sm font-bold uppercase tracking-[3px] text-white backdrop-blur-md transition-colors hover:border-brand-amber/70 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-[#050302] sm:h-14 sm:w-auto"
          >
            <RollText text="Meet the team" />
          </Link>
        </div>

        <dl
          className="hero-reveal mt-14 grid w-full grid-cols-2 overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04] backdrop-blur-md sm:grid-cols-4"
          style={{ animationDelay: "400ms" }}
        >
          {facts.map((fact, index) => (
            <div
              key={fact.label}
              className={`flex flex-col-reverse gap-1 px-5 py-6 sm:py-7 ${
                index % 2 === 1 ? "border-l border-white/10" : ""
              } ${index > 1 ? "border-t border-white/10 sm:border-t-0" : ""} ${
                index === 2 ? "sm:border-l" : ""
              }`}
            >
              <dt className="text-xs font-medium uppercase tracking-[0.14em] text-white/55">
                {fact.label}
              </dt>
              <dd className="text-4xl font-medium tracking-[-0.04em] text-white sm:text-5xl">
                <CountUp value={fact.value} suffix={fact.suffix} delay={500 + index * 120} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default AboutHero;
