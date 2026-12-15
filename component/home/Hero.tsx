import RollText from "@/component/ui/RollText";
import { serviceGroups } from "@/lib/navigation";
import Link from "next/link";
import { LuBrainCircuit, LuCodeXml, LuPackageSearch } from "react-icons/lu";
import HeroSpotlight from "./HeroSpotlight";

// Icons that pop into the headline, one per pillar: build, AI, source.
const headlineIcons = [
  {
    icon: LuCodeXml,
    className: "bg-white text-ink",
  },
  {
    icon: LuBrainCircuit,
    className:
      "bg-[linear-gradient(150deg,#fbb836_0%,#f7801f_55%,#f5671c_100%)] text-ink",
  },
  {
    icon: LuPackageSearch,
    className: "bg-[#2a2017] text-brand-soft",
  },
];

const services = serviceGroups.flatMap((group) => group.items);

const Hero = () => {
  return (
    <section className="relative isolate overflow-hidden bg-[#050302]">
      {/* Background: dot grid, faint glow at the top, a soft glowing hill rising into the page colour. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 [background-image:radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_65%_55%_at_50%_30%,#000_25%,transparent_100%)]" />
        <div className="absolute left-1/2 top-0 h-44 w-[min(36rem,80vw)] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(closest-side,#ffe2c4_0%,#f0a35f_35%,#e2620f_60%,transparent_100%)] opacity-35 blur-2xl" />
        <div className="absolute left-1/2 top-[calc(100%-20rem)] h-[60rem] w-[max(115vw,64rem)] -translate-x-1/2 rounded-[50%] bg-[#e2620f] opacity-50 blur-[80px]" />
        <div className="absolute left-1/2 top-[calc(100%-18rem)] h-[60rem] w-[max(110vw,60rem)] -translate-x-1/2 rounded-[50%] bg-[#f3c49a] opacity-70 blur-[48px]" />
        <div className="absolute left-1/2 top-[calc(100%-16rem)] h-[60rem] w-[max(108vw,58rem)] -translate-x-1/2 rounded-[50%] bg-home-paper blur-xl" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-home-paper" />
      </div>
      <HeroSpotlight />

      <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-32 px-5 pb-16 pt-32 sm:gap-44 sm:px-8 sm:pt-40 md:pt-44 lg:px-10">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-9 text-center sm:gap-12">
          <div className="flex flex-col items-center gap-6 md:gap-8">
            <p className="hero-reveal inline-flex items-center gap-2.5 rounded-full border border-transparent px-4 py-1.5 text-xs font-medium tracking-wide text-white/80 [background:linear-gradient(#140e09,#140e09)_padding-box,linear-gradient(90deg,rgba(255,255,255,0.08),rgba(247,128,31,0.65),rgba(255,255,255,0.08))_border-box]">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#72c92c] opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-[#72c92c]" />
              </span>
              Booking new projects
            </p>

            <h1
              className="hero-reveal text-balance text-[30px] font-medium leading-[1.2] tracking-[-0.03em] text-white sm:text-[42px] md:text-5xl lg:text-[58px] lg:leading-[1.14] xl:text-[64px]"
              style={{ animationDelay: "100ms" }}
            >
              <span className="inline-flex flex-wrap items-center justify-center">
                We Build, Grow
                <span aria-hidden="true" className="inline-flex px-2 sm:px-3.5">
                  <span className="inline-flex items-center -space-x-3">
                    {headlineIcons.map(({ icon: Icon, className }, index) => (
                      <span
                        key={index}
                        className={`hero-icon-pop grid aspect-square h-8 place-items-center rounded-full border-2 border-[#050302] shadow-[0_0_24px_-4px_rgba(247,128,31,0.4)] transition-transform duration-300 hover:-translate-y-1 sm:h-11 sm:border-4 md:h-[52px] ${className}`}
                        style={{ animationDelay: `${500 + index * 400}ms` }}
                      >
                        <Icon className="size-1/2" />
                      </span>
                    ))}
                  </span>
                </span>
                &amp; Source
              </span>{" "}
              <span className="block">
                <span className="text-shimmer">What&apos;s Next</span> for Your
                Business
              </span>
            </h1>

            <p
              className="hero-reveal max-w-[46rem] text-pretty text-base leading-[1.7] text-white/65 md:text-lg"
              style={{ animationDelay: "200ms" }}
            >
              QuiteSolution is one team for{" "}
              <span className="text-white">product design, web and mobile apps, AI and custom software</span>{" "}
              — plus the <span className="text-white">SEO, digital marketing and product sourcing</span>{" "}
              that turn them into a growing business. From first idea to launch and beyond.
            </p>
          </div>

          <div
            className="hero-reveal flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4"
            style={{ animationDelay: "300ms" }}
          >
            <Link
              href="/contact"
              className="roll-trigger inline-flex h-13 w-full items-center justify-center rounded-full bg-white px-9 text-sm font-bold uppercase tracking-[3px] text-ink shadow-[0_0_48px_-10px_rgba(251,184,54,0.5)] transition-[background-color,box-shadow] duration-300 hover:bg-brand-amber hover:shadow-[0_0_64px_-6px_rgba(251,184,54,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-[#050302] sm:h-16 sm:w-auto sm:text-base"
            >
              <RollText text="Start a project" />
            </Link>
            <Link
              href="/#expertise"
              className="roll-trigger inline-flex h-13 w-full items-center justify-center rounded-full border-2 border-white/25 bg-white/10 px-9 text-sm font-bold uppercase tracking-[3px] text-white backdrop-blur-md transition-colors hover:border-brand-amber/70 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-[#050302] sm:h-16 sm:w-auto sm:text-base"
            >
              <RollText text="Our services" />
            </Link>
          </div>
        </div>

        <div
          className="hero-reveal flex w-full flex-col items-center gap-7"
          style={{ animationDelay: "450ms" }}
        >
          <p className="flex items-center gap-4 px-5 text-center text-[15px] font-medium text-[#5d5b54]">
            <span aria-hidden="true" className="hidden h-px w-12 bg-gradient-to-r from-transparent to-brand sm:block" />
            Build, grow and source — everything your business needs, under one roof.
            <span aria-hidden="true" className="hidden h-px w-12 bg-gradient-to-l from-transparent to-brand sm:block" />
          </p>

          <div className="hero-marquee w-full max-w-[1100px] overflow-hidden">
            <ul className="hero-marquee-track">
              {[0, 1].map((copy) =>
                services.map((service) => (
                  <li
                    key={`${copy}-${service.title}`}
                    aria-hidden={copy === 1 ? true : undefined}
                    className="flex shrink-0 items-center gap-3 pl-6 text-lg font-semibold tracking-tight text-[#3f3c35] sm:pl-9 sm:text-xl"
                  >
                    <service.icon aria-hidden="true" className="size-6 text-brand-ink" />
                    {service.title}
                    <span aria-hidden="true" className="ml-3 text-sm text-brand/60 sm:ml-6">
                      ✦
                    </span>
                  </li>
                )),
              )}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
