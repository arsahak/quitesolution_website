import Reveal from "@/component/ui/Reveal";
import RollLink from "@/component/ui/RollLink";
import { Eyebrow } from "@/component/ui/SectionHeader";
import { serviceGroups } from "@/lib/navigation";
import { siteConfig } from "@/lib/site";
import { LuPlus } from "react-icons/lu";

const serviceCount = serviceGroups.reduce((count, group) => count + group.items.length, 0);
const serviceAreas = serviceGroups.map((group) => group.label.toLowerCase());

const faqs: { question: string; answer: string }[] = [
  {
    question: "What services does QuiteSolution offer?",
    answer: `We offer ${serviceCount} services in ${serviceAreas.length} areas: ${serviceAreas.slice(0, -1).join(", ")} and ${serviceAreas.at(-1)}. That covers web and mobile apps, AI, custom software, MVPs and SaaS, product and UI/UX design, dedicated teams, SEO and digital marketing, and product sourcing. You can pick one service or combine several with the same team.`,
  },
  {
    question: "How do we get started?",
    answer:
      "Tell us about your idea through the contact form. We'll set up a first call to understand your goals, users and constraints. After that call you get a clear proposal and plan, so you know what we'll build and in which steps.",
  },
  {
    question: "Do you work with clients outside Bangladesh?",
    answer:
      "Yes. Our team is based in Dhaka (GMT+6) and works remote-first with businesses around the world. You get one point of contact and regular progress updates, whatever your time zone.",
  },
  {
    question: "Can you build an MVP first and scale it later?",
    answer:
      "Yes, that's how we prefer to work. We ship the core flow first, test it with real users, and then add features in small, testable steps. The architecture is planned from day one so the product can grow into a full SaaS platform.",
  },
  {
    question: "Do you add AI to an existing product?",
    answer:
      "Yes. We build practical AI features such as RAG chatbots, agents and automation, either as a new product or added to software you already have.",
  },
  {
    question: "What happens after launch?",
    answer:
      "We stay with you. We watch how the product is used, fix issues, keep it fast and secure, and ship new features. When you're ready to grow, our SEO and digital marketing team can help the product find its market.",
  },
  {
    question: "Can I hire a dedicated team?",
    answer:
      "Yes. Through our Dedicated Teams service you can bring in outsourced developers or add senior people to your own team, for as long as you need them.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

const Faq = () => {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-home-paper py-16 sm:py-24 lg:py-28"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:px-10">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <div className="flex flex-col items-start gap-5">
            <Eyebrow>FAQ</Eyebrow>
            <h2
              id="faq-heading"
              className="text-balance text-[28px] font-medium leading-[1.25] tracking-[-0.025em] text-ink sm:text-[36px] lg:text-[42px]"
            >
              Questions we hear often —{" "}
              <span className="text-[#9a978e]">answered.</span>
            </h2>
            <p className="max-w-md text-base leading-7 text-[#5d5b54]">
              Can&apos;t find what you&apos;re looking for? Send us a message or email{" "}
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

        <ul className="flex flex-col gap-3">
          {faqs.map(({ question, answer }, index) => (
            <Reveal as="li" key={question} delay={index * 60}>
              <details
                name="faq"
                open={index === 0}
                className="group rounded-[22px] border border-black/[0.08] bg-white transition-[border-color,box-shadow] duration-300 open:border-brand/40 open:shadow-[0_24px_50px_-30px_rgba(17,13,7,0.35)] hover:border-brand/30"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-[22px] px-5 py-5 text-left text-[17px] font-medium leading-snug tracking-[-0.01em] text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:px-7 sm:py-6 sm:text-lg [&::-webkit-details-marker]:hidden">
                  {question}
                  <span
                    aria-hidden="true"
                    className="grid size-9 shrink-0 place-items-center rounded-full bg-home-tint text-brand-ink transition-[rotate,background-color,color] duration-300 group-open:rotate-45 group-open:bg-[linear-gradient(150deg,#fbb836_0%,#f7801f_55%,#f5671c_100%)] group-open:text-ink"
                  >
                    <LuPlus className="size-4" />
                  </span>
                </summary>
                <p className="px-5 pb-6 text-[15px] leading-7 text-[#5d5b54] sm:px-7 sm:pr-20">
                  {answer}
                </p>
              </details>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Faq;
