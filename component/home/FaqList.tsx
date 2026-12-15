"use client";

import Reveal from "@/component/ui/Reveal";
import { useId, useState } from "react";
import { LuPlus } from "react-icons/lu";

const ease = "ease-[cubic-bezier(0.22,1,0.36,1)]";

/**
 * FAQ accordion: one answer open at a time, the first open on load.
 * Answers slide open by animating the grid row from 0fr to 1fr, which works in every
 * browser; closed answers stay in the HTML for search engines but are inert.
 */
const FaqList = ({ faqs }: { faqs: { question: string; answer: string }[] }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <ul className="flex flex-col gap-3">
      {faqs.map(({ question, answer }, index) => {
        const isOpen = openIndex === index;
        const buttonId = `${baseId}-question-${index}`;
        const panelId = `${baseId}-answer-${index}`;

        return (
          <Reveal as="li" key={question} delay={index * 60}>
            <div
              className={`rounded-[22px] border bg-white transition-[border-color,box-shadow] duration-300 ${
                isOpen
                  ? "border-brand/40 shadow-[0_24px_50px_-30px_rgba(17,13,7,0.35)]"
                  : "border-black/[0.08] hover:border-brand/30"
              }`}
            >
              <h3>
                <button
                  type="button"
                  id={buttonId}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full cursor-pointer items-center justify-between gap-6 rounded-[22px] px-5 py-5 text-left text-[17px] font-medium leading-snug tracking-[-0.01em] text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:px-7 sm:py-6 sm:text-lg"
                >
                  {question}
                  <span
                    aria-hidden="true"
                    className={`grid size-9 shrink-0 place-items-center rounded-full transition-[rotate,background-color,color] duration-500 motion-reduce:transition-none ${ease} ${
                      isOpen
                        ? "rotate-45 bg-[linear-gradient(150deg,#fbb836_0%,#f7801f_55%,#f5671c_100%)] text-ink"
                        : "bg-home-tint text-brand-ink"
                    }`}
                  >
                    <LuPlus className="size-4" />
                  </span>
                </button>
              </h3>

              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className={`grid transition-[grid-template-rows] duration-500 motion-reduce:transition-none ${ease} ${
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden" inert={!isOpen}>
                  <p
                    className={`px-5 pb-6 text-[15px] leading-7 text-[#5d5b54] transition-[opacity,translate] duration-500 motion-reduce:transition-none sm:px-7 sm:pr-20 ${ease} ${
                      isOpen ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
                    }`}
                  >
                    {answer}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        );
      })}
    </ul>
  );
};

export default FaqList;
