"use client";

import { submitContactInquiryAction } from "@/app/actions/contact";
import RollText from "@/component/ui/RollText";
import { siteConfig } from "@/lib/site";
import { useState, type FormEvent } from "react";
import { FaFacebookF } from "react-icons/fa6";
import { LuCheck, LuMail } from "react-icons/lu";

type Status = "idle" | "sending" | "done" | "error";

/** Community + newsletter banner shown above the footer. */
const CommunityNewsletter = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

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
    <section aria-label="Community and newsletter" className="bg-home-paper px-5 pb-16 pt-4 sm:px-8 sm:pb-20 lg:px-10">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 overflow-hidden rounded-[28px] shadow-[0_30px_70px_-30px_rgba(17,13,7,0.45)] md:grid-cols-2">
        <div className="relative isolate min-w-0 overflow-hidden bg-[#1c1611] p-8 sm:p-10 lg:p-12">
          <span
            aria-hidden="true"
            className="absolute -left-16 -top-20 -z-10 size-56 rounded-full bg-brand/25 blur-3xl"
          />
          <p className="font-mono text-sm text-white/70">{siteConfig.name} Community</p>
          <h2 className="mt-4 max-w-md text-2xl font-medium leading-snug tracking-[-0.02em] text-brand-amber sm:text-[28px]">
            Connect with builders and the {siteConfig.name} team on Facebook!
          </h2>
          <a
            href={siteConfig.socials.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="roll-trigger mt-7 inline-flex h-13 items-center gap-3 rounded-full bg-brand px-7 text-sm font-bold uppercase tracking-[3px] text-ink transition-colors hover:bg-brand-amber focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1c1611]"
          >
            <FaFacebookF aria-hidden="true" className="size-4" />
            <RollText text="Join now" />
          </a>
        </div>

        <div className="min-w-0 bg-[#0f0b07] p-8 sm:p-10 lg:p-12">
          <p className="font-mono text-sm text-white/70">{siteConfig.name} Newsletter</p>
          <p className="mt-4 max-w-md text-base leading-7 text-white sm:text-lg">
            Stay in the loop with new projects, practical tips and the latest
            updates, delivered right to your inbox.
          </p>

          {status === "done" ? (
            <p
              role="status"
              className="mt-7 inline-flex items-center gap-3 rounded-full border border-[#72c92c]/30 bg-[#72c92c]/10 px-5 py-3.5 text-[15px] font-medium text-[#9be05f]"
            >
              <LuCheck aria-hidden="true" className="size-5" />
              Thanks! You&apos;re on the list.
            </p>
          ) : (
            <form onSubmit={onSubmit} className="mt-7">
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] p-1.5 focus-within:border-brand/60">
                <LuMail aria-hidden="true" className="ml-3 size-5 shrink-0 text-white/50 sm:ml-4" />
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Enter your email"
                  className="min-w-0 flex-1 bg-transparent py-3 font-mono text-sm text-white placeholder:text-white/40 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="roll-trigger inline-flex h-11 shrink-0 cursor-pointer items-center rounded-full bg-white/15 px-4 text-xs sm:h-12 sm:px-6 sm:text-sm font-bold uppercase tracking-[3px] text-white transition-colors hover:bg-brand hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand disabled:cursor-wait disabled:opacity-60"
                >
                  <RollText text={status === "sending" ? "Sending" : "Subscribe"} />
                </button>
              </div>
              {status === "error" && (
                <p role="alert" className="mt-3 px-2 text-sm text-[#ff9a8a]">
                  {error}
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default CommunityNewsletter;
