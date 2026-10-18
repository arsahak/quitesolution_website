"use client";

import { submitContactInquiryAction } from "@/app/actions/contact";
import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import {
  LuArrowUpRight,
  LuCalendarClock,
  LuCheck,
  LuGlobe,
  LuLoaderCircle,
  LuMail,
  LuMessageCircle,
  LuSparkles,
  LuX,
} from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa6";
import { siteConfig } from "@/lib/site";

const CONTACT_EMAIL = siteConfig.email;
const CONTACT_PHONE_DISPLAY = siteConfig.phoneDisplay;
const WHATSAPP_HREF = `https://wa.me/${siteConfig.phone.replace(/[^\d]/g, "")}`;

const availabilityPoints = [
  { icon: LuGlobe, label: "Based in Dhaka (GMT+6), working with clients worldwide" },
  { icon: LuCalendarClock, label: "A clear proposal and plan after our first call" },
  { icon: LuMessageCircle, label: "One point of contact and regular progress updates" },
];

const projectTypes = [
  "Full-stack web application",
  "AI, RAG or intelligent agent",
  "Computer vision or image processing",
  "SaaS product or MVP",
  "Backend or API development",
  "Existing product improvement",
  "Technical consultation",
  "Something else",
];

const fieldClass =
  "mt-2 min-h-12 w-full rounded-xl border border-black/10 bg-[#f5f3ed] px-4 text-sm text-ink outline-none transition placeholder:text-[#9a978e] hover:border-black/20 focus:border-brand focus:ring-4 focus:ring-brand/10";

const getField = (formData: FormData, field: string) =>
  String(formData.get(field) || "").trim();

const LetsTalk = () => {
  const [submitState, setSubmitState] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    if (submitState !== "success") return;

    const timeoutId = window.setTimeout(() => {
      setSubmitState("idle");
    }, 2000);

    return () => window.clearTimeout(timeoutId);
  }, [submitState]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = getField(formData, "name");
    const email = getField(formData, "email");
    const phone = getField(formData, "phone");
    const projectName = getField(formData, "projectName");
    const projectType = getField(formData, "projectType");
    const message = getField(formData, "message");

    setSubmitState("submitting");
    setSubmitError("");
    const result = await submitContactInquiryAction({
      name,
      email,
      phone,
      projectName,
      projectType,
      message,
    });

    if (result.ok) {
      form.reset();
      setSubmitState("success");
      return;
    }

    setSubmitError(result.error || "Your inquiry could not be sent.");
    setSubmitState("error");
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-[linear-gradient(135deg,#fbb836_0%,#f7801f_48%,#f0601a_100%)] py-20 text-ink sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(17,13,7,0.14)_1px,transparent_1px),linear-gradient(90deg,rgba(17,13,7,0.14)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 -top-40 size-[32rem] rounded-full border-[6rem] border-white/[0.14]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-[8%] size-64 rounded-full bg-white/25 blur-3xl"
      />

      <div className="relative mx-auto grid w-full max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16 lg:px-10">
        <div className="flex flex-col lg:py-4">
          <div className="mb-5 flex items-center gap-4 sm:mb-8">
            <p className="shrink-0 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/80">
              07 / Start a conversation
            </p>
            <span aria-hidden="true" className="h-px flex-1 bg-ink/15" />
          </div>

          <span className="mb-5 grid size-14 place-items-center rounded-2xl bg-ink text-brand-amber shadow-[0_14px_30px_-14px_rgba(17,13,7,0.6)] sm:mb-7">
            <LuSparkles aria-hidden="true" className="size-6" />
          </span>
          <h2
            id="contact-heading"
            className="max-w-xl text-[clamp(3.2rem,6vw,5.7rem)] font-semibold leading-[0.92] tracking-[-0.07em]"
          >
            Have an idea?
            <span className="block underline decoration-white decoration-[0.09em] underline-offset-[0.14em]">Let&apos;s build it.</span>
          </h2>
          <p className="mt-5 max-w-lg text-base leading-7 text-ink/75 sm:mt-7 sm:text-lg sm:leading-8">
            Tell us what you are planning, improving, or still figuring out.
            We&apos;ll help turn the idea into a clear and practical next step.
          </p>

          <ul className="mt-6 flex flex-col gap-2.5 sm:mt-8">
            {availabilityPoints.map((point) => {
              const Icon = point.icon;

              return (
                <li
                  key={point.label}
                  className="flex items-center gap-3 text-sm font-medium text-ink/80"
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-ink text-brand-amber">
                    <Icon aria-hidden="true" className="size-4" />
                  </span>
                  {point.label}
                </li>
              );
            })}
          </ul>

          <div className="mt-6 grid grid-cols-[1.3fr_1fr] gap-4 sm:mt-10 sm:gap-5 lg:mt-auto">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="group flex min-w-0 items-center gap-2.5 rounded-2xl border border-ink/10 bg-white/35 p-3 transition-colors hover:bg-white/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-ink text-brand-amber">
                <LuMail aria-hidden="true" className="size-3.5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-mono text-[9px] uppercase tracking-[0.14em] text-ink/60">
                  Email directly
                </span>
                <span className="mt-1 block truncate text-sm font-medium text-ink">
                  {CONTACT_EMAIL}
                </span>
              </span>
            </a>

            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noreferrer"
              className="group flex min-w-0 items-center gap-2.5 rounded-2xl border border-ink/10 bg-white/35 p-3 transition-colors hover:bg-white/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-ink text-brand-amber">
                <FaWhatsapp aria-hidden="true" className="size-3.5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-mono text-[9px] uppercase tracking-[0.14em] text-ink/60">
                  WhatsApp
                </span>
                <span className="mt-1 block truncate text-sm font-medium text-ink">
                  {CONTACT_PHONE_DISPLAY}
                </span>
              </span>
            </a>
          </div>

          <p className="mt-5 flex items-center gap-2 text-xs text-ink/70">
            <span className="relative flex size-2 shrink-0">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-ink opacity-40" />
              <span className="relative inline-flex size-2 rounded-full bg-ink" />
            </span>
            Based in Dhaka, Bangladesh · Available worldwide
          </p>
        </div>

        <div className="rounded-[2rem] border border-white/20 bg-[#fffefa] p-5 text-ink shadow-[0_35px_90px_-40px_rgba(17,13,7,0.7)] sm:p-8 lg:p-10">
          <div className="flex items-start justify-between gap-6 border-b border-black/10 pb-6">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-ink">
                Project brief
              </p>
              <h3 className="mt-2 text-2xl font-semibold tracking-[-0.04em] sm:text-3xl">
                Tell us about your project.
              </h3>
            </div>
            <span className="hidden rounded-full border border-brand/15 bg-brand/5 px-3 py-1.5 text-[10px] font-medium text-brand-ink sm:inline-flex">
              <span className="mr-1.5 text-red-500">*</span> Required
            </span>
          </div>

          <form onSubmit={handleSubmit} className="mt-7">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-semibold text-[#393832]">
                Your name <span className="text-brand-ink">*</span>
                <input
                  required
                  type="text"
                  name="name"
                  maxLength={100}
                  autoComplete="name"
                  placeholder="Full name"
                  className={fieldClass}
                />
              </label>

              <label className="block text-sm font-semibold text-[#393832]">
                Email address <span className="text-brand-ink">*</span>
                <input
                  required
                  type="email"
                  name="email"
                  maxLength={200}
                  autoComplete="email"
                  placeholder="you@company.com"
                  className={fieldClass}
                />
              </label>

              <label className="block text-sm font-semibold text-[#393832]">
                Phone number
                <input
                  type="tel"
                  name="phone"
                  maxLength={40}
                  autoComplete="tel"
                  placeholder="+880 1XXXXXXXXX"
                  className={fieldClass}
                />
              </label>

              <label className="block text-sm font-semibold text-[#393832]">
                Project name
                <input
                  type="text"
                  name="projectName"
                  maxLength={120}
                  autoComplete="organization"
                  placeholder="Product or company name"
                  className={fieldClass}
                />
              </label>
            </div>

            <label className="mt-5 block text-sm font-semibold text-[#393832]">
              What would you like to build?
              <select
                name="projectType"
                defaultValue=""
                className={`${fieldClass} appearance-none bg-[linear-gradient(45deg,transparent_50%,#f7801f_50%),linear-gradient(135deg,#f7801f_50%,transparent_50%)] bg-[length:5px_5px,5px_5px] bg-[position:calc(100%-19px)_50%,calc(100%-14px)_50%] bg-no-repeat pr-11`}
              >
                <option value="">Select a project or idea type</option>
                {projectTypes.map((projectType) => (
                  <option key={projectType} value={projectType}>
                    {projectType}
                  </option>
                ))}
              </select>
            </label>

            <label className="mt-5 block text-sm font-semibold text-[#393832]">
              Project or idea details
              <textarea
                name="message"
                maxLength={2000}
                rows={5}
                placeholder="Share the problem, goal, current stage, or anything useful for our first conversation…"
                className={`${fieldClass} resize-y py-3.5 leading-6`}
              />
            </label>

            {submitState === "error" && (
              <p role="alert" className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700">
                {submitError}
              </p>
            )}

            <div className="mt-7 flex flex-col gap-4 border-t border-black/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p id="contact-form-note" className="max-w-xs text-xs leading-5 text-[#77746b]">
                Your inquiry goes straight to the QuiteSolution project team.
              </p>
              <button
                type="submit"
                disabled={submitState === "submitting"}
                aria-describedby="contact-form-note"
                className="group inline-flex min-h-13 shrink-0 items-center justify-center gap-3 rounded-full bg-ink px-6 text-sm font-semibold text-white transition duration-300 hover:bg-brand hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand disabled:cursor-wait disabled:opacity-65"
              >
                {submitState === "submitting" ? "Sending…" : "Send project details"}
                <span className="grid size-7 place-items-center rounded-full bg-white/10 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                  {submitState === "submitting" ? (
                    <LuLoaderCircle aria-hidden="true" className="size-4 animate-spin" />
                  ) : (
                    <LuArrowUpRight aria-hidden="true" className="size-4" />
                  )}
                </span>
              </button>
            </div>

            <p className="mt-4 flex items-center gap-2 text-[11px] text-[#8a877e]">
              <LuCheck aria-hidden="true" className="size-3.5 text-brand-ink" />
              Your details are only used to discuss this inquiry.
            </p>
          </form>
        </div>
      </div>

      {submitState === "success" && (
        <div
          role="status"
          aria-live="polite"
          className="contact-success-toast fixed bottom-4 right-4 z-[100] w-[calc(100%-2rem)] max-w-md overflow-hidden rounded-2xl border border-emerald-200 bg-[#fffefa] text-ink shadow-[0_24px_70px_-20px_rgba(12,24,20,0.55)] sm:bottom-6 sm:right-6"
        >
          <div className="flex items-start gap-3 p-4 pr-3 sm:p-5 sm:pr-4">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-emerald-100 text-emerald-700">
              <LuCheck aria-hidden="true" className="size-5" />
            </span>
            <p className="min-w-0 flex-1 pt-0.5 text-sm leading-6 text-[#4d4b44]">
              <strong className="block font-semibold text-ink">
                Inquiry sent successfully
              </strong>
              Thanks — your project inquiry has reached our team. We&apos;ll
              respond using the email address you provided.
            </p>
            <button
              type="button"
              onClick={() => setSubmitState("idle")}
              aria-label="Close success message"
              className="grid size-9 shrink-0 place-items-center rounded-full text-[#77746b] transition hover:bg-black/5 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <LuX aria-hidden="true" className="size-4" />
            </button>
          </div>
          <span aria-hidden="true" className="contact-success-timer block h-1 bg-emerald-500" />
        </div>
      )}
    </section>
  );
};

export default LetsTalk;
