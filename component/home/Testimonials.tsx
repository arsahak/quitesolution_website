"use client";

import Reveal from "@/component/ui/Reveal";
import SectionHeader from "@/component/ui/SectionHeader";
import { useEffect, useRef } from "react";
import type { IconType } from "react-icons";
import { FaLinkedinIn } from "react-icons/fa6";
import { LuArrowUpRight, LuBuilding2, LuQuote } from "react-icons/lu";
import { SiFiverr, SiUpwork } from "react-icons/si";

type Platform = "Fiverr" | "Upwork" | "LinkedIn" | "Office";

type Testimonial = {
  comment: string;
  name: string;
  title: string;
  platform: Platform;
  initials: string;
  avatarTone: string;
  url?: string;
  featured?: boolean;
};

const testimonials: Testimonial[] = [
  {
    comment:
      "He communicates technical decisions in a way that keeps everyone aligned. From planning through release, Sahak brought structure, calm thinking, and a strong sense of ownership to the project.",
    name: "Nakornsri S",
    title: "Management Director · Boatxshare",
    platform: "Fiverr",
    url: "https://www.fiverr.com/ar_sahak1",
    initials: "NS",
    avatarTone: "from-[#fbb836] to-[#f7801f]",
  },
  {
    comment:
      "Excellent work for all sake. Strong recommendations for MD Abdur Raof Sahak.",
    name: "Teemu Esko",
    title: "Technology Startup",
    platform: "Upwork",
    url: "https://www.upwork.com/freelancers/~01ee4ec811fe032f23?mp_source=share",
    initials: "TE",
    avatarTone: "from-[#ffcf5a] to-[#f59a23]",
    featured: true,
  },
  {
    comment:
      "AR Sahak was very detailed in his approach and appeared to have one primary goal- that the delivery is fit for purpose and satisfactory to expected quality. I will be engaging him in other future related projects",
    name: "Joe Daniels",
    title: "Fonder & CEO · Gyneclinics",
    platform: "Fiverr",
    url: "https://www.fiverr.com/ar_sahak1",
    initials: "JD",
    avatarTone: "from-[#ff8a3d] to-[#d9420c]",
  },

  {
    comment:
      "Sahak is one of the most dependable people on our team. He takes ownership well beyond his role, communicates clearly with stakeholders, and consistently ships work we can build the business around.",
    name: "Arjo Neel",
    title: "CEO · Bayshore Communication",
    platform: "Office",
    initials: "AN",
    avatarTone: "from-[#f7ca65] to-[#f28b45]",
  },
  {
    comment:
      "I managed him directly at IT Bangla and he was consistently one of the most dependable developers on the team — professional, detail-oriented, and someone who took real ownership of his work. Excellent to work with.",
    name: "Muhammad Pervej",
    title: "Senior Product Lead · IT Bangla Ltd",
    platform: "Office",
    initials: "MP",
    avatarTone: "from-[#f5a524] to-[#e2620f]",
  },
  {
    comment:
      "I worked with Sahak on the same development team and had the opportunity to see his work closely. He is a reliable software engineer who takes ownership and approaches problems with a practical mindset.",
    name: "Rakibul Islam",
    title: "Senior Backend Engineer · Bayshore Communication",
    platform: "Office",
    url: "https://www.linkedin.com/in/arsahak",
    initials: "RI",
    avatarTone: "from-[#5a4632] to-[#110d07]",
  },
  {
    comment:
      "I worked with Sahak on the same team and had the opportunity to test an AI-powered SaaS project he developed. He has strong knowledge of AI, frontend and backend development, with a good understanding of system architecture.",
    name: "Faria Islam Laiba",
    title: "SQA Engineer · Bayshore Communication",
    platform: "Office",
    url: "https://www.linkedin.com/in/arsahak",
    initials: "F",
    avatarTone: "from-[#ff9a45] to-[#cf4e0b]",
  },
  {
    comment:
      "Sahak designed a great website! It was delivered in a few days. Quick response! Im verry happy and will recomend to all of my friends. Thanks for the great work!",
    name: "James Smith",
    title: "Product Manager",
    platform: "Fiverr",
    url: "https://www.fiverr.com/ar_sahak1",
    initials: "JS",
    avatarTone: "from-[#8a6a48] to-[#3a2a1a]",
  },
  {
    comment:
      "He brought focus to a project with many moving parts. The plan was practical, progress stayed visible, and each iteration improved both the product and the way our team worked with it.",
    name: "Barbara 5armes",
    title: "Operations Manager",
    platform: "Fiverr",
    url: "https://www.fiverr.com/ar_sahak1",
    initials: "BS",
    avatarTone: "from-[#fbb836] to-[#e2620f]",
    featured: true,
  },
  {
    comment:
      "This seller is an amazing website builder. He created a very good modern responsive website for my business. He was very patience, polite person. He followed all my instruction and presented to me my dream website. I highly recommend him to anyone who wants an honest, respectable professional like him.",
    name: "Hugh Butts",
    title: "Agency Owner",
    platform: "Fiverr",
    url: "https://www.fiverr.com/",
    initials: "HB`",
    avatarTone: "from-[#ffb86c] to-[#f5671c]",
  },
  {
    comment:
      "His strongest quality is the combination of deep technical skill and product thinking. He did not simply implement features; he helped us decide which features would create the most value.",
    name: "Maya Thompson",
    title: "Software Consultant",
    platform: "Upwork",
    url: "https://www.upwork.com/",
    initials: "MT",
    avatarTone: "from-[#f7801f] to-[#9a3a08]",
  },

  {
    comment:
      "As CTO, I've led several projects alongside Sahak and seen how well he collaborates across teams. His backend work is clean and well documented, he anticipates edge cases early, and he keeps every project moving without friction.",
    name: "Salman H Saikote",
    title: "CTO · Bayshore Communication",
    platform: "Office",
    initials: "SH",
    avatarTone: "from-[#f7ca65] to-[#f28b45]",
  },
];

const platformDetails: Record<Platform, { icon: IconType; color: string }> = {
  Fiverr: { icon: SiFiverr, color: "text-[#1dbf73]" },
  Upwork: { icon: SiUpwork, color: "text-[#14a800]" },
  LinkedIn: { icon: FaLinkedinIn, color: "text-[#0a66c2]" },
  Office: { icon: LuBuilding2, color: "text-brand-ink" },
};

const TestimonialCard = ({
  testimonial,
  linkEnabled = true,
}: {
  testimonial: Testimonial;
  linkEnabled?: boolean;
}) => {
  const PlatformIcon = platformDetails[testimonial.platform].icon;
  const dark = testimonial.featured;

  return (
    <article
      className={`flex h-[26rem] w-[min(84vw,25rem)] shrink-0 flex-col rounded-[28px] border p-7 sm:w-[28rem] sm:p-8 ${
        dark
          ? "border-brand/40 bg-[#0a0705] text-white shadow-[0_30px_70px_-40px_rgba(247,128,31,0.9)]"
          : "border-black/[0.08] bg-white text-ink"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <span
          className={`grid size-12 place-items-center rounded-2xl ${
            dark
              ? "bg-[linear-gradient(150deg,#fbb836_0%,#f7801f_55%,#f5671c_100%)] text-ink"
              : "bg-home-tint text-brand-ink"
          }`}
        >
          <LuQuote aria-hidden="true" className="size-5" strokeWidth={2.5} />
        </span>
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold ${
            dark ? "border-white/15 text-white/80" : "border-black/[0.08] text-[#5d5b54]"
          }`}
        >
          <PlatformIcon
            aria-hidden="true"
            className={`size-3.5 ${dark ? "text-brand-amber" : platformDetails[testimonial.platform].color}`}
          />
          {testimonial.platform}
        </span>
      </div>

      <blockquote className="mt-7">
        <p
          className={`text-lg leading-[1.65] tracking-[-0.01em] ${dark ? "text-white/90" : "text-[#2b2a26]"}`}
        >
          “{testimonial.comment}”
        </p>
      </blockquote>

      <footer
        className={`mt-auto flex items-center justify-between gap-4 border-t pt-5 ${dark ? "border-white/10" : "border-black/[0.08]"}`}
      >
        <div className="flex min-w-0 items-center gap-4">
          <div
            aria-label={`Avatar placeholder for ${testimonial.name}`}
            className={`grid size-12 shrink-0 place-items-center rounded-full bg-gradient-to-br ${testimonial.avatarTone} text-sm font-bold text-white`}
          >
            {testimonial.initials}
          </div>
          <div className="min-w-0">
            <cite className="block truncate text-[17px] font-medium not-italic">{testimonial.name}</cite>
            <p className={`mt-0.5 truncate text-sm ${dark ? "text-white/55" : "text-[#77746b]"}`}>
              {testimonial.title}
            </p>
          </div>
        </div>
        {testimonial.url &&
          (linkEnabled ? (
            <a
              href={testimonial.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`View ${testimonial.name}'s testimonial source on ${testimonial.platform}`}
              title={`View on ${testimonial.platform}`}
              className={`grid size-11 shrink-0 place-items-center rounded-full border-2 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                dark
                  ? "border-white/20 text-white hover:border-brand hover:bg-brand hover:text-ink"
                  : "border-brand/15 text-brand-ink hover:border-brand hover:bg-brand hover:text-ink"
              }`}
            >
              <LuArrowUpRight aria-hidden="true" className="size-[18px]" />
            </a>
          ) : (
            <span
              aria-hidden="true"
              className={`grid size-11 shrink-0 place-items-center rounded-full border-2 ${
                dark ? "border-white/20 text-white" : "border-brand/15 text-brand-ink"
              }`}
            >
              <LuArrowUpRight className="size-[18px]" />
            </span>
          ))}
      </footer>
    </article>
  );
};

const TestimonialRow = ({
  items,
  reverse = false,
}: {
  items: Testimonial[];
  reverse?: boolean;
}) => (
  <div className="testimonial-marquee">
    <div
      className={`testimonial-track ${reverse ? "testimonial-track-reverse" : ""}`}
    >
      {[false, true].map((duplicate) => (
        <div
          key={String(duplicate)}
          aria-hidden={duplicate || undefined}
          className="flex shrink-0 gap-4 pr-4"
        >
          {items.map((testimonial) => (
            <TestimonialCard
              key={`${duplicate ? "duplicate" : "original"}-${testimonial.name}`}
              testimonial={testimonial}
              linkEnabled={!duplicate}
            />
          ))}
        </div>
      ))}
    </div>
  </div>
);

const Testimonials = () => {
  const firstRow = testimonials.slice(0, 6);
  const secondRow = testimonials.slice(6);
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const marquee = marqueeRef.current;
    if (!marquee) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let inView = false;
    let lastScrollY = window.scrollY;
    let currentSpeed = 1;
    let targetSpeed = 1;
    let rafId: number;

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
      },
      { threshold: 0 },
    );
    observer.observe(marquee);

    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (inView) {
        const delta = Math.abs(scrollY - lastScrollY);
        targetSpeed = Math.min(1 + delta / 40, 1.8);
      }
      lastScrollY = scrollY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    const tick = () => {
      currentSpeed += (targetSpeed - currentSpeed) * 0.12;
      targetSpeed += (1 - targetSpeed) * 0.05;
      marquee.style.setProperty("--marquee-speed", currentSpeed.toFixed(3));
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="overflow-hidden bg-home-paper py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeader
            id="testimonials-heading"
            eyebrow="Testimonials"
            title={
              <>
                Kind words from the people —{" "}
                <span className="text-[#9a978e]">we&apos;ve built with.</span>
              </>
            }
            description={
              <>
                What clients, collaborators and teammates say about working with
                our founder and team, shown with the original source.
                <span className="mt-4 flex w-fit rounded-full border border-brand/25 bg-brand/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-ink">
                  Demo testimonial content
                </span>
              </>
            }
          />
        </Reveal>
      </div>

      <div
        ref={marqueeRef}
        className="relative left-1/2 mt-12 w-screen -translate-x-1/2 space-y-4 sm:mt-16"
      >
        <TestimonialRow items={firstRow} />
        <TestimonialRow items={secondRow} reverse />
      </div>
    </section>
  );
};

export default Testimonials;
