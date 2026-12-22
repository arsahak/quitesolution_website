import type { Metadata } from "next";
import QRCode from "qrcode";
import EPad from "@/component/epad/EPad";
import { EpadLock, LockButton } from "@/component/epad/EpadLock";
import { Eyebrow } from "@/component/ui/SectionHeader";
import { digitalSignature, isUnlocked } from "@/lib/epadVerify";
import { siteConfig } from "@/lib/site";

// An internal tool: kept out of search results and the sitemap.
export const metadata: Metadata = {
  title: "E-Pad",
  description: "Write letters and invoices on the QuiteSolution letterhead and download them as PDF.",
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

const page = async () => {
  // Locked: only the PIN popup is sent. No editor, no signature.
  const unlocked = await isUnlocked();

  return (
    <div className="bg-home-paper print:bg-white">
      <header className="section-py print:hidden">
        <div className="mx-auto flex w-full max-w-[1400px] flex-wrap items-end justify-between gap-6 px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col items-start gap-4">
            <Eyebrow>Internal tool</Eyebrow>
            <h1 className="text-[34px] font-medium leading-[1.12] tracking-[-0.035em] text-ink sm:text-5xl dark:text-white">
              E-Pad
            </h1>
            <p className="max-w-2xl text-base leading-7 text-[#5d5b54] dark:text-white/60">
              Write appointment, offer and experience letters, any other letter, or an invoice on the
              company pad, then download it as a PDF. Each download is saved, and its QR code opens
              the saved copy.
            </p>
          </div>
          {unlocked ? <LockButton /> : null}
        </div>
      </header>
      {unlocked ? <Editor /> : <div className="min-h-[60vh]" aria-hidden="true" />}
      {unlocked ? null : <EpadLock />}
    </div>
  );
};

async function Editor() {
  // Shown on the pad while the reference number is not valid. It only opens the verify page.
  const placeholderQr = await QRCode.toString(`${siteConfig.url}/verify`, {
    type: "svg",
    margin: 0,
    errorCorrectionLevel: "M",
    color: { dark: "#110d07", light: "#ffffff00" },
  });
  return <EPad placeholderQr={placeholderQr} digitalSignature={digitalSignature()} />;
}

export default page;
