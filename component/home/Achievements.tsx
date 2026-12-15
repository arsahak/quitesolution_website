import Reveal from "@/component/ui/Reveal";
import SectionHeader from "@/component/ui/SectionHeader";
import { serviceGroups } from "@/lib/navigation";
import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import { FaAws } from "react-icons/fa";
import {
  LuActivity,
  LuBot,
  LuCircleCheck,
  LuCpu,
  LuGitPullRequest,
  LuGlobe,
  LuHeartHandshake,
  LuLayers,
  LuSparkles,
  LuUser,
} from "react-icons/lu";
import {
  SiDocker,
  SiFigma,
  SiFlutter,
  SiLangchain,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiShopify,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

const services = serviceGroups.flatMap((group) => group.items);

const stack = [
  { label: "Next.js", icon: SiNextdotjs },
  { label: "React", icon: SiReact },
  { label: "TypeScript", icon: SiTypescript },
  { label: "Tailwind", icon: SiTailwindcss },
  { label: "Node.js", icon: SiNodedotjs },
  { label: "Python", icon: SiPython },
  { label: "Flutter", icon: SiFlutter },
  { label: "PostgreSQL", icon: SiPostgresql },
  { label: "LangChain", icon: SiLangchain },
  { label: "Docker", icon: SiDocker },
  { label: "AWS", icon: FaAws },
  { label: "Figma", icon: SiFigma },
  { label: "Shopify", icon: SiShopify },
];

const brandGradient = "bg-[linear-gradient(150deg,#fbb836_0%,#f7801f_55%,#f5671c_100%)]";
const softShadow = "shadow-[0_10px_24px_-14px_rgba(17,13,7,0.4)]";

/**
 * Every card has the same shape: label and statement on top,
 * a fixed-height illustration underneath, so the grid lines up.
 */
const AchievementCard = ({
  index,
  icon: Icon,
  label,
  title,
  dark = false,
  illustrationHeight = "h-56",
  children,
}: {
  index: number;
  icon: IconType;
  label: string;
  title: string;
  dark?: boolean;
  /** Height class of the illustration panel; cards in one row should match. */
  illustrationHeight?: string;
  children: ReactNode;
}) => (
  <div
    className={`group relative isolate flex h-full flex-col overflow-hidden rounded-[28px] border p-2.5 transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-1 ${
      dark
        ? "border-brand/30 bg-[#0a0705] text-white hover:shadow-[0_30px_60px_-30px_rgba(247,128,31,0.7)]"
        : "border-black/[0.08] bg-white text-ink hover:border-brand/40 hover:shadow-[0_28px_60px_-30px_rgba(17,13,7,0.4)]"
    }`}
  >
    <div className="flex flex-1 flex-col gap-5 px-4 pb-7 pt-5 sm:px-5">
      <div className="flex items-center justify-between gap-4">
        <span className="flex items-center gap-3">
          <span
            className={`grid size-9 shrink-0 place-items-center rounded-xl transition-transform duration-300 group-hover:-rotate-6 ${
              dark ? "bg-white/10 text-brand-amber" : "bg-home-tint text-brand-ink"
            }`}
          >
            <Icon aria-hidden="true" className="size-[18px]" />
          </span>
          <span
            className={`text-xs font-semibold uppercase tracking-[0.18em] ${
              dark ? "text-brand-amber" : "text-brand-ink"
            }`}
          >
            {label}
          </span>
        </span>
        <span className={`font-mono text-sm ${dark ? "text-white/30" : "text-[#b5b2a9]"}`}>
          0{index}
        </span>
      </div>
      <h3 className="text-balance text-[22px] font-medium leading-[1.35] tracking-[-0.02em] sm:text-2xl">
        {title}
      </h3>
    </div>
    <div
      aria-hidden="true"
      className={`relative ${illustrationHeight} shrink-0 overflow-hidden rounded-[20px] ${
        dark ? "bg-white/[0.04]" : "bg-gradient-to-b from-home-tint to-[#fdf8f1]"
      }`}
    >
      {!dark && (
        <span className="absolute inset-0 [background-image:radial-gradient(rgba(207,78,11,0.09)_1px,transparent_1px)] [background-size:18px_18px]" />
      )}
      {children}
    </div>
  </div>
);

/** Repeats short rows so one copy is always wider than the card, leaving no gap as it loops. */
const MIN_CHIPS_PER_COPY = 8;

const StackRow = ({ items, reverse = false }: { items: typeof stack; reverse?: boolean }) => {
  const copy = Array.from({ length: Math.ceil(MIN_CHIPS_PER_COPY / items.length) }, () => items).flat();

  return (
    <div className="flex w-max gap-2.5 hero-marquee-track" style={reverse ? { animationDirection: "reverse" } : undefined}>
      {[...copy, ...copy].map(({ label, icon: Icon }, index) => (
        <span
          key={`${label}-${index}`}
          className={`inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-3.5 py-2 text-sm font-medium text-[#3b3933] ${softShadow}`}
        >
          <Icon className="size-4 text-brand-ink" />
          {label}
        </span>
      ))}
    </div>
  );
};

const Achievements = () => {
  return (
    <section
      id="why-us"
      aria-labelledby="why-us-heading"
      className="bg-home-paper section-py"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeader
            id="why-us-heading"
            eyebrow="Why us"
            title={
              <>
                Why teams choose QuiteSolution —{" "}
                <span className="text-[#9a978e]">one partner from idea to growth.</span>
              </>
            }
            description="What you get when you work with us, from the first call to long after launch."
          />
        </Reveal>

        <ul className="section-gap grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* Full service */}
          <Reveal as="li">
            <AchievementCard
              index={1}
              icon={LuLayers}
              label="Full service"
              title={`${services.length} services under one roof — design, build, grow and source.`}
            >
              <div className="absolute inset-0 grid grid-cols-5 place-content-center place-items-center gap-2.5 px-6">
                {services.map((service, index) => (
                  <span
                    key={service.title}
                    className={`grid size-11 place-items-center rounded-2xl transition-transform duration-500 group-hover:-translate-y-1 ${
                      service.featured
                        ? `${brandGradient} text-ink shadow-[0_12px_26px_-12px_rgba(247,128,31,0.8)]`
                        : `bg-white text-brand-ink ${softShadow}`
                    }`}
                    style={{ transitionDelay: `${index * 25}ms` }}
                  >
                    <service.icon className="size-5" />
                  </span>
                ))}
              </div>
            </AchievementCard>
          </Reveal>

          {/* AI */}
          <Reveal as="li" delay={100}>
            <AchievementCard
              index={2}
              icon={LuSparkles}
              label="AI-first"
              title="Practical AI that saves time — chatbots, agents and automation."
            >
              <div className="absolute inset-0 flex flex-col justify-center gap-3 px-6">
                <div className="flex items-end justify-end gap-2">
                  <p className="max-w-[80%] rounded-2xl rounded-br-md bg-ink px-4 py-2.5 text-sm text-white">
                    Summarise this week&apos;s support tickets?
                  </p>
                  <span className={`grid size-8 shrink-0 place-items-center rounded-full bg-white text-[#77746b] ${softShadow}`}>
                    <LuUser className="size-4" />
                  </span>
                </div>
                <div className="flex items-end gap-2">
                  <span className={`grid size-8 shrink-0 place-items-center rounded-full text-ink ${brandGradient}`}>
                    <LuBot className="size-4" />
                  </span>
                  <div className={`max-w-[80%] rounded-2xl rounded-bl-md bg-white px-4 py-2.5 text-sm text-[#3b3933] ${softShadow}`}>
                    3 main themes, mostly billing. Drafting replies
                    <span className="ml-1.5 inline-flex gap-1 align-middle">
                      {[0, 1, 2].map((dot) => (
                        <span
                          key={dot}
                          className="typing-dot size-1.5 rounded-full bg-brand"
                          style={{ animationDelay: `${dot * 160}ms` }}
                        />
                      ))}
                    </span>
                  </div>
                </div>
              </div>
            </AchievementCard>
          </Reveal>

          {/* Global */}
          <Reveal as="li" delay={200}>
            <AchievementCard
              dark
              index={3}
              icon={LuGlobe}
              label="Global"
              title="Based in Dhaka, building for businesses worldwide."
            >
              <div className="absolute inset-0 grid place-items-center">
                <span className="absolute size-72 rounded-full border border-white/[0.06]" />
                <span className="absolute size-52 rounded-full border border-white/[0.08]" />
                <span className="absolute size-32 rounded-full border border-brand/40" />
                <span className="absolute size-40 rounded-full bg-brand/30 blur-[60px]" />
                <span className={`relative grid size-20 place-items-center rounded-full text-ink shadow-[0_0_50px_-8px_rgba(247,128,31,0.9)] ${brandGradient}`}>
                  <LuGlobe className="size-9" />
                </span>
                <span className="absolute bottom-5 rounded-full border border-white/15 bg-[#0a0705]/80 px-3.5 py-1.5 text-xs font-medium text-white/80 backdrop-blur-md">
                  Dhaka · 24/7 · Remote-first
                </span>
              </div>
            </AchievementCard>
          </Reveal>

          {/* Modern stack — wide */}
          <Reveal as="li" className="md:col-span-2" delay={100}>
            <AchievementCard
              index={4}
              icon={LuCpu}
              label="Modern stack"
              illustrationHeight="h-44"
              title="Production-ready engineering with the tools behind today's best products."
            >
              <div className="absolute inset-0 flex flex-col justify-center gap-2.5 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
                <StackRow items={stack.slice(0, 5)} />
                <StackRow items={stack.slice(5, 9)} reverse />
                <StackRow items={stack.slice(9)} />
              </div>
            </AchievementCard>
          </Reveal>

          {/* Support */}
          <Reveal as="li" className="md:col-span-2 lg:col-span-1" delay={200}>
            <AchievementCard
              index={5}
              icon={LuHeartHandshake}
              label="Long-term"
              illustrationHeight="h-44"
              title="We stay after launch — fixes, updates and new features."
            >
              <div className="absolute inset-0 flex flex-col justify-center gap-2.5 px-6">
                {[
                  { icon: LuCircleCheck, label: "Uptime check passed", tone: "text-[#4fa51f]", time: "Just now", live: true },
                  { icon: LuGitPullRequest, label: "New feature released", tone: "text-brand-ink", time: "2h ago" },
                  { icon: LuActivity, label: "Weekly report sent", tone: "text-brand-ink", time: "Mon" },
                ].map(({ icon: Icon, label, tone, time, live }) => (
                  <div
                    key={label}
                    className={`flex items-center gap-3 rounded-2xl bg-white px-4 py-2.5 text-sm font-medium text-[#3b3933] ${softShadow}`}
                  >
                    <Icon className={`size-5 shrink-0 ${tone}`} />
                    <span className="flex-1">{label}</span>
                    <span className="flex items-center gap-1.5 text-xs font-normal text-[#9a978e]">
                      {live && (
                        <span className="relative flex size-1.5">
                          <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#72c92c] opacity-60" />
                          <span className="relative inline-flex size-1.5 rounded-full bg-[#72c92c]" />
                        </span>
                      )}
                      {time}
                    </span>
                  </div>
                ))}
              </div>
            </AchievementCard>
          </Reveal>
        </ul>
      </div>
    </section>
  );
};

export default Achievements;
