import { Eyebrow } from "@/component/ui/SectionHeader";
import { siteConfig } from "@/lib/site";
import type { ReactNode } from "react";
import { LuCalendar, LuMail } from "react-icons/lu";

export type LegalSection = {
  id: string;
  title: string;
  content: ReactNode;
};

/**
 * Shared layout for legal pages: title, a sticky table of contents
 * and numbered sections, with a contact box at the end.
 */
const LegalPage = ({
  title,
  intro,
  updated,
  sections,
}: {
  title: string;
  intro: ReactNode;
  /** Human-readable date the document last changed, e.g. "15 December 2026". */
  updated: string;
  sections: LegalSection[];
}) => {
  return (
    <div className="bg-home-paper">
      <header className="section-py border-b border-black/[0.06]">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-start gap-5 px-5 sm:px-8 lg:px-10">
          <Eyebrow>Legal</Eyebrow>
          <h1 className="text-balance text-[34px] font-medium leading-[1.12] tracking-[-0.035em] text-ink sm:text-5xl">
            {title}
          </h1>
          <div className="max-w-2xl text-base leading-7 text-[#5d5b54]">{intro}</div>
          <p className="inline-flex items-center gap-2 rounded-full bg-home-tint px-3.5 py-1.5 text-sm font-medium text-brand-ink">
            <LuCalendar aria-hidden="true" className="size-4" />
            Last updated: {updated}
          </p>
        </div>
      </header>

      <div className="section-py">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16 lg:px-10">
          <nav aria-label="On this page" className="hidden lg:block">
            <div className="sticky top-32">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9a978e]">
                On this page
              </p>
              <ol className="mt-4 flex flex-col gap-1 border-l border-black/[0.08]">
                {sections.map((section, index) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="-ml-px flex gap-2.5 border-l border-transparent py-1.5 pl-4 text-sm text-[#5d5b54] transition-colors hover:border-brand hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                    >
                      <span className="font-mono text-[#b5b2a9]">{String(index + 1).padStart(2, "0")}</span>
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          <article className="flex min-w-0 flex-col gap-4">
            {sections.map((section, index) => (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`${section.id}-heading`}
                className="scroll-mt-32 rounded-[24px] border border-black/[0.08] bg-white p-6 sm:p-8"
              >
                <h2
                  id={`${section.id}-heading`}
                  className="flex items-baseline gap-3 text-xl font-medium tracking-[-0.02em] text-ink sm:text-2xl"
                >
                  <span className="font-mono text-sm text-brand-ink">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {section.title}
                </h2>
                <div className="prose prose-neutral mt-4 max-w-none text-[15px] leading-7 text-[#5d5b54] prose-p:my-3 prose-a:font-medium prose-a:text-brand-ink prose-a:underline-offset-4 prose-strong:text-ink prose-li:my-1 prose-ul:my-3">
                  {section.content}
                </div>
              </section>
            ))}

            <aside className="relative isolate mt-4 overflow-hidden rounded-[24px] bg-[#0a0705] p-6 text-white sm:p-8">
              <span
                aria-hidden="true"
                className="absolute -right-12 -top-12 -z-10 size-48 rounded-full bg-brand/30 blur-3xl"
              />
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-lg font-medium">Questions about this page?</p>
                  <p className="mt-1 text-sm text-white/65">
                    Write to us and we&apos;ll get back to you.
                  </p>
                </div>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-brand-amber focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0705]"
                >
                  <LuMail aria-hidden="true" className="size-4" />
                  {siteConfig.email}
                </a>
              </div>
            </aside>
          </article>
        </div>
      </div>
    </div>
  );
};

export default LegalPage;
