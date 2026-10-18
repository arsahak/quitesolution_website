import type { IconType } from "react-icons";
import {
  LuArrowDownRight,
  LuBookOpen,
  LuChartNoAxesCombined,
  LuCircleCheckBig,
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
  accent: "amber" | "brand" | "neutral";
  steps: ProcessStep[];
};

const phases: ProcessPhase[] = [
  {
    phase: "Phase 01",
    label: "Discover",
    summary: "Turn curiosity and ambiguity into a problem worth solving.",
    icon: LuCompass,
    accent: "amber",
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
    accent: "brand",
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
    accent: "neutral",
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

const phaseStyles = {
  amber: {
    card: "border-brand-amber/25 bg-brand-amber/[0.06]",
    icon: "bg-brand-amber text-ink",
    label: "text-brand-amber",
    step: "group-hover:border-brand-amber/30 group-hover:bg-brand-amber/[0.05]",
  },
  brand: {
    card: "border-brand/45 bg-gradient-to-b from-brand/30 via-brand/10 to-brand/[0.04]",
    icon: "bg-brand text-ink",
    label: "text-brand-amber",
    step: "border-white/15 bg-white/[0.07] group-hover:bg-white/[0.12]",
  },
  neutral: {
    card: "border-white/12 bg-white/[0.035]",
    icon: "bg-brand-soft text-ink",
    label: "text-brand-soft",
    step: "group-hover:border-brand-soft/30 group-hover:bg-brand-soft/[0.05]",
  },
};

const Process = () => {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative overflow-hidden border-b border-white/10 bg-ink py-20 text-white sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25 [background-image:radial-gradient(rgba(255,255,255,0.15)_0.7px,transparent_0.7px)] [background-size:24px_24px] [mask-image:linear-gradient(to_bottom,black,transparent_65%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 -top-48 size-[36rem] rounded-full border-[7rem] border-brand/[0.08]"
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-8 flex items-center gap-4">
          <p className="shrink-0 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-brand-amber">
            04 / How we work
          </p>
          <span aria-hidden="true" className="h-px flex-1 bg-white/10" />
        </div>

        <div className="grid items-end gap-7 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <h2
            id="process-heading"
            className="max-w-4xl text-[clamp(3rem,7vw,6rem)] font-semibold leading-[0.92] tracking-[-0.07em] text-[#f5f3ed]"
          >
            From idea to
            <span className="text-brand-gradient block pb-[0.06em]">evolution.</span>
          </h2>
          <div className="max-w-xl">
            <p className="text-base leading-7 text-white/65">
              We learn enough to ask better questions, plan with the evidence we
              have, build in small steps, and use every release to improve the next.
            </p>
            <div className="mt-5 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">
              Learn
              <span aria-hidden="true">→</span>
              Build
              <span aria-hidden="true">→</span>
              Measure
              <span aria-hidden="true">→</span>
              Repeat
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-3">
          {phases.map((phase, phaseIndex) => {
            const PhaseIcon = phase.icon;
            const styles = phaseStyles[phase.accent];

            return (
              <article
                key={phase.label}
                aria-labelledby={`process-phase-${phaseIndex}`}
                className={`group/phase relative flex min-w-0 flex-col overflow-hidden rounded-[1.75rem] border p-5 sm:p-6 ${styles.card}`}
              >
                <div className="mb-7 flex items-start justify-between gap-5 border-b border-white/12 pb-6">
                  <div className="flex items-start gap-4">
                    <span className={`grid size-12 shrink-0 place-items-center rounded-2xl ${styles.icon}`}>
                      <PhaseIcon aria-hidden="true" className="size-5" />
                    </span>
                    <div>
                      <p className={`font-mono text-[10px] uppercase tracking-[0.18em] ${styles.label}`}>
                        {phase.phase}
                      </p>
                      <h3
                        id={`process-phase-${phaseIndex}`}
                        className="mt-1.5 text-2xl font-semibold tracking-[-0.04em] text-white"
                      >
                        {phase.label}
                      </h3>
                    </div>
                  </div>
                  {phaseIndex < phases.length - 1 && (
                    <LuArrowDownRight
                      aria-hidden="true"
                      className="mt-2 hidden size-5 shrink-0 text-white/25 lg:block"
                    />
                  )}
                </div>

                <p className="mb-6 min-h-12 text-sm leading-6 text-white/60">
                  {phase.summary}
                </p>

                <ol className="space-y-2.5">
                  {phase.steps.map((step) => {
                    const StepIcon = step.icon;

                    return (
                      <li
                        key={step.number}
                        className={`group rounded-2xl border border-white/[0.08] bg-black/10 p-4 transition-colors ${styles.step}`}
                      >
                        <div className="flex items-start gap-3.5">
                          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/[0.07] text-white/70">
                            <StepIcon aria-hidden="true" className="size-4" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-3">
                              <h4 className="text-sm font-semibold text-white">
                                {step.title}
                              </h4>
                              <span className="font-mono text-[9px] text-white/30">
                                {step.number}
                              </span>
                            </div>
                            <p className="mt-2 text-xs leading-5 text-white/55">
                              {step.description}
                            </p>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </article>
            );
          })}
        </div>

        <div className="mt-6 grid gap-5 rounded-[1.75rem] border border-white/12 bg-white/[0.035] p-5 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:p-6">
          <span className="grid size-12 place-items-center rounded-full border border-brand-amber/25 bg-brand-amber/10 text-brand-amber">
            <LuRefreshCcw aria-hidden="true" className="size-5" />
          </span>
          <div>
            <p className="text-lg font-semibold tracking-[-0.025em] text-white">
              Every release begins the next learning cycle.
            </p>
            <p className="mt-1 text-sm leading-6 text-white/50">
              Real use creates better evidence, and better evidence shapes a stronger next version.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-brand-amber">
            <LuCircleCheckBig aria-hidden="true" className="size-4" />
            Learn continuously
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
