"use client";

import RollText from "@/component/ui/RollText";
import {
  megaMenuColumns,
  navigation,
  products,
  serviceGroups,
  type MenuId,
} from "@/lib/navigation";
import { siteConfig } from "@/lib/site";
import companyIcon from "@/public/assets/company-logo/company-icon.png";
import logoDark from "@/public/assets/company-logo/quitesoliton-logo-black.svg";
import logoLight from "@/public/assets/company-logo/quitesolition-logo-white.svg";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { servicePages, serviceUrl } from "@/lib/services";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import type { IconType } from "react-icons";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import { LuArrowUpRight, LuChevronDown, LuSparkles } from "react-icons/lu";

const SCROLL_THRESHOLD = 50;

// Pages whose first section runs under the floating header and pads itself.
const fullBleedPages = ["/", "/contact", "/about", "/insights"];

// Pages that start with a bright section, where the transparent header would be hard to read.
const pillPages = ["/contact", "/about", "/insights"];

// Service pages live at top-level slugs and all start with a dark hero.
const servicePaths = servicePages.map((service) => serviceUrl(service.slug));

// Pages outside the home page that map to a nav item.
const routeSections: [prefix: string, id: string][] = [
  ["/about", "about"],
  ["/insights", "insights"],
  ["/contact", "contact"],
];

const groupsById = new Map(serviceGroups.map((group) => [group.id, group]));
const megaColumns = megaMenuColumns.map((ids) =>
  ids.flatMap((id) => groupsById.get(id) ?? []),
);

const socials: { label: string; href: string; icon: IconType }[] = [
  { label: "Facebook", href: siteConfig.socials.facebook, icon: FaFacebookF },
  { label: "Instagram", href: siteConfig.socials.instagram, icon: FaInstagram },
  { label: "LinkedIn", href: siteConfig.socials.linkedin, icon: FaLinkedinIn },
];

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand";

/** Icon that slides out and is replaced by a copy sliding in. */
const SwapIcon = ({
  icon: Icon,
  group,
  direction,
  className = "size-4",
}: {
  icon: IconType;
  group: "item" | "social";
  direction: "up" | "diagonal";
  className?: string;
}) => {
  const hover =
    group === "item"
      ? {
          out:
            direction === "up"
              ? "group-hover/item:-translate-y-6"
              : "group-hover/item:translate-x-6 group-hover/item:-translate-y-6",
          in: "group-hover/item:translate-x-0 group-hover/item:translate-y-0",
        }
      : {
          out:
            direction === "up"
              ? "group-hover/social:-translate-y-6 group-focus-visible/social:-translate-y-6"
              : "group-hover/social:translate-x-6 group-hover/social:-translate-y-6",
          in: "group-hover/social:translate-x-0 group-hover/social:translate-y-0 group-focus-visible/social:translate-y-0",
        };
  const start = direction === "up" ? "translate-y-6" : "-translate-x-6 translate-y-6";

  return (
    <span aria-hidden="true" className={`relative block overflow-hidden ${className}`}>
      <Icon
        className={`absolute inset-0 size-full transition-transform duration-300 ease-in-out ${hover.out}`}
      />
      <Icon
        className={`absolute inset-0 size-full transition-transform duration-300 ease-in-out ${start} ${hover.in}`}
      />
    </span>
  );
};

/** Dark pill with a gradient edge, used for the socials group and menu button. */
const GradientPill = ({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) => (
  <div className={`relative isolate h-10 items-center rounded-full ${className}`}>
    <span
      aria-hidden="true"
      className="absolute -inset-0.5 -z-10 rounded-full bg-gradient-to-l from-white/20 from-15% to-brand"
    />
    <span aria-hidden="true" className="absolute inset-0 -z-10 rounded-full bg-ink" />
    {children}
  </div>
);

const Navbar = () => {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [activeSection, setActiveSection] = useState("");
  const [openMenu, setOpenMenu] = useState<MenuId | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<MenuId | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hoverPill, setHoverPill] = useState<{ left: number; width: number } | null>(null);

  const headerRef = useRef<HTMLElement>(null);
  const menuTriggerRefs = useRef<Partial<Record<MenuId, HTMLButtonElement | null>>>({});
  const mobileTriggerRef = useRef<HTMLButtonElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);
  const progressRef = useRef<HTMLSpanElement>(null);
  const servicesPanelId = useId();
  const productsPanelId = useId();
  const panelIds: Record<MenuId, string> = {
    services: servicesPanelId,
    products: productsPanelId,
  };
  const mobilePanelId = useId();

  // Mobile menu rows fade and slide in one after another as the panel opens,
  // and all fade out together when it closes.
  const mobileReveal = (index: number) => ({
    className: `transition-[opacity,translate] ease-out motion-reduce:transition-none ${
      mobileOpen ? "translate-y-0 opacity-100 duration-400" : "-translate-y-1.5 opacity-0 duration-150"
    }`,
    style: { transitionDelay: mobileOpen ? `${80 + index * 45}ms` : "0ms" },
  });

  const servicesOpen = openMenu === "services";
  const productsOpen = openMenu === "products";

  // The header is a dark pill once scrolled, and always on pages with a bright top section.
  const isServicePage = servicePaths.includes(pathname);
  // Single insight pages open with their own dark hero, like the Insights page.
  const isInsightArticle = pathname.startsWith("/insights/");
  const isPill = scrolled || isServicePage || isInsightArticle || pillPages.includes(pathname);

  // Light text over the dark home hero, and inside the dark pill.
  const onDark = isHome || isPill;

  const currentSection = isHome
    ? activeSection
    : isServicePage
      ? "expertise"
      : (routeSections.find(([prefix]) => pathname.startsWith(prefix))?.[1] ?? "");

  const closeAll = () => {
    window.clearTimeout(hoverTimer.current);
    setOpenMenu(null);
    setMobileOpen(false);
    setMobileSubmenu(null);
  };

  // Hover opens a menu for mouse users; touch and keyboard use click.
  const onMenuPointerEnter = (menu: MenuId) => (event: ReactPointerEvent) => {
    if (event.pointerType !== "mouse") return;
    window.clearTimeout(hoverTimer.current);
    setOpenMenu(menu);
  };

  const onMenuPointerLeave = (event: ReactPointerEvent) => {
    if (event.pointerType !== "mouse") return;
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setOpenMenu(null), 160);
  };

  // Active section: follow the URL hash and the section in view.
  useEffect(() => {
    const updateFromHash = () => {
      const sectionId = window.location.hash.slice(1);
      if (navigation.some((item) => item.id === sectionId)) {
        setActiveSection(sectionId);
      }
    };

    const hashTimer = window.setTimeout(updateFromHash, 0);
    window.addEventListener("hashchange", updateFromHash);

    const sections = navigation
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleSection) setActiveSection(visibleSection.target.id);
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: [0, 0.25, 0.5, 0.75],
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      window.clearTimeout(hashTimer);
      window.removeEventListener("hashchange", updateFromHash);
      observer.disconnect();
    };
  }, [pathname]);

  // Collapse into the floating pill once the page has scrolled.
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > SCROLL_THRESHOLD);

      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`;
    };
    const initTimer = window.setTimeout(onScroll, 0);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.clearTimeout(initTimer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Escape and outside clicks close any open menu.
  useEffect(() => {
    if (!openMenu && !mobileOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (openMenu) menuTriggerRefs.current[openMenu]?.focus();
      if (mobileOpen) mobileTriggerRef.current?.focus();
      setOpenMenu(null);
      setMobileOpen(false);
    };

    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [openMenu, mobileOpen]);

  // Close the mobile menu when the viewport grows to desktop.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMobileOpen(false);
    };

    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);

  // Slide the hover highlight behind whichever nav item the pointer or focus is on.
  const moveHoverPill = (event: { currentTarget: HTMLLIElement }) => {
    const { offsetLeft, offsetWidth } = event.currentTarget;
    setHoverPill({ left: offsetLeft, width: offsetWidth });
  };

  const navItemClass = (isActive: boolean) =>
    `relative inline-flex items-center gap-1 rounded-full px-4 py-4 text-[15px] font-medium transition-colors ${focusRing} ${
      onDark
        ? isActive
          ? "text-brand-amber"
          : "text-white hover:text-brand-amber"
        : isActive
          ? "text-brand-ink"
          : "text-ink hover:text-brand-ink dark:text-white"
    }`;

  return (
    <header ref={headerRef}>
      {/* Soft blur behind the floating pill */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-x-0 top-0 z-40 h-[104px] backdrop-blur-[16px] transition-opacity duration-300 [mask-image:linear-gradient(to_bottom,#000_50%,transparent)] ${
          isPill ? "opacity-100" : "opacity-0"
        }`}
      />

      <div className="fixed inset-x-0 top-4 z-50 flex justify-center px-4 sm:top-6 sm:px-7">
        <div
          className={`relative mx-auto w-full transition-all duration-300 ${
            isPill
              ? "max-w-[960px] rounded-full bg-ink py-1.5 pl-6 pr-2.5 shadow-[0_20px_80px_rgba(19,13,7,0.35)] dark:ring-1 dark:ring-white/10 sm:pl-8"
              : "max-w-[1280px] py-1.5"
          }`}
        >
          {/* Page scroll progress along the bottom of the pill */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-12 bottom-0 h-px overflow-hidden transition-opacity duration-300 ${
              isPill ? "opacity-100" : "opacity-0"
            }`}
          >
            <span
              ref={progressRef}
              className="block h-full origin-left bg-gradient-to-r from-brand-amber via-brand to-[#f5671c]"
            />
          </span>

          <div className="flex items-center justify-between gap-6">
            <Link
              href="/"
              aria-label={`${siteConfig.name} — home`}
              onClick={closeAll}
              className="inline-flex shrink-0 items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-4 focus-visible:ring-offset-ink"
            >
              {/* Full logo at the top; only the Q mark inside the scrolled pill.
                  Widths are in rem, like the height, and follow each file's shape:
                  white logo 1942×406, black logo 2071×490, Q mark 1914×1831. */}
              <span
                className={`relative block h-8 overflow-hidden transition-[width] duration-500 ease-out sm:h-9 ${
                  isPill
                    ? "w-[2.15rem] sm:w-[2.4rem]"
                    : onDark
                      ? "w-[9.6rem] sm:w-[10.8rem]"
                      : "w-[8.5rem] sm:w-[9.55rem]"
                }`}
              >
                <Image
                  src={onDark ? logoLight : logoDark}
                  alt={siteConfig.name}
                  priority
                  className={`absolute left-0 top-0 h-full w-auto max-w-none transition-[opacity,translate] duration-300 ${
                    isPill ? "-translate-x-3 opacity-0" : "translate-x-0 opacity-100"
                  }`}
                />
                <Image
                  src={companyIcon}
                  alt=""
                  priority
                  sizes="38px"
                  className={`absolute left-0 top-0 h-full w-auto transition-[opacity,scale,rotate] duration-500 ease-out ${
                    isPill ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-50 opacity-0"
                  }`}
                />
              </span>
            </Link>

            <nav aria-label="Primary navigation" className="hidden lg:block">
              <ul
                className="relative flex items-center"
                onPointerLeave={() => setHoverPill(null)}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) setHoverPill(null);
                }}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-1/2 h-10 -translate-y-1/2 rounded-full transition-all duration-300 ease-out ${
                    onDark ? "bg-white/10" : "bg-ink/[0.06]"
                  } ${hoverPill ? "opacity-100" : "opacity-0"}`}
                  style={hoverPill ? { left: hoverPill.left, width: hoverPill.width } : undefined}
                />
                {navigation.map((item) => {
                  const isActive = currentSection === item.id;

                  if (item.menu) {
                    const menu = item.menu;
                    const isOpen = openMenu === menu;

                    return (
                      <li
                        key={item.label}
                        className="relative"
                        onPointerEnter={(event) => {
                          moveHoverPill(event);
                          onMenuPointerEnter(menu)(event);
                        }}
                        onPointerLeave={onMenuPointerLeave}
                        onFocus={moveHoverPill}
                      >
                        <button
                          ref={(element) => {
                            menuTriggerRefs.current[menu] = element;
                          }}
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelIds[menu]}
                          onClick={() => setOpenMenu((current) => (current === menu ? null : menu))}
                          className={`${navItemClass(isActive || isOpen)} cursor-pointer`}
                        >
                          {item.label}
                          <LuChevronDown
                            aria-hidden="true"
                            className={`size-5 transition-transform duration-300 ${
                              isOpen ? "-scale-y-100" : ""
                            }`}
                          />
                        </button>

                        {menu === "products" && (
                          <div
                            id={productsPanelId}
                            inert={!productsOpen}
                            className={`absolute left-1/2 top-full ${
                              products.length > 3 ? "w-[40rem]" : "w-[22rem]"
                            } -translate-x-1/2 pt-3 transition-[opacity,transform,visibility] duration-200 ease-out ${
                              productsOpen
                                ? "visible translate-y-0 opacity-100"
                                : "pointer-events-none invisible -translate-y-2 opacity-0"
                            }`}
                          >
                            <div
                              className={`rounded-[28px] shadow-[0_20px_64px_rgba(17,13,7,0.3)] ${
                                products.length > 0 ? "border border-black/5 bg-white p-2" : ""
                              }`}
                            >
                              {products.length > 0 ? (
                                <ul className={products.length > 3 ? "grid grid-cols-2" : undefined}>
                                  {products.map((product) => {
                                    const external = product.href.startsWith("http");

                                    return (
                                      <li key={product.name}>
                                        <Link
                                          href={product.href}
                                          target={external ? "_blank" : undefined}
                                          rel={external ? "noopener noreferrer" : undefined}
                                          onClick={closeAll}
                                          className={`group/item flex items-start gap-3 rounded-[20px] p-3 transition-colors duration-200 hover:bg-home-tint ${focusRing}`}
                                        >
                                          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[linear-gradient(150deg,#fbb836_0%,#f7801f_55%,#f5671c_100%)] text-ink shadow-[0_12px_28px_-10px_rgba(247,128,31,0.7)] transition-transform duration-300 group-hover/item:-rotate-6 group-hover/item:scale-110">
                                            <product.icon aria-hidden="true" className="size-[18px]" />
                                          </span>
                                          <span className="min-w-0 flex-1">
                                            <span className="flex items-center justify-between gap-2 text-[15px] font-semibold text-ink">
                                              {product.name}
                                              <span className="text-brand-ink opacity-0 transition-opacity duration-200 group-hover/item:opacity-100">
                                                <SwapIcon icon={LuArrowUpRight} group="item" direction="diagonal" className="size-4" />
                                              </span>
                                            </span>
                                            <span className="mt-0.5 block text-[13px] leading-5 text-[#6f6c64]">
                                              {product.description}
                                            </span>
                                          </span>
                                        </Link>
                                      </li>
                                    );
                                  })}
                                </ul>
                              ) : (
                                <div className="relative isolate overflow-hidden rounded-[28px] bg-ink p-6 text-white ring-1 ring-white/10">
                                  <span
                                    aria-hidden="true"
                                    className="absolute -right-12 -top-12 -z-10 size-40 rounded-full bg-brand/40 blur-3xl"
                                  />
                                  <span className="grid size-10 place-items-center rounded-xl bg-[linear-gradient(150deg,#fbb836_0%,#f7801f_55%,#f5671c_100%)] text-ink">
                                    <LuSparkles aria-hidden="true" className="size-[18px]" />
                                  </span>
                                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-brand-amber">
                                    Coming soon
                                  </p>
                                  <p className="mt-2 text-lg font-medium leading-snug">
                                    Our own products are on the way.
                                  </p>
                                  <p className="mt-2 text-sm leading-6 text-white/70">
                                    Want to hear when they launch? Leave us a note.
                                  </p>
                                  <Link
                                    href="/contact"
                                    onClick={closeAll}
                                    className="roll-trigger mt-5 inline-flex h-11 items-center justify-center rounded-full bg-white px-6 text-xs font-bold uppercase tracking-[3px] text-ink transition-colors hover:bg-brand-amber focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
                                  >
                                    <RollText text="Get notified" />
                                  </Link>
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </li>
                    );
                  }

                  return (
                    <li key={item.label} onPointerEnter={moveHoverPill} onFocus={moveHoverPill}>
                      <Link
                        href={item.href}
                        aria-current={isActive ? "location" : undefined}
                        onClick={() => {
                          setActiveSection(item.id);
                          closeAll();
                        }}
                        className={navItemClass(isActive)}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-3 sm:gap-5">
              <GradientPill className="hidden gap-5 px-6 sm:inline-flex">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${siteConfig.name} on ${social.label}`}
                    className={`group/social text-white/75 transition-colors hover:text-brand-amber ${focusRing} rounded-sm`}
                  >
                    <SwapIcon icon={social.icon} group="social" direction="up" className="size-[18px]" />
                  </a>
                ))}
              </GradientPill>

              <GradientPill className="inline-flex lg:hidden">
                <button
                  ref={mobileTriggerRef}
                  type="button"
                  aria-expanded={mobileOpen}
                  aria-controls={mobilePanelId}
                  onClick={() => {
                    setOpenMenu(null);
                    setMobileOpen((open) => !open);
                  }}
                  className={`grid h-full cursor-pointer place-items-center rounded-full px-5 text-white ${focusRing}`}
                >
                  <span className="sr-only">
                    {mobileOpen ? "Close navigation" : "Open navigation"}
                  </span>
                  <span aria-hidden="true" className="relative block h-3.5 w-5">
                    <span
                      className={`absolute left-0 top-0 h-0.5 w-5 bg-current transition-transform duration-300 ${
                        mobileOpen ? "translate-y-1.5 rotate-45" : ""
                      }`}
                    />
                    <span
                      className={`absolute left-0 top-1.5 h-0.5 w-5 bg-current transition-opacity duration-200 ${
                        mobileOpen ? "opacity-0" : ""
                      }`}
                    />
                    <span
                      className={`absolute left-0 top-3 h-0.5 w-5 bg-current transition-transform duration-300 ${
                        mobileOpen ? "-translate-y-1.5 -rotate-45" : ""
                      }`}
                    />
                  </span>
                </button>
              </GradientPill>
            </div>
          </div>

          {/* Desktop services mega menu */}
          <div
            id={servicesPanelId}
            inert={!servicesOpen}
            onPointerEnter={onMenuPointerEnter("services")}
            onPointerLeave={onMenuPointerLeave}
            className={`absolute left-1/2 top-full hidden w-[calc(100vw-3.5rem)] max-w-[1280px] -translate-x-1/2 pt-3 transition-[opacity,transform,visibility] duration-200 ease-out lg:block ${
              servicesOpen
                ? "visible translate-y-0 opacity-100"
                : "pointer-events-none invisible -translate-y-2 opacity-0"
            }`}
          >
            <div className="grid grid-cols-[1.1fr_1fr_1fr_16rem] gap-3 rounded-[36px] border border-black/5 bg-white p-4 shadow-[0_20px_64px_rgba(17,13,7,0.2)] xl:p-5">
              {megaColumns.map((groups, columnIndex) => (
                <div
                  key={columnIndex}
                  className={`flex flex-col gap-3 ${servicesOpen ? "mega-card-in" : ""}`}
                  style={{ animationDelay: `${columnIndex * 60}ms` }}
                >
                  {groups.map((group) => (
                    <section
                      key={group.id}
                      aria-label={group.label}
                      className="flex-1 rounded-[24px] border border-black/[0.06] p-2"
                    >
                      <div className="px-3 pb-2 pt-3">
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-ink">
                          {group.label}
                        </p>
                        <p className="mt-0.5 text-[13px] text-[#8a877e]">{group.tagline}</p>
                      </div>

                      <ul>
                        {group.items.map((service) => (
                          <li key={service.title}>
                            <Link
                              href={service.href}
                              onClick={() => {
                                setActiveSection("expertise");
                                closeAll();
                              }}
                              className={`group/item flex items-start gap-3 rounded-2xl p-3 transition-colors duration-200 hover:bg-home-tint ${focusRing}`}
                            >
                              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[linear-gradient(150deg,#fbb836_0%,#f7801f_55%,#f5671c_100%)] text-ink shadow-[0_12px_28px_-10px_rgba(247,128,31,0.7)] transition-transform duration-300 group-hover/item:-rotate-6 group-hover/item:scale-110">
                                <service.icon aria-hidden="true" className="size-[18px]" />
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="flex items-center justify-between gap-2 text-[15px] font-semibold leading-snug text-ink">
                                  {service.title}
                                  <span className="text-brand-ink opacity-0 transition-opacity duration-200 group-hover/item:opacity-100">
                                    <SwapIcon icon={LuArrowUpRight} group="item" direction="diagonal" className="size-4" />
                                  </span>
                                </span>
                                <span className="mt-0.5 block text-[13px] leading-5 text-[#6f6c64]">
                                  {service.description}
                                </span>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </section>
                  ))}
                </div>
              ))}

              <aside
                className={`relative isolate flex flex-col justify-between overflow-hidden rounded-[24px] bg-ink p-6 text-white ${servicesOpen ? "mega-card-in" : ""}`}
                style={{ animationDelay: "180ms" }}
              >
                <span
                  aria-hidden="true"
                  className="absolute -right-16 -top-16 -z-10 size-48 rounded-full bg-brand/40 blur-3xl"
                />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-amber">
                    One partner
                  </p>
                  <p className="mt-3 text-xl font-medium leading-snug tracking-tight">
                    Not sure which service fits?
                  </p>
                  <p className="mt-3 text-sm leading-6 text-white/70">
                    Tell us the goal. We&apos;ll map the right mix of design,
                    development, marketing and sourcing.
                  </p>
                </div>
                <Link
                  href="/contact"
                  onClick={closeAll}
                  className="roll-trigger mt-6 inline-flex h-12 items-center justify-center rounded-full bg-white text-xs font-bold uppercase tracking-[3px] text-ink transition-colors hover:bg-brand-amber focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
                >
                  <RollText text="Book a call" />
                </Link>
              </aside>
            </div>
          </div>

          {/* Mobile menu */}
          <div
            id={mobilePanelId}
            inert={!mobileOpen}
            className={`absolute right-0 top-full mt-3 max-h-[calc(100dvh-7rem)] w-[min(22rem,calc(100vw-2rem))] overflow-y-auto overscroll-contain rounded-[24px] border border-black/5 bg-white p-6 shadow-[0_48px_48px_rgba(25,19,10,0.12)] origin-top-right transition-[opacity,translate,scale,visibility] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none dark:border-white/10 dark:bg-[#17120b] lg:hidden ${
              mobileOpen
                ? "visible translate-y-0 scale-100 opacity-100 duration-400"
                : "pointer-events-none invisible -translate-y-3 scale-95 opacity-0 duration-250"
            }`}
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {navigation.map((item, index) => {
                const isActive = currentSection === item.id;
                const rowClass = `flex w-full items-center justify-between rounded-xl py-2.5 text-left text-lg font-medium transition-colors hover:text-brand-ink ${focusRing} ${
                  isActive ? "text-brand-ink" : "text-ink dark:text-white"
                }`;

                if (item.menu) {
                  const menu = item.menu;
                  const isExpanded = mobileSubmenu === menu;

                  return (
                    <div key={item.label} {...mobileReveal(index)}>
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() =>
                          setMobileSubmenu((current) => (current === menu ? null : menu))
                        }
                        className={`${rowClass} cursor-pointer`}
                      >
                        {item.label}
                        <LuChevronDown
                          aria-hidden="true"
                          className={`size-5 transition-transform duration-300 ${
                            isExpanded ? "-scale-y-100 text-brand-ink" : ""
                          }`}
                        />
                      </button>

                      <div
                        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                          isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                        }`}
                      >
                        <div inert={!isExpanded} className="overflow-hidden">
                          {menu === "products" ? (
                            products.length > 0 ? (
                              <ul className="flex flex-col gap-0.5 pb-2 pt-1">
                                {products.map((product) => {
                                  const external = product.href.startsWith("http");

                                  return (
                                    <li key={product.name}>
                                      <Link
                                        href={product.href}
                                        target={external ? "_blank" : undefined}
                                        rel={external ? "noopener noreferrer" : undefined}
                                        onClick={closeAll}
                                        className={`flex items-center gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-home-tint ${focusRing}`}
                                      >
                                        <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-brand/12 text-brand-ink">
                                          <product.icon aria-hidden="true" className="size-4" />
                                        </span>
                                        <span className="text-[15px] font-medium text-[#3b3933]">
                                          {product.name}
                                        </span>
                                      </Link>
                                    </li>
                                  );
                                })}
                              </ul>
                            ) : (
                              <p className="flex items-center gap-3 rounded-xl bg-home-tint px-3 py-3 text-sm text-[#5d5b54]">
                                <LuSparkles aria-hidden="true" className="size-4 shrink-0 text-brand-ink" />
                                Our own products are coming soon.
                              </p>
                            )
                          ) : (
                          <div className="flex flex-col gap-3 pb-2 pt-1">
                            {serviceGroups.map((group) => (
                              <div key={group.id}>
                                <p className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-ink">
                                  {group.label}
                                </p>
                                <ul className="flex flex-col gap-0.5">
                                  {group.items.map((service) => (
                                    <li key={service.title}>
                                      <Link
                                        href={service.href}
                                        onClick={() => {
                                          setActiveSection("expertise");
                                          closeAll();
                                        }}
                                        className={`flex items-center gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-home-tint ${focusRing}`}
                                      >
                                        <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-brand/12 text-brand-ink">
                                          <service.icon aria-hidden="true" className="size-4" />
                                        </span>
                                        <span className="text-[15px] font-medium text-[#3b3933] dark:text-white/80">
                                          {service.title}
                                        </span>
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                }

                return (
                  <div key={item.label} {...mobileReveal(index)}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? "location" : undefined}
                      onClick={() => {
                        setActiveSection(item.id);
                        closeAll();
                      }}
                      className={rowClass}
                    >
                      {item.label}
                    </Link>
                  </div>
                );
              })}
            </nav>

            <div {...mobileReveal(navigation.length)}>
              <Link
                href="/contact"
                onClick={closeAll}
                className="roll-trigger mt-5 flex h-12 items-center justify-center rounded-full bg-brand font-mono text-xs font-bold uppercase tracking-[3px] text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
              >
                <RollText text="Start a project" />
              </Link>
            </div>

            <div {...mobileReveal(navigation.length + 1)}>
              <div className="mt-5 flex items-center justify-between border-t border-black/8 pt-5 dark:border-white/10">
                <p className="text-sm font-medium text-[#8a877e]">Follow us</p>
                <div className="flex items-center gap-4">
                  {socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${siteConfig.name} on ${social.label}`}
                      className={`group/social rounded-sm text-[#56534d] transition-colors hover:text-brand-ink dark:text-white/70 ${focusRing}`}
                    >
                      <SwapIcon icon={social.icon} group="social" direction="up" className="size-[18px]" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* The header floats, so pages that don't start with a full-bleed section need room below it. */}
      {!fullBleedPages.includes(pathname) && !isServicePage && !isInsightArticle && <div aria-hidden="true" className="h-24 sm:h-28" />}
    </header>
  );
};

export default Navbar;
