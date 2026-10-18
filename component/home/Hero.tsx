"use client";

import companyIcon from "@/public/assets/company-logo/company-icon.png";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const capabilities = ["Design", "Build", "Scale"];
const headlineFirstLine = "We build";
const headlineSecondLine = "what's next.";
const headlineHighlight = "what's next";
const headlineLength = headlineFirstLine.length + headlineSecondLine.length;

const services = ["SaaS platforms", "AI & RAG", "Web & mobile apps"];

const getLocalTime = () => {
  const now = new Date();

  return {
    label: new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Dhaka",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(now),
    dateTime: now.toISOString(),
  };
};

const Hero = () => {
  const [typedCharacters, setTypedCharacters] = useState(0);
  const [localTime, setLocalTime] = useState({
    label: "--:--:--",
    dateTime: "",
  });

  useEffect(() => {
    const updateTime = () => setLocalTime(getLocalTime());

    updateTime();
    const timer = window.setInterval(updateTime, 1000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const reducedMotionTimer = window.setTimeout(
        () => setTypedCharacters(headlineLength),
        0,
      );

      return () => window.clearTimeout(reducedMotionTimer);
    }

    let typingTimer: number | undefined;
    const startTimer = window.setTimeout(() => {
      typingTimer = window.setInterval(() => {
        setTypedCharacters((current) => {
          if (current >= headlineLength) {
            if (typingTimer) window.clearInterval(typingTimer);
            return headlineLength;
          }

          return current + 1;
        });
      }, 70);
    }, 350);

    return () => {
      window.clearTimeout(startTimer);
      if (typingTimer) window.clearInterval(typingTimer);
    };
  }, []);

  const [hours, minutes, seconds] = localTime.label.split(":");
  const typedFirstLine = headlineFirstLine.slice(0, typedCharacters);
  const typedSecondLine = headlineSecondLine.slice(
    0,
    Math.max(0, typedCharacters - headlineFirstLine.length),
  );
  const typedHighlight = typedSecondLine.slice(0, headlineHighlight.length);
  const typedRest = typedSecondLine.slice(headlineHighlight.length);
  const isTypingFirstLine =
    typedCharacters <= headlineFirstLine.length &&
    typedCharacters < headlineLength;
  const isTypingSecondLine =
    typedCharacters > headlineFirstLine.length &&
    typedCharacters < headlineLength;

  return (
    <section className="relative isolate overflow-hidden border-b border-black/8 bg-[#f7f5ef] transition-colors dark:border-white/10 dark:bg-ink">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-45 [background-image:radial-gradient(#aaa79d_0.7px,transparent_0.7px)] [background-size:22px_22px] [mask-image:linear-gradient(to_right,black,transparent_58%)] dark:[background-image:radial-gradient(#45392b_0.7px,transparent_0.7px)]"
      />
      <div
        aria-hidden="true"
        className="absolute -left-32 bottom-0 -z-10 size-96 rounded-full bg-brand-amber/20 blur-3xl"
      />

      <div className="mx-auto grid min-h-[calc(100svh-5rem)] w-full max-w-7xl items-center gap-14 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16 lg:px-10 lg:py-16">
        <div className="hero-reveal order-2 min-w-0 lg:order-1">
          <div className="mb-7 flex flex-wrap items-center gap-x-4 gap-y-3">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#5d5b54] dark:text-white/65">
              <span className="size-2 rounded-full bg-brand shadow-[0_0_0_5px_rgba(247,128,31,0.14)]" />
              QuiteSolution
            </p>
            <span className="hidden h-px w-10 bg-black/15 dark:bg-white/15 sm:block" />
            <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#8a877e] dark:text-white/40">
              Software &amp; AI studio
            </p>
          </div>

          <h1
            aria-label={`${headlineFirstLine} ${headlineSecondLine}`}
            className="relative w-full min-w-0 max-w-3xl text-[clamp(2.9rem,12vw,5.6rem)] font-semibold leading-[0.95] tracking-[-0.07em] text-ink dark:text-[#f5f3ed] lg:text-[clamp(4rem,5.6vw,5.6rem)]"
          >
            <span aria-hidden="true" className="invisible block">
              <span className="block">{headlineFirstLine}</span>
              <span className="block whitespace-nowrap pb-[0.06em]">
                {headlineSecondLine}
              </span>
            </span>
            <span aria-hidden="true" className="absolute inset-0 block">
              <span className="block">
                {typedFirstLine}
                {isTypingFirstLine && <span className="typing-cursor" />}
              </span>
              <span className="block whitespace-nowrap pb-[0.06em]">
                <span className="text-brand-gradient">{typedHighlight}</span>
                {typedRest}
                {isTypingSecondLine && <span className="typing-cursor" />}
              </span>
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-7 text-[#66635b] dark:text-white/55 sm:text-lg sm:leading-8">
            QuiteSolution designs, builds, and scales SaaS platforms,
            AI-powered products, and web and mobile apps — turning ambitious
            ideas into reliable software that moves businesses forward.
          </p>

          <ul aria-label="What we build" className="mt-6 flex flex-wrap gap-2">
            {services.map((service) => (
              <li
                key={service}
                className="rounded-full border border-black/10 bg-white/60 px-3.5 py-1.5 text-xs font-semibold text-[#44423c] dark:border-white/10 dark:bg-white/[0.05] dark:text-white/70"
              >
                {service}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/#contact"
              className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-brand px-6 text-sm font-semibold text-ink shadow-[0_12px_32px_-12px_rgba(247,128,31,0.65)] transition-all hover:-translate-y-0.5 hover:bg-brand-amber focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
            >
              Start a project
              <span
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
            <Link
              href="/#work"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-black/12 bg-white/60 px-6 text-sm font-semibold text-[#302f2b] transition-colors hover:border-black/25 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:border-white/15 dark:bg-white/5 dark:text-white/80 dark:hover:border-white/30 dark:hover:bg-white/10 dark:hover:text-white"
            >
              See our work ↗
            </Link>
          </div>

          <div className="mt-12 flex max-w-lg items-center justify-between gap-6 border-t border-black/10 pt-5 dark:border-white/10">
            <div>
              <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9a978e] dark:text-white/35">
                Dhaka HQ · GMT+6
              </p>
              <time
                dateTime={localTime.dateTime || undefined}
                aria-label={`Local time ${localTime.label}`}
                className="font-mono text-lg font-medium tabular-nums tracking-[-0.04em] text-[#26251f] dark:text-white/85"
              >
                <span>{hours}</span>
                <span aria-hidden="true" className="animate-pulse text-brand">
                  :
                </span>
                <span>{minutes}</span>
                <span aria-hidden="true" className="animate-pulse text-brand">
                  :
                </span>
                <span>{seconds}</span>
              </time>
            </div>

            <div className="text-right">
              <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9a978e] dark:text-white/35">
                Currently
              </p>
              <p className="flex items-center justify-end gap-2 text-sm font-medium text-[#3b3933] dark:text-white/65">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#72c92c] opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-[#72c92c]" />
                </span>
                Booking new projects
              </p>
            </div>
          </div>
        </div>

        <div className="hero-reveal hero-reveal-delay order-1 mx-auto w-full min-w-0 max-w-[21rem] sm:max-w-[30rem] lg:order-2 lg:max-w-none lg:justify-self-end">
          <div className="relative ml-auto aspect-square w-full max-w-[34rem]">
            <div
              aria-hidden="true"
              className="absolute inset-[14%] rounded-full bg-brand/25 blur-[80px] dark:bg-brand/20"
            />
            <div
              aria-hidden="true"
              className="absolute inset-[4%] rounded-full border border-brand/15 dark:border-brand-soft/15"
            />
            <div
              aria-hidden="true"
              className="absolute inset-[16%] rounded-full border border-dashed border-brand/25 dark:border-brand-soft/20"
            />

            <div className="absolute inset-[25%] grid place-items-center">
              <Image
                src={companyIcon}
                alt="QuiteSolution Q mark"
                priority
                sizes="(max-width: 1024px) 50vw, 18rem"
                className="hero-float h-auto w-full drop-shadow-[0_30px_40px_rgba(226,98,15,0.35)]"
              />
            </div>

            <div className="hero-float absolute -left-2 top-0 rounded-2xl sm:left-0 sm:top-[8%] border border-black/10 bg-[#fffefa]/95 p-3 shadow-[0_16px_42px_rgba(17,13,7,0.14)] backdrop-blur-md dark:border-white/10 dark:bg-[#1b150d]/95 dark:shadow-[0_16px_42px_rgba(0,0,0,0.3)] sm:p-4">
              <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.2em] text-[#8f8c84] dark:text-white/40">
                What we do
              </p>
              <div className="flex gap-1.5">
                {capabilities.map((capability, index) => (
                  <span
                    key={capability}
                    className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                      index === 1
                        ? "bg-brand text-ink"
                        : "bg-[#efede6] text-[#44423c] dark:bg-white/8 dark:text-white/65"
                    }`}
                  >
                    {capability}
                  </span>
                ))}
              </div>
            </div>

            <div className="hero-float hero-float-delay absolute right-0 top-[36%] hidden w-36 rounded-2xl border border-white/15 bg-ink/90 p-4 text-white shadow-[0_16px_42px_rgba(17,13,7,0.24)] backdrop-blur-md sm:block">
              <div className="mb-3 flex h-8 items-end gap-1" aria-hidden="true">
                {[38, 58, 46, 76, 64, 92].map((height, index) => (
                  <span
                    key={index}
                    className={`flex-1 rounded-sm ${index === 5 ? "bg-brand-amber" : "bg-brand"}`}
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/55">
                Built to scale
              </p>
            </div>

            <div className="absolute bottom-[6%] left-[4%] hidden items-center sm:flex gap-4 rounded-[1.35rem] border border-white/15 bg-ink/90 px-4 py-3.5 text-white shadow-[0_16px_36px_rgba(17,13,7,0.2)] backdrop-blur-xl transition-transform duration-300 hover:-translate-y-1 sm:px-5 sm:py-4">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-white/50">
                  End to end
                </p>
                <p className="mt-1 text-base font-semibold tracking-[-0.03em] text-white sm:text-lg">
                  Idea <span className="text-brand-soft">→</span> Product
                </p>
              </div>
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand text-sm text-ink">
                <span aria-hidden="true">↗</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
