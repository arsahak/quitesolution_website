import InsightCard from "@/component/insights/InsightCard";
import Reveal from "@/component/ui/Reveal";
import RollLink from "@/component/ui/RollLink";
import { Eyebrow } from "@/component/ui/SectionHeader";
import {
  formatArticleDate,
  sampleInsights,
  type ArticleBlock,
  type SampleInsight,
} from "@/lib/sampleInsights";
import companyIcon from "@/public/assets/company-logo/company-icon.png";
import Image from "next/image";
import Link from "next/link";
import { LuArrowLeft, LuCheck, LuClock, LuLightbulb } from "react-icons/lu";

const headingId = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const brandGradient = "bg-[linear-gradient(150deg,#fbb836_0%,#f7801f_55%,#f5671c_100%)]";

const Block = ({ block }: { block: ArticleBlock }) => {
  switch (block.type) {
    case "p":
      return <p className="mt-5 text-[17px] leading-8 text-[#3b3933]">{block.text}</p>;

    case "h2":
      return (
        <h2
          id={headingId(block.text)}
          className="mt-14 scroll-mt-32 text-2xl font-medium leading-snug tracking-[-0.02em] text-ink sm:text-[28px]"
        >
          {block.text}
        </h2>
      );

    case "list":
      return (
        <ul className="mt-6 space-y-3.5">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3.5 text-[17px] leading-7 text-[#3b3933]">
              <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-lg bg-home-tint text-brand-ink">
                <LuCheck aria-hidden="true" className="size-3.5" strokeWidth={3} />
              </span>
              {item}
            </li>
          ))}
        </ul>
      );

    case "steps":
      return (
        <ol className="mt-7 grid gap-3">
          {block.items.map((step, index) => (
            <li
              key={step.title}
              className="flex gap-4 rounded-[22px] border border-black/[0.08] bg-white p-5 sm:p-6"
            >
              <span
                className={`grid size-10 shrink-0 place-items-center rounded-xl text-sm font-bold text-ink ${brandGradient}`}
              >
                {index + 1}
              </span>
              <div>
                <p className="text-[17px] font-semibold text-ink">{step.title}</p>
                <p className="mt-1.5 text-[15px] leading-7 text-[#5d5b54]">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      );

    case "callout":
      return (
        <aside className="relative isolate mt-10 overflow-hidden rounded-[24px] bg-[#0a0705] p-6 text-white sm:p-8">
          <span
            aria-hidden="true"
            className="absolute -right-12 -top-12 -z-10 size-48 rounded-full bg-brand/35 blur-3xl"
          />
          <div className="flex items-center gap-3">
            <span className={`grid size-10 place-items-center rounded-xl text-ink ${brandGradient}`}>
              <LuLightbulb aria-hidden="true" className="size-5" />
            </span>
            <p className="text-lg font-semibold">{block.title}</p>
          </div>
          <p className="mt-4 text-[17px] leading-8 text-white/80">{block.text}</p>
        </aside>
      );

    case "quote":
      return (
        <blockquote className="mt-10 border-l-4 border-brand pl-6 text-2xl font-medium leading-snug tracking-[-0.02em] text-ink sm:text-[28px]">
          “{block.text}”
        </blockquote>
      );
  }
};

/** Full article page for the in-house sample insights. */
const SampleInsightArticle = ({ insight }: { insight: SampleInsight }) => {
  const sections = insight.body.filter(
    (block): block is Extract<ArticleBlock, { type: "h2" }> => block.type === "h2",
  );
  const more = sampleInsights.filter((item) => item.slug !== insight.slug);

  return (
    <article className="bg-background pb-16 sm:pb-24">
      {/* Header */}
      <header className="mx-auto w-full max-w-7xl px-5 pt-6 sm:px-8 sm:pt-10 lg:px-10">
        <Link
          href="/insights"
          className="group inline-flex items-center gap-2 rounded-full text-[15px] font-medium text-[#5d5b54] transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
        >
          <LuArrowLeft
            aria-hidden="true"
            className="size-4 transition-transform duration-300 group-hover:-translate-x-1"
          />
          All insights
        </Link>

        <div className="mt-8 max-w-4xl">
          <Eyebrow>{insight.category}</Eyebrow>
          <h1 className="mt-6 text-balance text-[34px] font-medium leading-[1.15] tracking-[-0.03em] text-ink sm:text-5xl lg:text-[56px]">
            {insight.title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#5d5b54] sm:text-xl">
            {insight.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-[15px] text-[#5d5b54]">
            <span className="inline-flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-full bg-ink">
                <Image src={companyIcon} alt="" sizes="22px" className="size-[22px]" />
              </span>
              <span className="font-semibold text-ink">QuiteSolution Team</span>
            </span>
            <span aria-hidden="true" className="hidden h-4 w-px bg-black/15 sm:block" />
            <time dateTime={insight.date}>{formatArticleDate(insight.date)}</time>
            <span aria-hidden="true" className="hidden h-4 w-px bg-black/15 sm:block" />
            <span className="inline-flex items-center gap-1.5">
              <LuClock aria-hidden="true" className="size-4 text-brand-ink" />
              {insight.readTime}
            </span>
          </div>
        </div>

        <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-[28px] bg-home-tint sm:mt-12">
          <Image
            src={insight.image}
            alt=""
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1200px"
            className="object-cover"
          />
        </div>
      </header>

      {/* Body */}
      <div className="mx-auto mt-12 grid w-full max-w-7xl gap-12 px-5 sm:mt-16 sm:px-8 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-16 lg:px-10">
        <div className="max-w-3xl">
          {insight.body.map((block, index) => (
            <Block key={index} block={block} />
          ))}

          <section
            aria-labelledby="takeaways-heading"
            className="mt-14 rounded-[28px] border border-brand/20 bg-home-tint p-6 sm:p-8"
          >
            <h2 id="takeaways-heading" className="text-2xl font-medium tracking-[-0.02em] text-ink">
              Key takeaways
            </h2>
            <ul className="mt-5 space-y-3.5">
              {insight.takeaways.map((item) => (
                <li key={item} className="flex gap-3.5 text-[17px] leading-7 text-[#3b3933]">
                  <span className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-lg text-ink ${brandGradient}`}>
                    <LuCheck aria-hidden="true" className="size-3.5" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="lg:sticky lg:top-32 lg:self-start">
          <nav
            aria-label="On this page"
            className="hidden rounded-[24px] border border-black/[0.08] bg-white p-6 lg:block"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-ink">
              On this page
            </p>
            <ol className="mt-4 space-y-1">
              {sections.map((section, index) => (
                <li key={section.text}>
                  <a
                    href={`#${headingId(section.text)}`}
                    className="flex gap-3 rounded-xl px-2 py-2 text-[15px] leading-6 text-[#5d5b54] transition-colors hover:bg-home-tint hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                  >
                    <span className="font-mono text-xs leading-6 text-[#b5b2a9]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {section.text}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="relative isolate mt-4 overflow-hidden rounded-[24px] bg-[#0a0705] p-6 text-white">
            <span
              aria-hidden="true"
              className="absolute -bottom-16 -right-10 -z-10 size-44 rounded-full bg-brand/40 blur-3xl"
            />
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-amber">
              Work with us
            </p>
            <p className="mt-3 text-xl font-medium leading-snug">
              Want help putting this into practice?
            </p>
            <p className="mt-2 text-[15px] leading-6 text-white/65">
              Tell us about your project and we&apos;ll suggest a clear next step.
            </p>
            <RollLink href="/contact" text="Start a project" variant="light" className="mt-6 w-full" />
          </div>
        </aside>
      </div>

      {/* More insights */}
      <section aria-labelledby="more-insights" className="mx-auto mt-20 w-full max-w-7xl px-5 sm:mt-28 sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Keep reading</Eyebrow>
            <h2 id="more-insights" className="mt-5 text-[28px] font-medium tracking-[-0.025em] text-ink sm:text-[36px]">
              More insights
            </h2>
          </div>
          <RollLink href="/insights" text="View all insights" />
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {more.map((item, index) => (
            <Reveal key={item.slug} delay={index * 80}>
              <InsightCard
                insight={{
                  key: item.slug,
                  href: `/insights/${item.slug}`,
                  title: item.title,
                  description: item.description,
                  category: item.category,
                  date: formatArticleDate(item.date),
                  image: item.image,
                }}
              />
            </Reveal>
          ))}
        </div>
      </section>
    </article>
  );
};

export default SampleInsightArticle;
