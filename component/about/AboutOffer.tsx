import Reveal from "@/component/ui/Reveal";
import RollLink from "@/component/ui/RollLink";
import SectionHeader from "@/component/ui/SectionHeader";
import { products, serviceGroups } from "@/lib/navigation";
import Link from "next/link";
import ServiceBento from "./ServiceBento";
import { LuArrowUpRight } from "react-icons/lu";

const areaWords = ["one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
const areaCount = areaWords[serviceGroups.length - 1] ?? String(serviceGroups.length);

const brandTile =
  "grid size-10 shrink-0 place-items-center rounded-xl bg-[linear-gradient(150deg,#fbb836_0%,#f7801f_55%,#f5671c_100%)] text-ink";

/** What we do for clients (services), then what we build for ourselves (products). */
const AboutOffer = () => {
  return (
    <section
      aria-labelledby="about-offer-heading"
      className="relative isolate overflow-hidden bg-[#0a0705] section-py text-white"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 top-0 size-[34rem] rounded-full bg-brand/15 blur-[130px]" />
        <div className="absolute -right-40 bottom-0 size-[30rem] rounded-full bg-brand-amber/10 blur-[130px]" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeader
            id="about-offer-heading"
            tone="dark"
            eyebrow="What we do"
            title={
              <>
                Services for your business —{" "}
                <span className="text-white/45">and products of our own.</span>
              </>
            }
            description={`We build for clients across ${areaCount} practice areas, and we put the same craft into the products we build and run ourselves.`}
            action={<RollLink href="/#expertise" text="Explore services" variant="light" />}
          />
        </Reveal>

        <ServiceBento />

        {products.length > 0 && (
          <div className="mt-10 sm:mt-12">
            <Reveal>
              <h3 className="text-2xl font-medium tracking-[-0.025em] text-white sm:text-3xl">
                Our products
              </h3>
              <p className="mt-2 max-w-xl text-[15px] leading-7 text-white/65">
                Platforms we design, build and run ourselves — shaped by the same lessons we bring
                to client work.
              </p>
            </Reveal>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((product, index) => {
                const external = product.href.startsWith("http");

                return (
                  <Reveal as="li" key={product.name} delay={(index % 4) * 80}>
                    <Link
                      href={product.href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      className="group flex h-full items-start gap-4 rounded-[20px] bg-white p-5 text-ink transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgba(247,128,31,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                    >
                      <span className={brandTile}>
                        <product.icon aria-hidden="true" className="size-[18px]" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center justify-between gap-2 text-base font-semibold">
                          {product.name}
                          <LuArrowUpRight
                            aria-hidden="true"
                            className="size-4 text-brand-ink opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                          />
                        </span>
                        <span className="mt-1 block text-[13px] leading-5 text-[#6f6c64]">
                          {product.description}
                        </span>
                      </span>
                    </Link>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
};

export default AboutOffer;
