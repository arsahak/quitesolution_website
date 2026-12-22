import type { Metadata } from "next";
import { LuMail, LuScanLine } from "react-icons/lu";
import { siteConfig } from "@/lib/site";

// Where a pad's placeholder QR code leads: it carries no verification code.
export const metadata: Metadata = {
  title: "Verify a document",
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

const page = () => {
  return (
    <div className="section-py bg-home-paper">
      <div className="mx-auto w-full max-w-xl px-5 pt-16 sm:px-8 sm:pt-20">
        <div className="overflow-hidden rounded-3xl border border-black/[0.07] bg-white shadow-[0_24px_60px_-30px_rgba(17,13,7,0.35)]">
          <div className="flex items-center gap-4 bg-ink px-6 py-5 text-white">
            <LuScanLine aria-hidden="true" className="size-10 shrink-0 text-brand-soft" />
            <div>
              <h1 className="text-xl font-semibold">Verify a {siteConfig.name} document</h1>
              <p className="text-sm text-white/70">This QR code has no reference number</p>
            </div>
          </div>
          <div className="space-y-4 px-6 py-5 text-sm leading-6 text-[#5d5b54]">
            <p>
              Documents we issue carry a QR code with their own reference number (for example
              QS/HR/2026/001) printed beside it. Scanning that code opens a page that confirms the
              document and shows the original.
            </p>
            <p>
              The code you scanned does not carry one, so this document cannot be confirmed from it.
              Please ask us to confirm it before you rely on it.
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2 font-medium text-brand-ink hover:underline"
            >
              <LuMail aria-hidden="true" className="size-4" />
              Ask us at {siteConfig.email}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
