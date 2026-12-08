import Reveal from "@/component/ui/Reveal";
import RollLink from "@/component/ui/RollLink";
import SectionHeader from "@/component/ui/SectionHeader";
import { serviceGroups, type ServiceGroup } from "@/lib/navigation";
import type { IconType } from "react-icons";
import { FaAws } from "react-icons/fa";
import { LuArrowUpRight } from "react-icons/lu";
import {
  SiDjango,
  SiDocker,
  SiFastapi,
  SiFigma,
  SiFirebase,
  SiFlutter,
  SiGoogleads,
  SiHuggingface,
  SiKubernetes,
  SiLangchain,
  SiMeta,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiShopify,
  SiTailwindcss,
  SiTypescript,
  SiWordpress,
} from "react-icons/si";

const techStack: { label: string; icon: IconType }[] = [
  { label: "Next.js", icon: SiNextdotjs },
  { label: "React", icon: SiReact },
  { label: "TypeScript", icon: SiTypescript },
  { label: "Tailwind CSS", icon: SiTailwindcss },
  { label: "Node.js", icon: SiNodedotjs },
  { label: "Python", icon: SiPython },
  { label: "FastAPI", icon: SiFastapi },
  { label: "Django", icon: SiDjango },
  { label: "Flutter", icon: SiFlutter },
  { label: "PostgreSQL", icon: SiPostgresql },
  { label: "MongoDB", icon: SiMongodb },
  { label: "Firebase", icon: SiFirebase },
  { label: "LangChain", icon: SiLangchain },
  { label: "Hugging Face", icon: SiHuggingface },
  { label: "Docker", icon: SiDocker },
  { label: "Kubernetes", icon: SiKubernetes },
  { label: "AWS", icon: FaAws },
  { label: "Figma", icon: SiFigma },
  { label: "Shopify", icon: SiShopify },
  { label: "WordPress", icon: SiWordpress },
  { label: "Google Ads", icon: SiGoogleads },
  { label: "Meta Ads", icon: SiMeta },
];

// Bento layout: the large Build group first, then the rest.
const groupLayout: Record<string, string> = {
  build: "lg:col-span-2",
  design: "",
  grow: "",
  source: "",
  teams: "",
};

const GroupCard = ({ group, wide }: { group: ServiceGroup; wide: boolean }) => (
  <div className="flex h-full flex-col rounded-[28px] border border-white/10 bg-white/[0.03] p-3 transition-colors duration-300 hover:border-white/20">
    <div className="px-4 pb-4 pt-5 sm:px-5">
      <span className="inline-flex rounded-full border border-brand-amber/40 bg-brand-amber/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-brand-amber">
        {group.label}
      </span>
      <h3 className="mt-4 text-2xl font-medium tracking-[-0.02em] text-white">
        {group.tagline}
      </h3>
    </div>

    <ul className={`grid flex-1 content-start gap-1 ${wide ? "sm:grid-cols-2" : ""}`}>
      {group.items.map((service) => (
        <li key={service.title}>
          <a
            // Until services have their own pages, a card leads to the contact form.
            href={service.href === "/#expertise" ? "/contact" : service.href}
            className="group/item flex items-start gap-4 rounded-[20px] p-4 transition-colors duration-200 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:p-5"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[linear-gradient(150deg,#fbb836_0%,#f7801f_55%,#f5671c_100%)] text-ink shadow-[0_14px_30px_-12px_rgba(247,128,31,0.8)] transition-transform duration-300 group-hover/item:-rotate-6 group-hover/item:scale-110">
              <service.icon aria-hidden="true" className="size-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex items-start justify-between gap-3 text-[17px] font-semibold leading-snug text-white">
                {service.title}
                <span aria-hidden="true" className="relative mt-0.5 block size-4 shrink-0 overflow-hidden text-brand-amber">
                  <LuArrowUpRight className="absolute inset-0 size-full -translate-x-4 translate-y-4 transition-transform duration-300 group-hover/item:translate-x-0 group-hover/item:translate-y-0" />
                </span>
              </span>
              <span className="mt-1 block text-[15px] leading-6 text-white/60">
                {service.description}
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  </div>
);

/** The Teams group has a single service, so it gets a highlighted call-to-action card. */
const TeamsCard = ({ group }: { group: ServiceGroup }) => (
  <div className="relative isolate flex h-full flex-col overflow-hidden rounded-[28px] bg-[linear-gradient(150deg,#fbb836_0%,#f7801f_55%,#f5671c_100%)] p-8 text-ink">
    <span
      aria-hidden="true"
      className="absolute -bottom-24 -right-16 -z-10 size-64 rounded-full border-[3rem] border-white/15"
    />
    <span className="inline-flex w-fit rounded-full border border-ink/25 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em]">
      {group.label}
    </span>
    <h3 className="mt-4 text-2xl font-medium tracking-[-0.02em]">{group.tagline}</h3>
    <ul className="mt-6 space-y-4">
      {group.items.map((service) => (
        <li key={service.title} className="flex items-start gap-4">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-ink text-brand-amber">
            <service.icon aria-hidden="true" className="size-5" />
          </span>
          <span>
            <span className="block text-[17px] font-semibold">{service.title}</span>
            <span className="mt-1 block text-[15px] leading-6 text-ink/75">{service.description}</span>
          </span>
        </li>
      ))}
    </ul>
    <div className="mt-auto pt-8">
      <RollLink href="/contact" text="Hire a team" variant="dark" className="w-full" />
    </div>
  </div>
);

const Expertise = () => {
  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="relative isolate overflow-hidden bg-[#0a0705] py-16 text-white sm:py-24 lg:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-80 w-[min(60rem,100%)] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(247,128,31,0.45),transparent)] blur-2xl" />
        <div className="absolute inset-0 [background-image:radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:linear-gradient(to_bottom,#000,transparent_60%)]" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeader
            id="expertise-heading"
            tone="dark"
            eyebrow="Our services"
            title={
              <>
                Everything you need to build, launch and grow —{" "}
                <span className="text-white/45">with one team.</span>
              </>
            }
            description="From product design and development to marketing and sourcing, pick one service or combine them. Either way, you work with one accountable team."
            action={<RollLink href="/contact" text="Discuss your project" variant="light" />}
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:mt-16 lg:grid-cols-3">
          {serviceGroups.map((group, index) => (
            <Reveal key={group.id} delay={index * 80} className={groupLayout[group.id] ?? ""}>
              {group.id === "teams" ? (
                <TeamsCard group={group} />
              ) : (
                <GroupCard group={group} wide={group.id === "build"} />
              )}
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 sm:mt-20">
          <p className="text-center text-sm font-semibold uppercase tracking-[0.18em] text-white/50">
            Tools &amp; technologies we work with
          </p>
          <div className="hero-marquee mt-8 overflow-hidden">
            <ul className="hero-marquee-track">
              {[0, 1].map((copy) =>
                techStack.map(({ label, icon: Icon }) => (
                  <li
                    key={`${copy}-${label}`}
                    aria-hidden={copy === 1 ? true : undefined}
                    className="mr-3 flex shrink-0 items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-[15px] font-medium text-white/80"
                  >
                    <Icon aria-hidden="true" className="size-5 text-brand-amber" />
                    {label}
                  </li>
                )),
              )}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Expertise;
