import Reveal from "@/component/ui/Reveal";
import { serviceGroups, type ServiceGroup } from "@/lib/navigation";
import Link from "next/link";
import type { IconType } from "react-icons";
import {
  LuArrowRight,
  LuCodeXml,
  LuLayers,
  LuPackageSearch,
  LuPalette,
  LuTrendingUp,
  LuUsers,
} from "react-icons/lu";

const brandGradient =
  "bg-[linear-gradient(150deg,#fbb836_0%,#f7801f_55%,#f5671c_100%)]";

/** Icon and grid placement for each practice area. Unknown groups get a default card. */
const groupLayout: Record<
  string,
  { icon: IconType; span: string; featured?: boolean }
> = {
  build: {
    icon: LuCodeXml,
    span: "sm:col-span-2 lg:row-span-2",
    featured: true,
  },
  design: { icon: LuPalette, span: "sm:col-span-2" },
  grow: { icon: LuTrendingUp, span: "" },
  source: { icon: LuPackageSearch, span: "" },
};

/** Practice areas shown as a full-width banner under the grid instead of a card. */
const bannerGroupId = "teams";

const cardShell =
  "group relative isolate flex h-full flex-col overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.03] p-6 transition-[border-color,background-color] duration-300 hover:border-brand/50 hover:bg-white/[0.05] sm:p-7";

const Glow = ({ icon: Icon }: { icon: IconType }) => (
  <>
    <span
      aria-hidden="true"
      className="absolute -right-16 -top-16 -z-10 size-52 rounded-full bg-brand/10 blur-3xl transition-colors duration-500 group-hover:bg-brand/25"
    />
    <Icon
      aria-hidden="true"
      className="absolute -bottom-8 -right-6 -z-10 size-44 text-white/[0.03] transition-[color,rotate] duration-500 group-hover:-rotate-6 group-hover:text-brand/10"
    />
  </>
);

const CardHeading = ({
  group,
  icon: Icon,
  index,
}: {
  group: ServiceGroup;
  icon: IconType;
  index: number;
}) => (
  <>
    <div className="flex items-center justify-between">
      <span
        className={`grid size-12 place-items-center rounded-2xl ${brandGradient} text-ink shadow-[0_14px_30px_-12px_rgba(247,128,31,0.8)] transition-transform duration-300 group-hover:-rotate-6`}
      >
        <Icon aria-hidden="true" className="size-5" />
      </span>
      <span className="font-mono text-sm text-white/30">0{index + 1}</span>
    </div>
    <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-brand-amber">
      {group.label}
    </p>
    <h3 className="mt-2 text-xl font-medium tracking-[-0.02em] text-white sm:text-2xl">
      {group.tagline}
    </h3>
  </>
);

const ServiceChips = ({ group }: { group: ServiceGroup }) => (
  <ul className="flex flex-wrap gap-2">
    {group.items.map((item) => (
      <li
        key={item.title}
        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[13px] text-white/80"
      >
        <item.icon
          aria-hidden="true"
          className="size-3.5 shrink-0 text-brand-soft"
        />
        {item.title}
      </li>
    ))}
  </ul>
);

/** The largest area: every service with its one-line description. */
const ServiceList = ({ group }: { group: ServiceGroup }) => (
  <ul className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
    {group.items.map((item) => (
      <li key={item.title} className="flex gap-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.05] text-brand-soft">
          <item.icon aria-hidden="true" className="size-4" />
        </span>
        <span>
          <span className="block text-[15px] font-medium text-white">
            {item.title}
          </span>
          <span className="mt-0.5 block text-[13px] leading-5 text-white/55">
            {item.description}
          </span>
        </span>
      </li>
    ))}
  </ul>
);

const ServiceBento = () => {
  const cards = serviceGroups.filter((group) => group.id !== bannerGroupId);
  const banner = serviceGroups.find((group) => group.id === bannerGroupId);

  return (
    <div className="section-gap flex flex-col gap-4">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((group, index) => {
          const layout = groupLayout[group.id] ?? { icon: LuLayers, span: "" };

          return (
            <Reveal
              as="li"
              key={group.id}
              delay={index * 80}
              className={layout.span}
            >
              <article className={cardShell}>
                <Glow icon={layout.icon} />
                <CardHeading group={group} icon={layout.icon} index={index} />
                {layout.featured ? (
                  <>
                    <p className="mt-3 max-w-md text-[15px] leading-7 text-white/60">
                      From a marketing site to a full SaaS platform — we design,
                      build, test and ship it, then keep it running.
                    </p>
                    <div className="mt-8">
                      <ServiceList group={group} />
                    </div>
                    <div className="mt-auto pt-8">
                      <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-5">
                        <span className="text-sm text-white/50">
                          {group.items.length} services
                        </span>
                        <Link
                          href="/contact"
                          className="inline-flex items-center gap-2 rounded-full text-sm font-semibold text-brand-amber transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                        >
                          Start a build
                          <LuArrowRight aria-hidden="true" className="size-4" />
                        </Link>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="mt-auto pt-6">
                    <ServiceChips group={group} />
                  </div>
                )}
              </article>
            </Reveal>
          );
        })}
      </ul>

      {banner && (
        <Reveal delay={cards.length * 80}>
          <article
            className={`${cardShell} lg:flex-row lg:items-center lg:gap-10`}
          >
            <Glow icon={LuUsers} />
            <div className="flex items-center gap-5 lg:w-[22rem] lg:shrink-0">
              <span
                className={`grid size-12 shrink-0 place-items-center rounded-2xl ${brandGradient} text-ink shadow-[0_14px_30px_-12px_rgba(247,128,31,0.8)] transition-transform duration-300 group-hover:-rotate-6`}
              >
                <LuUsers aria-hidden="true" className="size-5" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-amber">
                  {banner.label}
                </p>
                <h3 className="mt-1 text-xl font-medium tracking-[-0.02em] text-white">
                  {banner.tagline}
                </h3>
              </div>
            </div>
            <p className="mt-5 flex-1 text-[15px] leading-7 text-white/65 lg:mt-0">
              {banner.items.map((item) => item.description).join(" ")} Add
              designers, engineers or marketers to your team for as long as you
              need them.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold uppercase tracking-[2px] text-ink transition-colors duration-300 hover:bg-brand-amber focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand lg:mt-0"
            >
              Hire a team
              <LuArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </article>
        </Reveal>
      )}
    </div>
  );
};

export default ServiceBento;
