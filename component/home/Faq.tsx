import Reveal from "@/component/ui/Reveal";
import FaqList from "./FaqList";
import RollLink from "@/component/ui/RollLink";
import { Eyebrow } from "@/component/ui/SectionHeader";
import { serviceGroups, sourcingCountries } from "@/lib/navigation";
import { siteConfig } from "@/lib/site";

const serviceCount = serviceGroups.reduce((count, group) => count + group.items.length, 0);
const serviceAreas = serviceGroups.map((group) => group.label.toLowerCase());

const faqs: { question: string; answer: string }[] = [
  {
    question: "What services does QuiteSolution offer?",
    answer: `We offer ${serviceCount} services in ${serviceAreas.length} areas: ${serviceAreas.slice(0, -1).join(", ")} and ${serviceAreas.at(-1)}. That covers web, mobile and desktop apps, AI, custom software, MVPs and SaaS, product, UI/UX and graphic design, dedicated teams, SEO and digital marketing, and product sourcing. You can pick one service or combine several with the same team.`,
  },
  {
    question: "How do we get started?",
    answer:
      "Tell us about your idea through the contact form. We'll set up a first call to understand your goals, users and constraints. After that call you get a clear proposal and plan, so you know what we'll build and in which steps.",
  },
  {
    question: "Do you work with clients outside Bangladesh?",
    answer:
      "Yes. Our team is based in Dhaka, works remote-first with businesses around the world and is available 24/7. You get one point of contact and regular progress updates, whatever your time zone.",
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
    question: "Which countries do you source products from?",
    answer: `We source products from ${sourcingCountries.slice(0, -1).join(", ")} and ${sourcingCountries.at(-1)}. We find and vet manufacturers, negotiate prices, check quality and help with logistics and fulfilment, so you get the right product from a supplier you can trust.`,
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
      className="bg-home-paper section-pt sm:pb-16"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:px-10">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <div className="flex flex-col items-center gap-5 text-center sm:items-start sm:text-left">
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

        <FaqList faqs={faqs} />
      </div>
    </section>
  );
};

export default Faq;
