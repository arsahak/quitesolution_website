import Reveal from "@/component/ui/Reveal";
import RollLink from "@/component/ui/RollLink";
import SectionHeader from "@/component/ui/SectionHeader";
import { serviceGroups, type ServiceGroup } from "@/lib/navigation";
import { LuArrowUpRight } from "react-icons/lu";

const brandGradient = "bg-[linear-gradient(150deg,#fbb836_0%,#f7801f_55%,#f5671c_100%)]";

// Bento layout: the large Build group first, Teams last as the call to action.
const groupLayout: Record<string, { order: number; span: string }> = {
  build: { order: 0, span: "lg:col-span-2" },
  design: { order: 1, span: "" },
  grow: { order: 2, span: "" },
  source: { order: 3, span: "" },
  teams: { order: 4, span: "" },
};

const orderedGroups = [...serviceGroups].sort(
  (a, b) => (groupLayout[a.id]?.order ?? 99) - (groupLayout[b.id]?.order ?? 99),
);

const GroupCard = ({ group, wide }: { group: ServiceGroup; wide: boolean }) => (
  <article className="group/card relative isolate flex h-full flex-col overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.015] p-2 transition-colors duration-300 hover:border-white/20">
    <span
      aria-hidden="true"
      className="absolute -right-20 -top-20 -z-10 size-56 rounded-full bg-brand/0 blur-3xl transition-colors duration-500 group-hover/card:bg-brand/15"
    />

    <header className="flex items-start justify-between gap-6 px-5 pb-5 pt-6 sm:px-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-amber">
          {group.label}
        </p>
        <h3 className="mt-2 text-balance text-xl font-medium tracking-[-0.02em] text-white sm:text-2xl">
          {group.tagline}
        </h3>
      </div>
      <span className="shrink-0 font-mono text-sm text-white/30">
        {String(group.items.length).padStart(2, "0")}
      </span>
    </header>

    <div aria-hidden="true" className="mx-5 h-px bg-white/10 sm:mx-6" />

    <ul className={`grid flex-1 content-start gap-0.5 p-2 ${wide ? "sm:grid-cols-2" : ""}`}>
      {group.items.map((service) => (
        <li key={service.title}>
          <a
            href={service.href}
            className="group/item flex items-center gap-4 rounded-2xl p-3 transition-colors duration-200 hover:bg-white/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:p-4"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/[0.06] text-brand-soft ring-1 ring-white/10 transition-all duration-300 group-hover/item:-rotate-6 group-hover/item:bg-[linear-gradient(150deg,#fbb836_0%,#f7801f_55%,#f5671c_100%)] group-hover/item:text-ink group-hover/item:ring-transparent">
              <service.icon aria-hidden="true" className="size-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-base font-medium leading-snug text-white">
                {service.title}
              </span>
              <span className="mt-0.5 block text-sm leading-5 text-white/50">
                {service.description}
              </span>
            </span>
            <LuArrowUpRight
              aria-hidden="true"
              className="size-4 shrink-0 -translate-x-1 translate-y-1 text-brand-amber opacity-0 transition-all duration-300 group-hover/item:translate-x-0 group-hover/item:translate-y-0 group-hover/item:opacity-100"
            />
          </a>
        </li>
      ))}
    </ul>
  </article>
);

/** The Teams group has a single service, so it gets a highlighted call-to-action card. */
const TeamsCard = ({ group }: { group: ServiceGroup }) => (
  <article
    className={`relative isolate flex h-full flex-col overflow-hidden rounded-[28px] ${brandGradient} p-7 text-ink sm:p-8`}
  >
    <span
      aria-hidden="true"
      className="absolute -bottom-24 -right-16 -z-10 size-64 rounded-full border-[3rem] border-white/15"
    />
    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink/70">{group.label}</p>
    <h3 className="mt-2 text-balance text-2xl font-medium tracking-[-0.02em]">{group.tagline}</h3>

    <ul className="mt-6 space-y-3">
      {group.items.map((service) => (
        <li key={service.title} className="flex items-center gap-3.5">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-ink text-brand-amber">
            <service.icon aria-hidden="true" className="size-[18px]" />
          </span>
          <span>
            <span className="block text-base font-semibold">{service.title}</span>
            <span className="block text-sm leading-5 text-ink/70">{service.description}</span>
          </span>
        </li>
      ))}
    </ul>

    <div className="mt-auto pt-8">
      <RollLink href="/contact" text="Hire a team" variant="dark" className="w-full" />
    </div>
  </article>
);

const Expertise = () => {
  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="relative isolate overflow-hidden bg-[#0a0705] section-py text-white"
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

        <div className="section-gap grid gap-4 lg:grid-cols-3">
          {orderedGroups.map((group, index) => (
            <Reveal key={group.id} delay={index * 80} className={groupLayout[group.id]?.span ?? ""}>
              {group.id === "teams" ? (
                <TeamsCard group={group} />
              ) : (
                <GroupCard group={group} wide={group.id === "build"} />
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Expertise;
