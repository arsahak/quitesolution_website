import type { Metadata } from "next";
import QRCode from "qrcode";
import { LuBadgeCheck, LuCircleX, LuMail, LuShieldAlert, LuWifiOff } from "react-icons/lu";
import { InvoicePreview, Letterhead, LetterPreview, type Signatory } from "@/component/epad/Pad";
import { isLetterKind, savedInvoice, savedLetter, type PublicEpadDocument } from "@/component/epad/record";
import SheetZoom from "@/component/epad/SheetZoom";
import { docKindLabels, formatDate, isValidRef, verifyPath } from "@/component/epad/templates";
import { digitalSignature, EPAD_API } from "@/lib/epadVerify";
import { siteConfig } from "@/lib/site";

// Where the QR code on an E-Pad document leads. Kept out of search results.
export const metadata: Metadata = {
  title: "Verify a document",
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

type Lookup =
  | { found: true; doc: PublicEpadDocument }
  | { found: false; reason: "missing" | "offline" };

async function lookup(refNo: string): Promise<Lookup> {
  if (!isValidRef(refNo)) return { found: false, reason: "missing" };
  try {
    // Never cached: a revoked document must show as revoked at once.
    const res = await fetch(`${EPAD_API}/public?ref=${encodeURIComponent(refNo)}`, { cache: "no-store" });
    if (res.status === 404 || res.status === 422) {
      // Only the API's own (JSON) answer means "no such document"; any other 404 means the API is not there.
      const fromApi = res.headers.get("content-type")?.includes("application/json");
      return { found: false, reason: fromApi ? "missing" : "offline" };
    }
    if (!res.ok) return { found: false, reason: "offline" };
    const { data } = await res.json();
    return data ? { found: true, doc: data } : { found: false, reason: "missing" };
  } catch {
    return { found: false, reason: "offline" };
  }
}

function decodeRef(segments: string[]) {
  try {
    return segments.map((s) => decodeURIComponent(s)).join("/");
  } catch {
    return "";
  }
}

const page = async ({ params }: { params: Promise<{ ref: string[] }> }) => {
  const { ref } = await params;
  const refNo = decodeRef(ref);
  const result = await lookup(refNo);

  return (
    <div className="section-py bg-home-paper">
      <div className="mx-auto w-full max-w-[860px] px-5 pt-16 sm:px-8 sm:pt-20">
        {result.found ? (
          <Found doc={result.doc} />
        ) : (
          <div className="mx-auto max-w-xl">
            <NotVerified refNo={refNo} offline={result.reason === "offline"} />
          </div>
        )}
      </div>
    </div>
  );
};

async function Found({ doc }: { doc: PublicEpadDocument }) {
  const valid = doc.status === "valid";
  const title = doc.title || docKindLabels[doc.kind];
  const isInvoice = doc.kind === "invoice";
  const rows: [string, string][] = [
    [isInvoice ? "Invoice no." : "Reference", doc.refNo],
    ["Issued on", formatDate(doc.issueDate) || doc.issueDate],
    [isInvoice ? "Billed to" : "Issued to", doc.recipient],
    [doc.detailLabel || "Details", doc.detailValue],
    ["Signed by", [doc.signatory?.name, doc.signatory?.title].filter(Boolean).join(", ")],
  ];

  const qrUrl = `${siteConfig.url}${verifyPath(doc.refNo)}`;
  const svg = await QRCode.toString(qrUrl, {
    type: "svg",
    margin: 0,
    errorCorrectionLevel: "M",
    color: { dark: "#110d07", light: "#ffffff00" },
  });
  const signatory: Signatory = {
    name: doc.signatory?.name ?? "",
    title: doc.signatory?.title ?? "",
    mode: doc.signatory?.mode ?? "none",
    seal: doc.signatory?.seal ?? "none",
    signature: doc.signatory?.signatureImage || null,
    digital: digitalSignature(),
  };

  return (
    <div className="flex flex-col gap-10">
      <section className="overflow-hidden rounded-3xl border border-black/[0.07] bg-white shadow-[0_24px_60px_-30px_rgba(17,13,7,0.35)]">
        <div className="flex flex-col items-center gap-4 px-6 pb-6 pt-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-ink">{siteConfig.name} document</p>
          <h1 className="text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl">{title}</h1>
          {valid ? (
            <div className="flex items-center gap-2.5 rounded-full bg-emerald-50 py-2 pl-2 pr-5 text-emerald-800 ring-1 ring-emerald-600/20">
              <LuBadgeCheck aria-hidden="true" className="size-8 text-emerald-600" />
              <span className="text-base font-semibold">Valid document</span>
            </div>
          ) : (
            <div className="flex items-center gap-2.5 rounded-full bg-red-50 py-2 pl-2 pr-5 text-red-700 ring-1 ring-red-600/20">
              <LuCircleX aria-hidden="true" className="size-8 text-red-600" />
              <span className="text-base font-semibold">Revoked: no longer valid</span>
            </div>
          )}
          <p className="max-w-md text-sm leading-6 text-[#5d5b54]">
            {valid
              ? `Issued by ${siteConfig.name}. The original is shown below: the paper or PDF in front of you should match it.`
              : `${siteConfig.name} withdrew this document${doc.revokedAt ? ` on ${new Date(doc.revokedAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}` : ""}. Do not rely on it.`}
          </p>
          {!valid && doc.revokedReason ? (
            <p className="rounded-xl bg-red-50 px-4 py-2 text-sm text-red-700">Reason: {doc.revokedReason}</p>
          ) : null}
        </div>
        <dl className="grid border-t border-black/[0.06] sm:grid-cols-2">
          {rows
            .filter(([, value]) => value)
            .map(([label, value]) => (
              <div key={label} className="border-b border-black/[0.06] px-6 py-3 text-sm sm:odd:border-r sm:[&:last-child:nth-child(odd)]:col-span-2 sm:[&:last-child:nth-child(odd)]:border-r-0">
                <dt className="text-xs text-[#5d5b54]">{label}</dt>
                <dd className={`mt-0.5 font-medium text-ink ${label === "Reference" || label === "Invoice no." ? "font-mono" : ""}`}>
                  {value}
                </dd>
              </div>
            ))}
        </dl>
      </section>

      <section className="flex flex-col gap-4">
        <div className="text-center">
          <h2 className="text-lg font-semibold text-ink">Original {title.toLowerCase()}</h2>
          <p className="text-sm text-[#5d5b54]">As saved when it was issued.</p>
        </div>
        <SheetZoom>
          <Letterhead docLabel={title} refNo={doc.refNo} verification={{ svg, id: doc.refNo }} placeholderQr={svg}>
            {isInvoice ? (
              <InvoicePreview data={savedInvoice(doc.content?.invoice)} signatory={signatory} />
            ) : isLetterKind(doc.kind) ? (
              <LetterPreview kind={doc.kind} data={savedLetter(doc.kind, doc.content?.letter)} signatory={signatory} />
            ) : null}
          </Letterhead>
        </SheetZoom>
      </section>
    </div>
  );
}

function NotVerified({ refNo, offline }: { refNo: string; offline: boolean }) {
  const Icon = offline ? LuWifiOff : LuShieldAlert;
  return (
    <div className="overflow-hidden rounded-3xl border border-black/[0.07] bg-white shadow-[0_24px_60px_-30px_rgba(17,13,7,0.35)]">
      <div className={`flex items-center gap-4 px-6 py-5 text-white ${offline ? "bg-ink" : "bg-red-600"}`}>
        <Icon aria-hidden="true" className="size-10 shrink-0" />
        <div>
          <h1 className="text-xl font-semibold">{offline ? "Could not check right now" : "Not verified"}</h1>
          <p className="text-sm text-white/85">
            {offline ? "Please try again in a few minutes" : `${siteConfig.name} has no document with this number`}
          </p>
        </div>
      </div>
      <div className="space-y-4 px-6 py-5 text-sm leading-6 text-[#5d5b54]">
        {refNo ? (
          <p>
            Reference: <span className="font-mono font-medium text-ink">{refNo}</span>
          </p>
        ) : null}
        <p>
          {offline
            ? "Our verification service did not answer. This says nothing about the document itself."
            : "We could not find this document. The code may have been copied wrongly, changed, or made by someone else. Do not rely on the document until we confirm it."}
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
  );
}

export default page;
