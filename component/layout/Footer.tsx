import { siteConfig } from "@/lib/site";
import logoLight from "@/public/assets/company-logo/quitesolition-logo-white.svg";
import Image from "next/image";
import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import { LuMail } from "react-icons/lu";

const exploreLinks = [
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#expertise" },
  { label: "Selected work", href: "/#work" },
  { label: "Process", href: "/#process" },
  { label: "Testimonials", href: "/#testimonials" },
  { label: "Insights", href: "/#insights" },
];

const socialLinks = [
  {
    label: "LinkedIn",
    href: siteConfig.socials.linkedin,
    icon: FaLinkedinIn,
  },
  {
    label: "Facebook",
    href: siteConfig.socials.facebook,
    icon: FaFacebookF,
  },
  {
    label: "Instagram",
    href: siteConfig.socials.instagram,
    icon: FaInstagram,
  },
  {
    label: "X",
    href: siteConfig.socials.x,
    icon: FaXTwitter,
  },
];

const emailHref = `mailto:${siteConfig.email}?subject=Project%20inquiry`;

const Footer = () => {
  return (
    <footer
      id="site-footer"
      className="relative overflow-hidden bg-ink text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,0.18)_0.7px,transparent_0.7px)] [background-size:24px_24px] [mask-image:linear-gradient(to_bottom,black,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-44 size-[34rem] rounded-full border-[6rem] border-brand/10"
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="flex flex-col items-center gap-6 border-b border-white/12 pb-10 text-center sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:text-left">
          <Link
            href="/"
            aria-label={`${siteConfig.name} — home`}
            className="group inline-flex items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber"
          >
            <Image
              src={logoLight}
              alt={siteConfig.name}
              className="h-12 w-auto transition-transform duration-300 group-hover:scale-[1.02] sm:h-14"
            />
          </Link>

          <div className="flex w-fit items-center gap-3 rounded-full border border-white/10 bg-white/[0.035] px-4 py-2.5">
            <span className="relative flex size-2 shrink-0">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-amber opacity-40" />
              <span className="relative inline-flex size-2 rounded-full bg-brand-amber" />
            </span>
            <p className="text-xs text-white/50">Follow QuiteSolution everywhere</p>
          </div>
        </div>

        <div className="grid gap-8 py-14 text-center sm:grid-cols-2 sm:text-left lg:grid-cols-[1.15fr_0.55fr_0.9fr] lg:gap-10">
          <div className="mx-auto max-w-sm space-y-3 sm:mx-0">
            <p className="text-base leading-7 text-white/75">
              We turn ambitious ideas into reliable software — SaaS
              platforms, AI-powered products, and apps built to last.
            </p>
            <p className="text-sm leading-6 text-white/45">
              QuiteSolution brings product strategy, design, full-stack
              engineering, and AI together under one roof — from the first
              concept to launch and beyond.
            </p>
          </div>

          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-white/30">
              Explore
            </p>
            <nav
              aria-label="Footer navigation"
              className="flex flex-col items-center gap-3 sm:items-start"
            >
              {exploreLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="group flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber"
                >
                  <span className="h-px w-0 bg-brand-amber transition-[width] duration-300 group-hover:w-3" />
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-white/30">
              Connect
            </p>
            <div className="grid grid-cols-2 gap-2">
              {socialLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${item.label} — opens in a new tab`}
                    className="group flex min-w-0 items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.035] px-3 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-soft/50 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber"
                  >
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-white/[0.07] text-white/65 transition-colors duration-300 group-hover:bg-brand group-hover:text-ink">
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                    <span className="truncate text-xs font-medium text-white/65 transition-colors group-hover:text-white">
                      {item.label}
                    </span>
                  </a>
                );
              })}
            </div>

            <a
              href={emailHref}
              className="group mt-2 flex items-center gap-3 rounded-xl border border-brand-amber/20 bg-brand-amber/[0.06] px-3.5 py-3 transition-all duration-300 hover:border-brand-amber/50 hover:bg-brand-amber/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand-amber text-ink">
                <LuMail aria-hidden="true" className="size-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-white/35">
                  Email us
                </span>
                <span className="block truncate text-xs font-medium text-white/75 group-hover:text-white">
                  {siteConfig.email}
                </span>
              </span>
              <span
                aria-hidden="true"
                className="text-sm text-white/25 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-amber"
              >
                ↗
              </span>
            </a>
          </div>
        </div>

        <div className="flex flex-col items-center gap-6 border-t border-white/12 pt-7 text-center text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>

          <Link
            href="#top"
            className="w-fit font-medium uppercase tracking-[0.14em] text-white/50 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber"
          >
            Back to top ↑
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
