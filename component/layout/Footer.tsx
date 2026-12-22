import { serviceGroups } from "@/lib/navigation";
import { siteConfig } from "@/lib/site";
import logoLight from "@/public/assets/company-logo/quitesolition-logo-white.svg";
import Image from "next/image";
import Link from "next/link";
import type { IconType } from "react-icons";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import {
  LuArrowUp,
  LuArrowUpRight,
  LuMapPin,
} from "react-icons/lu";

// Products has no page yet, so it shows as plain text until it gets an href.
const companyLinks: { label: string; href?: string }[] = [
  { label: "About", href: "/about" },
  { label: "Products" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
];

const services = serviceGroups
  .flatMap((group) => group.items)
  .filter((service) => service.featured);

const socialLinks: { label: string; href: string; icon: IconType }[] = [
  { label: "Facebook", href: siteConfig.socials.facebook, icon: FaFacebookF },
  { label: "Instagram", href: siteConfig.socials.instagram, icon: FaInstagram },
  { label: "LinkedIn", href: siteConfig.socials.linkedin, icon: FaLinkedinIn },
];

const mapsHref = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

// The country stays in the map search for accuracy; it is not shown on the cards.
const { address, chinaAddress } = siteConfig;
const offices = [
  {
    heading: "Bangladesh office",
    lines: [address.street, address.area, `${address.locality}, ${address.city} ${address.postalCode}`],
    mapQuery: `${address.street}, ${address.area}, ${address.locality}, ${address.city} ${address.postalCode}, ${address.country}`,
  },
  {
    heading: "China office",
    lines: [chinaAddress.street, chinaAddress.area, `${chinaAddress.city} ${chinaAddress.postalCode}`],
    mapQuery: `${chinaAddress.street}, ${chinaAddress.area}, ${chinaAddress.city} ${chinaAddress.postalCode}, ${chinaAddress.country}`,
  },
];

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber";

const columnHeading =
  "mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-brand-amber sm:mb-6";

// Like columnHeading, with less space above the compact office cards.
const officeHeading = "mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-amber";

const footerLink = `group relative inline-flex items-center rounded-sm text-[15px] font-medium text-white/85 transition-colors hover:text-brand-amber ${focusRing}`;

const Footer = () => {
  return (
    <footer id="site-footer" className="relative isolate overflow-hidden bg-[#0a0705] text-white">
        {/* Background: warm glow at the top, fading dot grid. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 h-72 w-[min(56rem,100%)] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(247,128,31,0.55),rgba(247,128,31,0.12)_60%,transparent)] blur-2xl" />
          <div className="absolute inset-0 [background-image:radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:linear-gradient(to_bottom,#000,transparent_55%)]" />
        </div>

        <div className="mx-auto w-full max-w-7xl px-6 pt-12 sm:px-10 sm:pt-20 lg:pt-24">
          {/* Columns */}
          {/* One centred column on phones; left-aligned columns from tablet up. */}
          <div className="grid gap-5 pb-5 text-center sm:grid-cols-2 sm:gap-12 sm:pb-16 sm:text-left lg:grid-cols-[1.25fr_0.95fr_0.7fr_1.3fr] lg:gap-10">
            <div>
              <Link
                href="/"
                aria-label={`${siteConfig.name} — home`}
                className={`inline-flex rounded-sm ${focusRing}`}
              >
                <Image src={logoLight} alt={siteConfig.name} className="h-11 w-auto" />
              </Link>
              <p className="mx-auto mt-4 max-w-sm text-[15px] leading-7 text-white/75 sm:mx-0 sm:mt-6">
                One team for product design, web and mobile apps, AI and custom
                software — plus the SEO, digital marketing and product sourcing
                that help them grow.
              </p>

              <ul className="mt-5 flex justify-center gap-2.5 sm:mt-7 sm:justify-start">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${siteConfig.name} on ${label} (opens in a new tab)`}
                      className={`group/social grid size-11 place-items-center rounded-full border border-white/20 bg-white/[0.06] text-white transition-colors duration-300 hover:border-brand hover:bg-brand hover:text-ink ${focusRing}`}
                    >
                      <span aria-hidden="true" className="relative block size-4 overflow-hidden">
                        <Icon className="absolute inset-0 size-full transition-transform duration-300 group-hover/social:-translate-y-5" />
                        <Icon className="absolute inset-0 size-full translate-y-5 transition-transform duration-300 group-hover/social:translate-y-0" />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <nav aria-label="Services">
              <p className={columnHeading}>Services</p>
              <ul className="grid gap-2.5 sm:gap-3">
                {services.map((service) => (
                  <li key={service.title}>
                    <Link href={service.href} className={footerLink}>
                      {service.title}
                      <LuArrowUpRight
                        aria-hidden="true"
                        className="absolute left-full top-1/2 ml-1.5 size-3.5 -translate-x-1 -translate-y-1/2 text-brand-amber opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                      />
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/#expertise"
                    className={`group inline-flex items-center gap-1.5 rounded-sm text-[15px] font-semibold text-brand-amber transition-colors hover:text-white ${focusRing}`}
                  >
                    All services
                    <LuArrowUpRight
                      aria-hidden="true"
                      className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>
                </li>
              </ul>
            </nav>

            <nav aria-label="Company" className="mt-5 sm:mt-0">
              <p className={columnHeading}>Company</p>
              <ul className="grid gap-2.5 sm:gap-3">
                {companyLinks.map((item) => (
                  <li key={item.label}>
                    {item.href ? (
                      <Link href={item.href} className={footerLink}>
                        {item.label}
                        <LuArrowUpRight
                          aria-hidden="true"
                          className="absolute left-full top-1/2 ml-1.5 size-3.5 -translate-x-1 -translate-y-1/2 text-brand-amber opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                        />
                      </Link>
                    ) : (
                      <span className="text-[15px] font-medium text-white/85">{item.label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </nav>

            <div className="grid gap-6 sm:col-span-2 sm:grid-cols-2 lg:col-span-1 lg:grid-cols-1 lg:gap-5">
              {offices.map((office) => (
                <div key={office.heading}>
                  <p className={officeHeading}>{office.heading}</p>

                  <address className="not-italic">
                    <a
                      href={mapsHref(office.mapQuery)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group relative flex flex-col items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-12 py-3.5 sm:pl-4 transition-colors duration-300 hover:border-brand/50 hover:bg-white/[0.06] sm:flex-row sm:items-start sm:gap-3 ${focusRing}`}
                    >
                      <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-[linear-gradient(150deg,#fbb836_0%,#f7801f_55%,#f5671c_100%)] text-ink">
                        <LuMapPin aria-hidden="true" className="size-3.5" />
                      </span>
                      <span className="flex flex-col items-center text-sm leading-5 sm:items-start">
                        {office.lines.map((line, index) => (
                          <span key={line} className={index === 0 ? "font-semibold text-white" : "text-white/70"}>
                            {line}
                          </span>
                        ))}
                      </span>
                      <span className="sr-only">Open in Google Maps (opens in a new tab)</span>
                      <span
                        aria-hidden="true"
                        className="absolute right-3 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-full border border-white/15 text-brand-amber transition-colors duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-ink"
                      >
                        <LuArrowUpRight className="size-3.5" />
                      </span>
                    </a>
                  </address>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom bar */}
          <div className="flex flex-col items-center gap-4 border-t border-white/10 py-6 sm:gap-5 sm:py-7 text-center text-sm font-medium text-white/65 sm:flex-row sm:justify-between sm:text-left">
            <p>
              © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
            </p>
            <Link
              href="#top"
              className={`group inline-flex items-center gap-2.5 rounded-full font-medium text-white/85 transition-colors hover:text-brand-amber ${focusRing}`}
            >
              Back to top
              <span className="grid size-9 place-items-center rounded-full border border-white/25 transition-colors duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-ink">
                <LuArrowUp aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          </div>
        </div>

        {/* Oversized wordmark, cut off by the bottom edge */}
        <p
          aria-hidden="true"
          className="pointer-events-none -mb-[0.22em] select-none whitespace-nowrap text-center text-[clamp(3.5rem,13.5vw,14rem)] font-semibold leading-none tracking-[-0.06em] text-transparent bg-gradient-to-b from-white/[0.16] from-10% to-transparent to-85% bg-clip-text"
        >
          {siteConfig.name}
        </p>
    </footer>
  );
};

export default Footer;
