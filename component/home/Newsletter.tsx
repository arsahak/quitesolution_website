"use client";

import { submitContactInquiryAction } from "@/app/actions/contact";
import Reveal from "@/component/ui/Reveal";
import RollText from "@/component/ui/RollText";
import { Eyebrow } from "@/component/ui/SectionHeader";
import { useId, useState, type FormEvent } from "react";
import { LuCheck, LuMail } from "react-icons/lu";

type Status = "idle" | "sending" | "done" | "error";

const perks = [
  "Practical guides on software, AI and growth",
  "Lessons from the projects we build",
  "A first look at our own products",
];

/** Newsletter sign-up, shown on the home page after the FAQ. */
const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const inputId = useId();
  const messageId = useId();

  // There is no newsletter list yet: a subscription arrives in the contact inbox.
  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("sending");
    setError("");

    const result = await submitContactInquiryAction({
      name: "Newsletter subscriber",
      email: email.trim(),
      projectType: "Newsletter",
      message: "Please add me to the QuiteSolution newsletter.",
    });

    if (result.ok) {
      setStatus("done");
      setEmail("");
    } else {
      setStatus("error");
      setError(result.error || "Something went wrong. Please try again.");
    }
  };

  return (
    <section aria-labelledby="newsletter-heading" className="bg-home-paper section-py">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[32px] bg-[#0a0705] px-6 py-10 text-white shadow-[0_40px_80px_-40px_rgba(17,13,7,0.6)] sm:px-10 sm:py-12 lg:px-14 lg:py-14">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
              <div className="absolute inset-0 [background-image:radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:linear-gradient(to_bottom,#000,transparent_80%)]" />
              <div className="absolute -right-24 -top-24 size-80 rounded-full bg-brand/30 blur-[100px]" />
              <div className="absolute -bottom-32 -left-20 size-72 rounded-full bg-brand-amber/10 blur-[100px]" />
            </div>

            <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
              <div className="flex flex-col items-start gap-5">
                <Eyebrow tone="dark">Newsletter</Eyebrow>
                <h2
                  id="newsletter-heading"
                  className="text-balance text-[28px] font-medium leading-[1.2] tracking-[-0.025em] sm:text-[36px] lg:text-[40px]"
                >
                  Ideas for building what&apos;s next —{" "}
                  <span className="text-white/45">straight to your inbox.</span>
                </h2>
                <ul className="flex flex-col gap-2.5">
                  {perks.map((perk) => (
                    <li key={perk} className="flex items-center gap-3 text-[15px] text-white/70">
                      <span className="grid size-5 shrink-0 place-items-center rounded-full bg-brand/20 text-brand-amber">
                        <LuCheck aria-hidden="true" className="size-3" />
                      </span>
                      {perk}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                {status === "done" ? (
                  <div
                    role="status"
                    className="flex items-center gap-4 rounded-[24px] border border-white/10 bg-white/[0.05] p-6"
                  >
                    <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#72c92c]/15 text-[#8be04a]">
                      <LuCheck aria-hidden="true" className="size-6" />
                    </span>
                    <div>
                      <p className="text-lg font-medium">Thanks for subscribing!</p>
                      <p className="mt-1 text-sm text-white/60">
                        We&apos;ll be in touch with our next update.
                      </p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={onSubmit}>
                    <label htmlFor={inputId} className="text-sm font-medium text-white/80">
                      Your email address
                    </label>
                    <div className="mt-3 flex flex-col gap-3 rounded-[28px] border border-white/15 bg-white/[0.05] p-2 backdrop-blur-md transition-colors focus-within:border-brand/60 sm:flex-row sm:items-center sm:rounded-full">
                      <div className="flex min-w-0 flex-1 items-center gap-3 px-4 py-2 sm:py-0">
                        <LuMail aria-hidden="true" className="size-5 shrink-0 text-white/45" />
                        <input
                          id={inputId}
                          type="email"
                          name="email"
                          required
                          autoComplete="email"
                          placeholder="you@company.com"
                          value={email}
                          onChange={(event) => setEmail(event.target.value)}
                          disabled={status === "sending"}
                          aria-describedby={messageId}
                          aria-invalid={status === "error" || undefined}
                          className="min-w-0 flex-1 bg-transparent text-base text-white placeholder:text-white/35 focus:outline-none disabled:opacity-60"
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={status === "sending"}
                        className="roll-trigger inline-flex h-12 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white px-7 text-sm font-bold uppercase tracking-[3px] text-ink shadow-[0_0_40px_-12px_rgba(251,184,54,0.6)] transition-colors duration-300 hover:bg-brand-amber focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0705] disabled:cursor-wait disabled:opacity-70"
                      >
                        <RollText text={status === "sending" ? "Sending…" : "Subscribe"} />
                      </button>
                    </div>
                    <p
                      id={messageId}
                      aria-live="polite"
                      className={`mt-3 px-2 text-sm ${status === "error" ? "text-[#ff8a7a]" : "text-white/45"}`}
                    >
                      {status === "error" ? error : "No spam. Just useful updates from our team."}
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Newsletter;
