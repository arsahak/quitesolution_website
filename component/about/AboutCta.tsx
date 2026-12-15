import Reveal from "@/component/ui/Reveal";
import RollLink from "@/component/ui/RollLink";
import { siteConfig } from "@/lib/site";

const AboutCta = () => {
  return (
    <section aria-labelledby="about-cta-heading" className="bg-home-paper section-py">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[32px] bg-[linear-gradient(150deg,#fbb836_0%,#f7801f_55%,#f5671c_100%)] px-6 py-12 text-ink sm:px-12 sm:py-16">
            <span
              aria-hidden="true"
              className="absolute -right-20 -top-24 -z-10 size-80 rounded-full border-[3.5rem] border-white/20"
            />
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <h2
                  id="about-cta-heading"
                  className="text-balance text-[30px] font-medium leading-[1.15] tracking-[-0.03em] sm:text-[42px]"
                >
                  Have an idea? Let&apos;s build what&apos;s next, together.
                </h2>
                <p className="mt-4 text-base leading-7 text-ink/75">
                  Tell us where you are and where you want to go. We&apos;ll reply with a clear
                  plan and next step — or write to{" "}
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="font-semibold underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
                  >
                    {siteConfig.email}
                  </a>
                  .
                </p>
              </div>
              <RollLink href="/contact" text="Start a project" className="shrink-0" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default AboutCta;
