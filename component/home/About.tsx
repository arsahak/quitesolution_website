import logoLight from "@/public/assets/company-logo/quitesolition-logo-white.svg";
import Image from "next/image";
import Link from "next/link";
import {
  LuArrowUpRight,
  LuBrainCircuit,
  LuCompass,
  LuHandshake,
  LuLayers,
  LuMapPin,
  LuPenTool,
  LuRocket,
  LuShieldCheck,
} from "react-icons/lu";

const pillars = [
  { label: "Strategy & discovery", icon: LuCompass },
  { label: "Product design", icon: LuPenTool },
  { label: "AI & automation", icon: LuBrainCircuit },
  { label: "Launch & scale", icon: LuRocket },
];

const values = [
  {
    title: "Product thinking first",
    detail:
      "We start with users, goals, and constraints — then decide what to build.",
    icon: LuLayers,
  },
  {
    title: "Engineering you can build on",
    detail:
      "Clean architecture, tested code, and documentation that outlives the launch.",
    icon: LuShieldCheck,
  },
  {
    title: "A long-term partner",
    detail:
      "Transparent progress, clear communication, and support after go-live.",
    icon: LuHandshake,
  },
];

const About = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="overflow-hidden border-b border-black/8 bg-home-paper py-20 transition-colors dark:border-white/10 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-12 flex items-center gap-4 lg:mb-16">
          <p className="shrink-0 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-brand-ink">
            01 / The team behind the code
          </p>
          <span
            aria-hidden="true"
            className="h-px flex-1 bg-black/10 dark:bg-white/10"
          />
        </div>

        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16 xl:gap-20">
          <div className="mx-auto w-full max-w-[28rem] lg:pt-3">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute inset-0 rotate-[-3deg] rounded-[2rem] border border-brand/30 dark:border-brand-soft/25"
              />
              <div className="relative overflow-hidden rounded-[2rem] bg-ink p-6 text-white shadow-[0_30px_70px_-30px_rgba(17,13,7,0.55)] sm:p-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-brand/25 blur-3xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-25 [background-image:radial-gradient(rgba(255,255,255,0.15)_0.7px,transparent_0.7px)] [background-size:20px_20px] [mask-image:linear-gradient(to_bottom,black,transparent_70%)]"
                />

                <Image
                  src={logoLight}
                  alt="QuiteSolution"
                  className="relative h-auto w-full max-w-[17rem]"
                />

                <p className="relative mt-8 text-2xl font-semibold leading-tight tracking-[-0.04em]">
                  One studio for strategy, design, engineering, and AI.
                </p>

                <ul className="relative mt-7 grid grid-cols-2 gap-2.5">
                  {pillars.map(({ label, icon: Icon }) => (
                    <li
                      key={label}
                      className="flex min-h-24 flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.045] p-3.5"
                    >
                      <span className="grid size-8 place-items-center rounded-lg bg-brand text-ink">
                        <Icon aria-hidden="true" className="size-4" />
                      </span>
                      <span className="mt-3 text-xs font-semibold leading-4 text-white/85">
                        {label}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="mt-6 flex items-center gap-2 text-xs text-[#77746b] dark:text-white/55">
              <LuMapPin aria-hidden="true" className="size-3.5 text-brand-ink" />
              Based in Dhaka, Bangladesh · Working with clients worldwide
            </p>
          </div>

          <div className="min-w-0">
            <h2
              id="about-heading"
              className="text-[clamp(3.5rem,7vw,6rem)] font-semibold leading-none tracking-[-0.065em] text-ink dark:text-[#f5f3ed]"
            >
              About us
              <span className="text-brand">.</span>
            </h2>
            <p className="mt-5 max-w-xl text-xl font-medium leading-snug tracking-[-0.035em] text-[#393832] dark:text-white/85 sm:text-2xl">
              A software studio for ideas that need to ship — and keep growing.
            </p>

            <div className="mt-6 space-y-4 text-[15px] leading-7 text-[#66635b] dark:text-white/65 sm:text-base">
              <p>
                <strong className="font-semibold text-ink dark:text-[#f5f3ed]">
                  QuiteSolution
                </strong>{" "}
                is a product and engineering studio that helps startups and
                growing businesses turn complex ideas into production-ready
                software — SaaS platforms, AI-powered applications, and web and
                mobile apps.
              </p>
              <p>
                Our team works across the whole stack: interfaces in React and
                Next.js, APIs and backends in Node.js and Python, LLM and
                RAG-powered features, and cloud deployments on AWS and
                DigitalOcean — taking every feature from the first sketch
                through to launch.
              </p>
              <p>
                We work in small, visible steps. You get a clear plan, steady
                progress you can see, and software that stays reliable and easy
                to grow long after release.
              </p>
            </div>

            <ul className="mt-8 grid gap-4 sm:grid-cols-3">
              {values.map(({ title, detail, icon: Icon }) => (
                <li
                  key={title}
                  className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.035]"
                >
                  <Icon aria-hidden="true" className="size-5 text-brand-ink" />
                  <p className="mt-3 text-sm font-semibold text-ink dark:text-[#f5f3ed]">
                    {title}
                  </p>
                  <p className="mt-1.5 text-xs leading-5 text-[#77746b] dark:text-white/55">
                    {detail}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/#contact"
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-brand px-6 text-sm font-semibold text-ink transition-colors hover:bg-brand-amber focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
              >
                Start a project
                <LuArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
              <Link
                href="/#work"
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-black/20 px-6 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand dark:border-white/25 dark:text-[#f5f3ed] dark:hover:border-brand-soft dark:hover:text-brand-soft"
              >
                Explore our work
                <LuArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
