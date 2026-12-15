import FaqList from "@/component/home/FaqList";
import Reveal from "@/component/ui/Reveal";
import RollLink from "@/component/ui/RollLink";
import SectionHeader, { Eyebrow } from "@/component/ui/SectionHeader";
import { serviceGroups } from "@/lib/navigation";
import type { ServicePage } from "@/lib/services";
import { siteConfig } from "@/lib/site";
import Link from "next/link";
import { LuArrowUpRight, LuCheck } from "react-icons/lu";

const container = "mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10";

/** The kinds of project this service covers. */
export const ServiceOfferings = ({ service }: { service: ServicePage }) => (
  <section aria-labelledby="offerings-heading" className="section-py">
    <div className={container}>
      <Reveal>
        <SectionHeader
          id="offerings-heading"
          eyebrow="What we build"
          title={
            <>
              {service.offerings.heading.main}{" "}
              <span className="text-[#9a978e]">{service.offerings.heading.muted}</span>
            </>
          }
          description={service.offerings.description}
        />
      </Reveal>

      <div className="section-gap grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {service.offerings.items.map((item, index) => {
          const Icon = item.icon;

          return (
            <Reveal key={item.title} delay={(index % 3) * 80}>
              <div className="group relative flex h-full flex-col rounded-[28px] border border-black/[0.08] bg-white p-6 transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_28px_60px_-30px_rgba(17,13,7,0.35)] sm:p-7">
                <div className="flex items-start justify-between">
                  <span className="grid size-12 place-items-center rounded-2xl bg-ink text-brand-amber transition-colors duration-300 group-hover:bg-[linear-gradient(135deg,#fbb836_0%,#f7801f_55%,#f0601a_100%)] group-hover:text-ink">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#b5b2a8]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-8 text-xl font-medium tracking-[-0.02em] text-ink">{item.title}</h3>
                <p className="mt-2.5 text-[15px] leading-7 text-[#6f6c64]">{item.description}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);

/** What comes with every project, on a dark panel. */
export const ServiceIncluded = ({ service }: { service: ServicePage }) => (
  <section id="included" aria-labelledby="included-heading" className="section-py scroll-mt-24">
    <div className={container}>
      <Reveal>
        <div className="relative isolate overflow-hidden rounded-[32px] bg-[#0b0805] px-6 py-12 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 [background-image:radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:linear-gradient(to_bottom,#000,transparent_70%)]"
          />
          <div
            aria-hidden="true"
            className="absolute -right-24 -top-24 -z-10 size-72 rounded-full bg-brand/25 blur-[90px]"
          />

          <SectionHeader
            id="included-heading"
            tone="dark"
            eyebrow="What's included"
            title={
              <>
                {service.included.heading.main}{" "}
                <span className="text-white/45">{service.included.heading.muted}</span>
              </>
            }
          />

          <ul className="section-gap grid gap-px overflow-hidden rounded-[24px] border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {service.included.items.map((item) => {
              const Icon = item.icon;

              return (
                <li key={item.title} className="bg-[#0b0805] p-6">
                  <span className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/[0.05] text-brand-amber">
                    <Icon aria-hidden="true" className="size-[18px]" />
                  </span>
                  <h3 className="mt-5 text-base font-medium text-white">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-white/55">{item.description}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </Reveal>
    </div>
  </section>
);

/** Four steps from first call to launch. */
export const ServiceProcess = ({ service }: { service: ServicePage }) => (
  <section aria-labelledby="process-heading" className="section-py">
    <div className={container}>
      <Reveal>
        <SectionHeader
          id="process-heading"
          eyebrow="How we work"
          title={
            <>
              A clear process,{" "}
              <span className="text-[#9a978e]">from first call to launch.</span>
            </>
          }
          description="You always know what's happening, what's next and what you need to review."
        />
      </Reveal>

      <ol className="section-gap grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {service.process.map((step, index) => (
          <Reveal as="li" key={step.title} delay={index * 80}>
            <div className="relative flex h-full flex-col rounded-[28px] border border-black/[0.08] bg-white p-6">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-[linear-gradient(135deg,#fbb836_0%,#f7801f_55%,#f0601a_100%)] font-mono text-xs font-bold text-ink">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {index < service.process.length - 1 && (
                  <span aria-hidden="true" className="h-px flex-1 bg-[repeating-linear-gradient(90deg,rgba(17,13,7,0.18)_0_6px,transparent_6px_12px)]" />
                )}
              </div>
              <h3 className="mt-6 text-xl font-medium tracking-[-0.02em] text-ink">{step.title}</h3>
              <p className="mt-2.5 text-[15px] leading-7 text-[#6f6c64]">{step.description}</p>
              <ul className="mt-auto flex flex-wrap gap-2 pt-6">
                {step.deliverables.map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full bg-home-tint px-3 py-1 text-xs font-medium text-brand-ink"
                  >
                    <LuCheck aria-hidden="true" className="size-3" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </ol>
    </div>
  </section>
);

/** Tools we use, as a row of logo chips. */
export const ServiceStack = ({ service }: { service: ServicePage }) => (
  <section aria-labelledby="stack-heading" className="section-py">
    <div className={container}>
      <Reveal>
        <div className="flex flex-col gap-8 rounded-[32px] border border-black/[0.08] bg-white p-6 sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
          <div className="max-w-sm shrink-0">
            <Eyebrow>{service.stack.eyebrow ?? "Tools we use"}</Eyebrow>
            <h2
              id="stack-heading"
              className="mt-5 text-[26px] font-medium leading-[1.2] tracking-[-0.025em] text-ink sm:text-[32px]"
            >
              {service.stack.title}
            </h2>
          </div>
          <ul className="flex flex-wrap gap-2.5 lg:justify-end">
            {service.stack.items.map((tool) => {
              const Icon = tool.icon;

              return (
                <li
                  key={tool.name}
                  className="inline-flex items-center gap-2.5 rounded-full border border-black/[0.08] bg-[#faf9f6] px-4 py-2.5 text-sm font-medium text-ink"
                >
                  {Icon ? (
                    <Icon aria-hidden="true" className="size-4" />
                  ) : (
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />
                  )}
                  {tool.name}
                </li>
              );
            })}
          </ul>
        </div>
      </Reveal>
    </div>
  </section>
);

/** Questions about this service, with FAQPage structured data. */
export const ServiceFaq = ({ service }: { service: ServicePage }) => {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
    <section aria-labelledby="service-faq-heading" className="section-py">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <div className={`${container} grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16`}>
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <div className="flex flex-col items-center gap-5 text-center sm:items-start sm:text-left">
            <Eyebrow>FAQ</Eyebrow>
            <h2
              id="service-faq-heading"
              className="text-balance text-[28px] font-medium leading-[1.25] tracking-[-0.025em] text-ink sm:text-[36px] lg:text-[42px]"
            >
              {service.title} —{" "}
              <span className="text-[#9a978e]">your questions, answered.</span>
            </h2>
            <p className="max-w-md text-base leading-7 text-[#5d5b54]">
              Have a question that isn&apos;t here? Email{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-medium text-ink underline decoration-brand/50 underline-offset-4 transition-colors hover:text-brand-ink"
              >
                {siteConfig.email}
              </a>
              .
            </p>
            <RollLink href="/contact" text="Ask us anything" className="mt-1" />
          </div>
        </Reveal>

        <FaqList faqs={service.faqs} />
      </div>
    </section>
  );
};

const allServices = serviceGroups.flatMap((group) => group.items);

/** Links to other services that pair well with this one. */
export const ServiceRelated = ({ service }: { service: ServicePage }) => {
  const related = service.related.flatMap(
    (title) => allServices.find((item) => item.title === title) ?? [],
  );
  if (related.length === 0) return null;

  return (
    <section aria-labelledby="related-heading" className="section-py">
      <div className={container}>
        <Reveal>
          <SectionHeader
            id="related-heading"
            eyebrow="Related services"
            title={
              <>
                Pairs well with{" "}
                <span className="text-[#9a978e]">{service.title}.</span>
              </>
            }
          />
        </Reveal>

        <div className="section-gap grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal key={item.title} delay={index * 80}>
                <Link
                  href={item.href}
                  className="group flex h-full flex-col rounded-[24px] border border-black/[0.08] bg-white p-5 transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_24px_50px_-30px_rgba(17,13,7,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid size-10 place-items-center rounded-xl bg-home-tint text-brand-ink">
                      <Icon aria-hidden="true" className="size-[18px]" />
                    </span>
                    <LuArrowUpRight
                      aria-hidden="true"
                      className="size-4 text-[#b5b2a8] transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-ink"
                    />
                  </div>
                  <h3 className="mt-5 text-base font-medium text-ink">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-[#6f6c64]">{item.description}</p>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
