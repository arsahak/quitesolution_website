import Reveal from "@/component/ui/Reveal";
import SectionHeader from "@/component/ui/SectionHeader";
import type { IconType } from "react-icons";
import { LuHandshake, LuMessagesSquare, LuShieldCheck, LuZap } from "react-icons/lu";

const values: { title: string; detail: string; icon: IconType }[] = [
  {
    title: "Say it straight",
    detail:
      "Clear estimates, honest trade-offs and early warnings. You always know where your project stands.",
    icon: LuMessagesSquare,
  },
  {
    title: "Build it to last",
    detail:
      "Clean architecture, tested code and documentation, so your product is easy to grow and hand over.",
    icon: LuShieldCheck,
  },
  {
    title: "Ship in small steps",
    detail:
      "Visible progress every week, measured against the goals that matter to your business.",
    icon: LuZap,
  },
  {
    title: "Stay after launch",
    detail:
      "We support, improve and market what we build, because launch day is where growth starts.",
    icon: LuHandshake,
  },
];

const AboutValues = () => {
  return (
    <section aria-labelledby="about-values-heading" className="bg-home-paper section-py">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeader
            id="about-values-heading"
            eyebrow="What we value"
            title={
              <>
                How we work with you —{" "}
                <span className="text-[#9a978e]">on every project, big or small.</span>
              </>
            }
            description="These are the promises behind every proposal we send and every line of code we ship."
          />
        </Reveal>

        <ul className="section-gap grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ title, detail, icon: Icon }, index) => (
            <Reveal as="li" key={title} delay={index * 100}>
              <div className="group flex h-full flex-col gap-8 rounded-[24px] border border-black/[0.08] bg-white p-6 transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_24px_50px_-28px_rgba(17,13,7,0.35)] sm:p-7">
                <span className="flex items-start justify-between">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-home-tint text-brand-ink transition-all duration-300 group-hover:-rotate-6 group-hover:bg-[linear-gradient(150deg,#fbb836_0%,#f7801f_55%,#f5671c_100%)] group-hover:text-ink group-hover:shadow-[0_14px_30px_-10px_rgba(247,128,31,0.7)]">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <span className="font-mono text-sm text-[#b5b2a9]">0{index + 1}</span>
                </span>
                <div>
                  <h3 className="text-xl font-medium tracking-[-0.02em] text-ink">{title}</h3>
                  <p className="mt-3 text-[15px] leading-7 text-[#5d5b54]">{detail}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default AboutValues;
