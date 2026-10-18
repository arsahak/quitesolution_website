"use client";

import { siteConfig } from "@/lib/site";
import logoDark from "@/public/assets/company-logo/quitesoliton-logo-black.svg";
import logoLight from "@/public/assets/company-logo/quitesolition-logo-white.svg";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import ThemeToggle from "./ThemeToggle";

const navigation = [
  { label: "About", href: "/#about", id: "about" },
  { label: "Services", href: "/#expertise", id: "expertise" },
  { label: "Work", href: "/#work", id: "work" },
  { label: "Process", href: "/#process", id: "process" },
  { label: "Insights", href: "/#insights", id: "insights" },
];

const Navbar = () => {
  const [activeSection, setActiveSection] = useState("");
  const mobileMenuRef = useRef<HTMLDetailsElement>(null);

  const closeMobileMenu = () => {
    if (mobileMenuRef.current) mobileMenuRef.current.open = false;
  };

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
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-black/8 bg-[#f7f5ef]/90 backdrop-blur-xl transition-colors dark:border-white/10 dark:bg-ink/90">
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link
          href="/"
          aria-label={`${siteConfig.name} — home`}
          className="group inline-flex items-center rounded-sm py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-4"
        >
          <Image
            src={logoDark}
            alt={siteConfig.name}
            priority
            className="h-9 w-auto transition-transform duration-300 group-hover:scale-[1.02] dark:hidden sm:h-10"
          />
          <Image
            src={logoLight}
            alt={siteConfig.name}
            priority
            className="hidden h-9 w-auto transition-transform duration-300 group-hover:scale-[1.02] dark:block sm:h-10"
          />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {navigation.map((item) => {
            const isActive = activeSection === item.id;

            return (
              <Link
                key={item.label}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                onClick={() => setActiveSection(item.id)}
                className={`group rounded-full px-4 py-2 text-sm font-medium transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:hover:text-white ${
                  isActive
                    ? "text-ink dark:text-white"
                    : "text-[#696861] dark:text-white/55"
                }`}
              >
                <span className="relative inline-block pb-1">
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 h-0.5 w-full origin-left rounded-full bg-brand transition-transform duration-300 ease-out ${
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          <Link
            href="/#contact"
            className="hidden items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-brand hover:text-ink hover:shadow-[0_8px_24px_rgba(247,128,31,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 dark:bg-[#f5f3ed] dark:text-ink dark:hover:bg-brand dark:hover:text-ink md:inline-flex"
          >
            Start a project
            <span aria-hidden="true">↗</span>
          </Link>

          <details ref={mobileMenuRef} className="group relative md:hidden">
            <summary className="grid size-11 cursor-pointer list-none place-items-center rounded-full border border-black/10 bg-white text-ink transition-colors hover:bg-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:border-white/10 dark:bg-white/6 dark:text-white dark:hover:bg-white/10 [&::-webkit-details-marker]:hidden">
              <span className="sr-only">Toggle navigation</span>
              <span aria-hidden="true" className="flex w-4 flex-col gap-1.5">
                <span className="h-px w-4 bg-current transition-transform group-open:translate-y-[3.5px] group-open:rotate-45" />
                <span className="h-px w-4 bg-current transition-transform group-open:-translate-y-[3.5px] group-open:-rotate-45" />
              </span>
            </summary>

            <div className="absolute right-0 top-[calc(100%+0.75rem)] w-[min(20rem,calc(100vw-2.5rem))] overflow-hidden rounded-3xl border border-black/10 bg-[#fffefa] p-2 shadow-[0_24px_64px_rgba(17,13,7,0.16)] dark:border-white/10 dark:bg-[#1b150d] dark:shadow-[0_24px_64px_rgba(0,0,0,0.4)]">
              <nav aria-label="Mobile navigation" className="flex flex-col">
                {navigation.map((item, index) => {
                  const isActive = activeSection === item.id;

                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      aria-current={isActive ? "location" : undefined}
                      onClick={() => {
                        setActiveSection(item.id);
                        closeMobileMenu();
                      }}
                      className="group flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-semibold text-[#24231f] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:text-white/85 dark:hover:text-white"
                    >
                      <span className="relative inline-block pb-1">
                        {item.label}
                        <span
                          aria-hidden="true"
                          className={`absolute bottom-0 left-0 h-0.5 w-full origin-left rounded-full bg-brand transition-transform duration-300 ease-out ${
                            isActive
                              ? "scale-x-100"
                              : "scale-x-0 group-hover:scale-x-100"
                          }`}
                        />
                      </span>
                      <span
                        className={`font-mono text-xs transition-colors ${
                          isActive
                            ? "text-brand-ink"
                            : "text-[#9a9890] dark:text-white/35"
                        }`}
                        aria-hidden="true"
                      >
                        0{index + 1}
                      </span>
                    </Link>
                  );
                })}
                <Link
                  href="/#contact"
                  onClick={closeMobileMenu}
                  className="mt-2 flex items-center justify-between rounded-2xl bg-brand px-4 py-3.5 text-base font-semibold text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
                >
                  Start a project
                  <span aria-hidden="true">↗</span>
                </Link>
              </nav>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
