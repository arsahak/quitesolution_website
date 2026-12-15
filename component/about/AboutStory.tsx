import Reveal from "@/component/ui/Reveal";
import SectionHeader from "@/component/ui/SectionHeader";
import companyIcon from "@/public/assets/company-logo/company-icon.png";
import Image from "next/image";
import type { IconType } from "react-icons";
import { LuArrowDown, LuCodeXml, LuMegaphone, LuPackageSearch, LuPalette } from "react-icons/lu";

const scattered: { label: string; icon: IconType }[] = [
  { label: "Design agency", icon: LuPalette },
  { label: "Development shop", icon: LuCodeXml },
  { label: "Marketing agency", icon: LuMegaphone },
  { label: "Sourcing agent", icon: LuPackageSearch },
];

const AboutStory = () => {
  return (
    <section aria-labelledby="about-story-heading" className="bg-home-paper section-py">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-10">
        <Reveal className="flex flex-col gap-6">
          <SectionHeader
            id="about-story-heading"
            eyebrow="Why we exist"
            title={
              <>
                Growing a business shouldn&apos;t mean{" "}
                <span className="text-[#9a978e]">managing four agencies.</span>
              </>
            }
          />
          <div className="mx-auto flex max-w-xl flex-col gap-4 text-center text-base leading-7 text-[#5d5b54] sm:mx-0 sm:text-left">
            <p>
              Most businesses end up juggling a designer, a development shop, a marketing agency
              and a sourcing agent — each with its own timeline, its own invoices and its own idea
              of what success looks like. Things get lost in every hand-off.
            </p>
            <p>
              We started QuiteSolution to put all of it in one place. One team that understands
              your goals, plans the whole journey, and stays accountable from the first sketch to
              the hundredth customer.
            </p>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="rounded-[32px] border border-black/[0.08] bg-white p-6 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9a978e]">
              Instead of
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-3">
              {scattered.map(({ label, icon: Icon }) => (
                <li
                  key={label}
                  className="flex items-center gap-2.5 rounded-2xl border border-dashed border-black/15 px-4 py-3 text-[15px] text-[#8a877e]"
                >
                  <Icon aria-hidden="true" className="size-4 shrink-0 text-[#b5b2a9]" />
                  <span className="line-through decoration-brand/60">{label}</span>
                </li>
              ))}
            </ul>

            <span
              aria-hidden="true"
              className="mx-auto my-6 grid size-10 place-items-center rounded-full bg-home-tint text-brand-ink"
            >
              <LuArrowDown className="size-5" />
            </span>

            <p className="sr-only">You get</p>
            <div className="relative isolate overflow-hidden rounded-2xl bg-[#0a0705] px-6 py-5 text-white">
              <span
                aria-hidden="true"
                className="absolute -right-10 -top-10 -z-10 size-32 rounded-full bg-brand/40 blur-2xl"
              />
              <div className="flex items-center gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/10 ring-1 ring-white/15">
                  <Image src={companyIcon} alt="" sizes="24px" className="size-6" />
                </span>
                <div>
                  <p className="text-lg font-medium tracking-[-0.02em]">One QuiteSolution team</p>
                  <p className="mt-1 text-sm text-white/65">One plan, one contact, one bill.</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default AboutStory;
