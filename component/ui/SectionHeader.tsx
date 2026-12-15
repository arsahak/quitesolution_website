import companyIcon from "@/public/assets/company-logo/company-icon.png";
import Image from "next/image";
import type { ReactNode } from "react";

/** Small bordered label above a section heading, e.g. "About us —". */
export const Eyebrow = ({
  children,
  tone = "light",
}: {
  children: ReactNode;
  tone?: "light" | "dark" | "brand";
}) => (
  <span
    className={`inline-flex items-center gap-2.5 rounded-xl border px-4 py-1 text-[15px] font-medium ${
      tone === "dark"
        ? "border-white/30 text-white"
        : tone === "brand"
          ? "border-ink/60 bg-white/85 text-ink"
          : "border-ink/70 text-ink"
    }`}
  >
    <Image src={companyIcon} alt="" sizes="18px" className="size-[18px]" />
    {children} —
  </span>
);

/**
 * Eyebrow and heading on the left; optional description and action on the right.
 * On phones everything stacks and is centred.
 */
const SectionHeader = ({
  id,
  eyebrow,
  title,
  description,
  action,
  tone = "light",
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  tone?: "light" | "dark";
}) => (
  <div className="flex flex-col items-center gap-8 text-center sm:items-stretch sm:text-left lg:flex-row lg:items-end lg:justify-between lg:gap-16">
    <div className="flex max-w-3xl flex-col items-center gap-5 sm:items-start">
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <h2
        id={id}
        className={`text-balance text-[28px] font-medium leading-[1.25] tracking-[-0.025em] sm:text-[36px] lg:text-[42px] ${
          tone === "dark" ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
    </div>

    {(description || action) && (
      <div className="flex max-w-md flex-col items-center gap-6 sm:items-start lg:pb-1.5">
        {description && (
          <p
            className={`text-base leading-7 ${
              tone === "dark" ? "text-white/70" : "text-[#5d5b54]"
            }`}
          >
            {description}
          </p>
        )}
        {action}
      </div>
    )}
  </div>
);

export default SectionHeader;
