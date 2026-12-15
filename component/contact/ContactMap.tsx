import { siteConfig } from "@/lib/site";
import { LuArrowUpRight, LuMapPin } from "react-icons/lu";

const { address } = siteConfig;
// Google can't place the full street address (it lands in the wrong area), so the map
// searches the block instead. Swap in the office's exact coordinates for a precise pin.
const query = encodeURIComponent("Block K, South Banasree, Dhaka");
const embedSrc = `https://www.google.com/maps?q=${query}&z=16&output=embed`;
const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${query}`;

/** Full-width map of the office, with the address card on top of it. */
const ContactMap = () => {
  return (
    <section aria-labelledby="office-heading" className="relative bg-white">
      <div className="relative h-[22rem] w-full sm:h-[28rem] lg:h-[32rem]">
        <iframe
          title={`Map showing the ${siteConfig.name} office in ${address.city}`}
          src={embedSrc}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="absolute inset-0 size-full border-0 grayscale-[35%]"
        />
        {/* Fade the top edge into the white section above. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white to-transparent"
        />
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:bottom-10 lg:px-10">
        <div className="-mt-10 relative rounded-[24px] border border-black/[0.08] bg-white p-5 shadow-[0_30px_80px_-35px_rgba(17,13,7,0.45)] sm:p-6 lg:pointer-events-auto lg:mt-0 lg:max-w-sm">
          <div className="flex items-start gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-ink text-brand-amber">
              <LuMapPin aria-hidden="true" className="size-[18px]" />
            </span>
            <div className="min-w-0">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-ink">
                Our office
              </p>
              <h2 id="office-heading" className="mt-1.5 text-lg font-semibold tracking-[-0.02em] text-ink">
                {siteConfig.name}, {address.city}
              </h2>
              <address className="mt-2 text-sm not-italic leading-6 text-ink/65">
                {address.street}
                <br />
                {address.area}, {address.locality}
                <br />
                {address.city} {address.postalCode}, {address.country}
              </address>
            </div>
          </div>

          <a
            href={directionsHref}
            target="_blank"
            rel="noreferrer"
            className="group mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-brand hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          >
            Get directions
            <LuArrowUpRight
              aria-hidden="true"
              className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactMap;
