import Reveal from "@/component/ui/Reveal";
import RollLink from "@/component/ui/RollLink";
import SectionHeader from "@/component/ui/SectionHeader";
import type { IconType } from "react-icons";
import {
  LuBrainCircuit,
  LuHandshake,
  LuLayers,
  LuMessagesSquare,
  LuRocket,
  LuShieldCheck,
} from "react-icons/lu";

type Value = { title: string; detail?: string; icon: IconType };

const highlights: Value[] = [
  {
    title: "One team, end to end.",
    detail:
      "Strategy, design, development and marketing under one roof — no hand-offs between agencies.",
    icon: LuLayers,
  },
  {
    title: "Built to last, not just to launch.",
    detail:
      "Clean architecture, tested code and documentation the next developer will thank you for.",
    icon: LuShieldCheck,
  },
  {
    title: "Startup speed, business focus.",
    detail:
      "Small, visible steps every week, measured against the goals that matter to you.",
    icon: LuRocket,
  },
];

const principles: Value[] = [
  { title: "Clear communication", icon: LuMessagesSquare },
  { title: "AI-first thinking", icon: LuBrainCircuit },
  { title: "Long-term partner", icon: LuHandshake },
];

const iconTile =
  "grid size-12 shrink-0 place-items-center rounded-2xl bg-home-tint text-brand-ink transition-all duration-300 group-hover:-rotate-6 group-hover:bg-[linear-gradient(150deg,#fbb836_0%,#f7801f_55%,#f5671c_100%)] group-hover:text-ink group-hover:shadow-[0_14px_30px_-10px_rgba(247,128,31,0.7)]";

const cardClass =
  "group h-full rounded-[24px] border border-black/[0.08] bg-white transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_24px_50px_-28px_rgba(17,13,7,0.35)]";

const About = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-home-paper py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeader
            id="about-heading"
            eyebrow="About us"
            title={
              <>
                We design, build and grow digital products —{" "}
                <span className="text-[#9a978e]">so you can focus on your business.</span>
              </>
            }
            description="QuiteSolution is a Dhaka-based team of designers, engineers and marketers. We help startups and growing businesses turn ideas into products people use — and then help those products find their market."
            action={<RollLink href="/contact" text="Start a project" />}
          />
        </Reveal>

        <ul className="mt-12 grid gap-4 sm:mt-16 md:grid-cols-3">
          {highlights.map(({ title, detail, icon: Icon }, index) => (
            <Reveal as="li" key={title} delay={index * 100}>
              <div className={`${cardClass} flex flex-col gap-8 p-6 sm:p-8`}>
                <span className="flex items-start justify-between">
                  <span className={iconTile}>
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <span className="font-mono text-sm text-[#b5b2a9]">0{index + 1}</span>
                </span>
                <div>
                  <h3 className="text-xl font-medium tracking-[-0.02em] text-ink sm:text-2xl">
                    {title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-7 text-[#5d5b54]">{detail}</p>
                </div>
              </div>
            </Reveal>
          ))}

          {principles.map(({ title, icon: Icon }, index) => (
            <Reveal as="li" key={title} delay={300 + index * 100}>
              <div className={`${cardClass} flex items-center gap-4 p-5 sm:p-6`}>
                <span className={iconTile}>
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <h3 className="text-lg font-medium tracking-[-0.02em] text-ink sm:text-xl">
                  {title}
                </h3>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default About;
