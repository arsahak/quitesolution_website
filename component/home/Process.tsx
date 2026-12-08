import Reveal from "@/component/ui/Reveal";
import RollLink from "@/component/ui/RollLink";
import SectionHeader from "@/component/ui/SectionHeader";
import type { IconType } from "react-icons";
import {
  LuBookOpen,
  LuChartNoAxesCombined,
  LuCodeXml,
  LuCompass,
  LuEye,
  LuGitBranch,
  LuLightbulb,
  LuRefreshCcw,
  LuRocket,
  LuRoute,
  LuSearch,
  LuSettings2,
} from "react-icons/lu";

type ProcessStep = {
  number: string;
  title: string;
  description: string;
  icon: IconType;
};

type ProcessPhase = {
  phase: string;
  label: string;
  summary: string;
  icon: IconType;
  steps: ProcessStep[];
};

const phases: ProcessPhase[] = [
  {
    phase: "Phase 01",
    label: "Discover",
    summary: "Turn curiosity and ambiguity into a problem worth solving.",
    icon: LuCompass,
    steps: [
      {
        number: "01",
        title: "Learn & explore",
        description:
          "We study the domain, real use cases, and the right tools, then build a small proof of concept to test our assumptions.",
        icon: LuBookOpen,
      },
      {
        number: "02",
        title: "Understand the problem",
        description:
          "We clarify the users, business goal, constraints, and the outcome the product must create.",
        icon: LuLightbulb,
      },
      {
        number: "03",
        title: "Research & analyse",
        description:
          "We examine existing solutions, user flows, technical risks, and evidence before choosing a direction.",
        icon: LuSearch,
      },
    ],
  },
  {
    phase: "Phase 02",
    label: "Create",
    summary: "Turn the plan into a reliable product through focused increments.",
    icon: LuCodeXml,
    steps: [
      {
        number: "04",
        title: "Plan the system",
        description:
          "We map the user journey, architecture, data, APIs, security, and delivery milestones before development begins.",
        icon: LuRoute,
      },
      {
        number: "05",
        title: "Build step by step",
        description:
          "We ship the core flow first, then add features in small, testable increments with reusable and maintainable code.",
        icon: LuGitBranch,
      },
      {
        number: "06",
        title: "Validate & launch",
        description:
          "We test behavior, responsiveness, performance, security, and edge cases before a controlled production release.",
        icon: LuRocket,
      },
    ],
  },
  {
    phase: "Phase 03",
    label: "Evolve",
    summary: "Use real-world signals to keep the product healthy and moving.",
    icon: LuRefreshCcw,
    steps: [
      {
        number: "07",
        title: "Observe real use",
        description:
          "After launch, we watch product behavior, errors, performance, and user feedback to see what actually works.",
        icon: LuEye,
      },
      {
        number: "08",
        title: "Maintain & improve",
        description:
          "We fix issues, optimize slow areas, reduce technical debt, and keep dependencies and infrastructure healthy.",
        icon: LuSettings2,
      },
      {
        number: "09",
        title: "Shape the next version",
        description:
          "We turn the strongest insights into priorities, improvements, and a clearer plan for the next release.",
        icon: LuChartNoAxesCombined,
      },
    ],
  },
];

const Process = () => {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative isolate overflow-hidden bg-background py-16 text-ink sm:py-24 lg:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-40 top-10 size-[32rem] rounded-full bg-brand/10 blur-[120px]" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeader
            id="process-heading"
            eyebrow="How we work"
            title={
              <>
                A clear process, from first idea —{" "}
                <span className="text-[#9a978e]">to a product that keeps getting better.</span>
              </>
            }
            description="We learn enough to ask better questions, build in small visible steps, and use every release to improve the next one."
            action={<RollLink href="/contact" text="Start a project" />}
          />
        </Reveal>

        <ol className="mt-12 grid gap-4 sm:mt-16 lg:grid-cols-3">
          {phases.map((phase, phaseIndex) => {
            const highlighted = phaseIndex === 1;

            return (
              <Reveal as="li" key={phase.label} delay={phaseIndex * 100}>
                <article
                  aria-labelledby={`process-phase-${phaseIndex}`}
                  className={`relative flex h-full flex-col overflow-hidden rounded-[28px] border p-7 sm:p-8 ${
                    highlighted
                      ? "border-brand/40 bg-[#0a0705] text-white shadow-[0_30px_70px_-40px_rgba(247,128,31,0.9)]"
                      : "border-black/[0.08] bg-white"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -right-2 -top-6 select-none text-[8rem] font-semibold leading-none tracking-[-0.06em] ${highlighted ? "text-white/[0.06]" : "text-ink/[0.04]"}`}
                  >
                    0{phaseIndex + 1}
                  </span>

                  <div className="flex items-center gap-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[linear-gradient(150deg,#fbb836_0%,#f7801f_55%,#f5671c_100%)] text-ink shadow-[0_14px_30px_-12px_rgba(247,128,31,0.8)]">
                      <phase.icon aria-hidden="true" className="size-5" />
                    </span>
                    <div>
                      <p className={`text-xs font-semibold uppercase tracking-[0.18em] ${highlighted ? "text-brand-amber" : "text-brand-ink"}`}>
                        {phase.phase}
                      </p>
                      <h3
                        id={`process-phase-${phaseIndex}`}
                        className="text-2xl font-medium tracking-[-0.02em]"
                      >
                        {phase.label}
                      </h3>
                    </div>
                  </div>

                  <p className={`mt-5 text-[15px] leading-7 ${highlighted ? "text-white/70" : "text-[#5d5b54]"}`}>{phase.summary}</p>

                  <ol className={`relative mt-8 space-y-6 border-t pt-8 ${highlighted ? "border-white/10" : "border-black/[0.08]"}`}>
                    <span
                      aria-hidden="true"
                      className="absolute bottom-3 left-[1.1875rem] top-11 w-px bg-gradient-to-b from-brand/60 to-transparent"
                    />
                    {phase.steps.map((step) => (
                      <li key={step.number} className="relative flex gap-4">
                        <span className={`relative z-10 grid size-10 shrink-0 place-items-center rounded-full border ${highlighted ? "border-white/15 bg-[#14100b] text-brand-amber" : "border-black/10 bg-home-tint text-brand-ink"}`}>
                          <step.icon aria-hidden="true" className="size-4" />
                        </span>
                        <div className="pt-1.5">
                          <p className="flex items-baseline gap-2">
                            <span className={`font-mono text-xs ${highlighted ? "text-white/40" : "text-[#9a978e]"}`}>{step.number}</span>
                            <span className="text-[17px] font-semibold">{step.title}</span>
                          </p>
                          <p className={`mt-1.5 text-[15px] leading-6 ${highlighted ? "text-white/60" : "text-[#6f6c64]"}`}>
                            {step.description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </article>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default Process;
