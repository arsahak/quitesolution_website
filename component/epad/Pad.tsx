/* eslint-disable @next/next/no-img-element -- the signature is a local data: URL */
import Image from "next/image";
import { Fragment, type ReactNode } from "react";
import { LuGlobe, LuMail, LuMapPin, LuPhone } from "react-icons/lu";
import { siteConfig } from "@/lib/site";
import companyIcon from "@/public/assets/company-logo/company-icon.png";
import { CompanySeal, SignatorySeal, sealRole } from "./Seal";
import logo from "@/public/assets/company-logo/quitesolution-logo-full.png";
import {
  formatDate,
  invoiceTotals,
  letterTemplates,
  money,
  resolveLetter,
  toNumber,
  type InvoiceData,
  type LetterData,
  type LetterKind,
} from "./templates";

export type SignatureMode = "digital" | "image" | "none";
export type SealStyle = "signatory" | "company" | "none";

export type Signatory = {
  name: string;
  title: string;
  /** An uploaded signature image, as a data: URL. */
  signature: string | null;
  /** Which signature goes on the pad: the digital signature (from the server), an uploaded image, or none. */
  mode: SignatureMode;
  /** The digital signature as a data: URL, served by the page. Never saved in the browser. */
  digital?: string | null;
  /** Which seal is stamped beside the signature: the signatory's own, the company's, or none. */
  seal: SealStyle;
};

const { address } = siteConfig;
const host = new URL(siteConfig.url).host;

export type PadVerification = { svg: string; id: string };

const INK = "#110d07";
const CREAM = "#fbf5ec";

/*
 * Letterhead artwork, drawn in millimetres (1 SVG unit = 1mm) so it lines up
 * with the A4 sheet. It borrows from the logo: the ring of the Q sits in the
 * top-right corner, and the Q's slanted tail sets the angle of the header's
 * cut and the footer's edge, which run parallel (8mm down across the page).
 */
function HeadArt() {
  return (
    <svg aria-hidden="true" viewBox="0 0 210 32" className="absolute inset-0 h-[32mm] w-[210mm]">
      <defs>
        <linearGradient id="epad-q" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fbb836" />
          <stop offset="0.55" stopColor="#f7801f" />
          <stop offset="1" stopColor="#f2621a" />
        </linearGradient>
        <linearGradient id="epad-cut" x1="0" x2="1">
          <stop offset="0" stopColor="#fbb836" />
          <stop offset="0.5" stopColor="#f7801f" />
          <stop offset="1" stopColor="#f2621a" />
        </linearGradient>
        <clipPath id="epad-head-clip">
          <polygon points="0,0 210,0 210,30 0,23" />
        </clipPath>
      </defs>
      <polygon points="0,0 210,0 210,30 0,23" fill={CREAM} />
      <g clipPath="url(#epad-head-clip)">
        {/* The Q of the logo, cropped by the corner: a fine outer orbit, the ring, and its tail. */}
        <circle cx="207" cy="1" r="22" fill="none" stroke="#f3cfa8" strokeWidth="0.35" />
        <circle cx="207" cy="1" r="14.5" fill="none" stroke="url(#epad-q)" strokeWidth="6.5" />
        <polygon points="197.5,9.5 204,9.5 221,30 214.5,30" fill="url(#epad-q)" />
      </g>
      <polygon points="0,23 210,30 210,31.3 0,24.3" fill="url(#epad-cut)" />
    </svg>
  );
}

function FootArt() {
  return (
    <svg aria-hidden="true" viewBox="0 0 210 26" className="absolute inset-0 h-[26mm] w-[210mm]">
      <defs>
        <linearGradient id="epad-foot-cut" x1="0" x2="1">
          <stop offset="0" stopColor="#f2621a" />
          <stop offset="0.5" stopColor="#f7801f" />
          <stop offset="1" stopColor="#fbb836" />
        </linearGradient>
      </defs>
      <polygon points="0,6.7 210,13.7 210,15 0,8" fill="url(#epad-foot-cut)" />
      <polygon points="0,8 210,15 210,26 0,26" fill={INK} />
    </svg>
  );
}

/**
 * One A4 sheet of company letterhead. A document is always one page: on screen
 * the sheet grows if the content is too long (the editor then refuses to
 * download it), and printed it is exactly one A4 page, laid out as on screen.
 */
export function Letterhead({
  children,
  docLabel,
  refNo,
  verification,
  placeholderQr,
}: {
  children: ReactNode;
  /** Printed up the right margin, e.g. "Appointment letter". */
  docLabel: string;
  refNo: string;
  /** The QR code that proves the document is genuine. */
  verification: PadVerification | null;
  /** SVG of a QR code that only links to the verify page, shown while there is no real one. */
  placeholderQr: string;
}) {
  return (
    <div className="epad-sheet relative flex min-h-[297mm] w-[210mm] flex-col overflow-hidden bg-white text-[#1d1a15] shadow-[0_1px_2px_rgba(17,13,7,0.06),0_24px_60px_-20px_rgba(17,13,7,0.25)] print:shadow-none">
      <Image
        src={companyIcon}
        alt=""
        aria-hidden="true"
        className="epad-mark pointer-events-none absolute left-1/2 top-1/2 w-[80mm] -translate-x-1/2 -translate-y-1/2 opacity-[0.05]"
      />

      {/* Margin marks: fold lines at a third and two thirds, and the document's name up the right edge. */}
      <div aria-hidden="true" className="epad-margin pointer-events-none absolute inset-y-0 left-0 z-[2] w-[210mm]">
        <span className="absolute left-0 top-[99mm] h-px w-[4mm] bg-[#ddd6c7]" />
        <span className="absolute left-0 top-[198mm] h-px w-[4mm] bg-[#ddd6c7]" />
        <p className="absolute right-[7mm] top-1/2 -translate-y-1/2 rotate-180 whitespace-nowrap text-[6pt] font-medium uppercase tracking-[0.4em] text-[#bdb4a2] [writing-mode:vertical-rl]">
          <span className="text-[#e2620f]">{siteConfig.name}</span>
          <span className="mx-[2.5mm]">/</span>
          {docLabel}
          {refNo ? (
            <>
              <span className="mx-[2.5mm]">/</span>
              {refNo}
            </>
          ) : null}
        </p>
      </div>

      <header className="epad-head relative z-[1] h-[var(--epad-head)] bg-white">
        <HeadArt />
        <Image src={logo} alt={siteConfig.name} className="absolute left-[20mm] top-[7mm] h-[11mm] w-auto" priority />
        <ul className="absolute right-[34mm] top-[6mm] flex flex-col gap-[1.4mm] text-right text-[8pt] font-medium leading-none text-[#3d3930]">
          <ContactLine icon={<LuPhone />}>{siteConfig.phoneDisplay}</ContactLine>
          <ContactLine icon={<LuMail />}>{siteConfig.email}</ContactLine>
          <ContactLine icon={<LuGlobe />}>{host}</ContactLine>
        </ul>
      </header>

      <div className="relative z-[1] flex-1 px-[20mm] pb-[4mm] pt-[5mm]">
        {/* The editor measures this to keep the document to one page. */}
        <div data-epad-content="">{children}</div>
      </div>

      <footer className="epad-foot relative z-[1] h-[var(--epad-foot)]">
        <FootArt />
        <div className="absolute bottom-[3.8mm] left-[20mm] flex gap-[2mm] text-[7.5pt] leading-[1.5] text-white/70">
          <LuMapPin aria-hidden="true" className="mt-[0.5mm] size-[2.8mm] shrink-0 text-[#fbb836]" />
          <div>
            <p>
              <span className="font-semibold text-white">{siteConfig.name}</span>
              <span className="mx-[1.5mm] text-[#fbb836]">·</span>
              {address.street}
            </p>
            <p>
              {address.area}, {address.city} {address.postalCode}, {address.country}
            </p>
          </div>
        </div>

        <div className="absolute bottom-[3.5mm] right-[20mm] flex items-end gap-[3mm]">
          <div className="pb-[0.3mm] text-right leading-[1.45]">
            <p className="text-[6pt] font-semibold uppercase tracking-[0.22em] text-[#fbb836]">Scan to verify</p>
            {/* The reference is already at the top of the page; here, where to check it. */}
            <p className="font-mono text-[7.5pt] font-semibold text-white">{host}/verify</p>
          </div>
          <div className="relative">
            <div
              className="size-[19mm] rounded-[2mm] bg-white p-[1.8mm] shadow-[0_0_0_0.3mm_#f7801f] [&>svg]:size-full"
              // The SVG comes from the qrcode library on our own server.
              dangerouslySetInnerHTML={{ __html: verification?.svg ?? placeholderQr }}
            />
          </div>
        </div>
      </footer>
    </div>
  );
}

function ContactLine({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <li className="flex items-center justify-end gap-[2mm]">
      {children}
      <span
        aria-hidden="true"
        className="grid size-[4.2mm] place-items-center rounded-full bg-white text-[#f2621a] shadow-[0_0_0_0.25mm_#f3dcc2] [&>svg]:size-[2.4mm]"
      >
        {icon}
      </span>
    </li>
  );
}

/** Marks "[Field]" gaps left by empty form fields, so they are easy to spot before downloading. */
function Gaps({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]\n]+\])/);
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <mark key={i} className="rounded-[0.5mm] bg-[#fbb836]/35 px-[0.5mm] text-inherit print:bg-transparent print:px-0">
        {part}
      </mark>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

/**
 * The seal is always stamped at the bottom centre, just below the sign-off.
 * Inside the sign-off row (which reserves room for it with pb and must be the
 * positioned parent) it overlaps the row a little; with `below` it is placed
 * after the row instead, for rows with no free space in the middle.
 */
function SealSlot({ signatory, below = false }: { signatory: Signatory; below?: boolean }) {
  if (signatory.seal === "none") return null;
  return (
    <div
      data-epad-seal=""
      className={
        below
          ? "pointer-events-none mx-auto mt-[2mm] w-fit translate-x-[30px] translate-y-[60px]"
          : "pointer-events-none absolute bottom-0 left-1/2 z-[1] -translate-x-1/2"
      }
    >
      {signatory.seal === "signatory" ? (
        <SignatorySeal name={signatory.name} role={sealRole(signatory.title)} className="size-[34mm]" />
      ) : (
        <CompanySeal className="size-[26mm]" />
      )}
    </div>
  );
}

function SignatureBlock({ signatory, label }: { signatory: Signatory; label?: string }) {
  return (
    <div className="break-inside-avoid">
      <div className="flex h-[17mm] items-end pb-[1mm]">
        {signatory.mode === "digital" ? (
          signatory.digital ? (
            <img
              src={signatory.digital}
              alt="Signature"
              className="-mb-[2mm] max-h-[17mm] max-w-[58mm] object-contain object-left-bottom"
            />
          ) : (
            <span className="mb-[1mm] rounded-[1mm] border border-dashed border-[#d9d2c3] px-[3mm] py-[2mm] text-[7.5pt] text-[#9a927f] print:hidden">
              Digital signature is not set up
            </span>
          )
        ) : signatory.mode === "image" && signatory.signature ? (
          <img
            src={signatory.signature}
            alt="Signature"
            className="-mb-[2mm] max-h-[17mm] max-w-[58mm] object-contain object-left-bottom"
          />
        ) : null}
      </div>
      <div className="w-[58mm] border-t border-[#1d1a15]/50 pt-[1.5mm]">
        {label ? <p className="text-[8.5pt] uppercase tracking-[0.08em] text-[#6b665c]">{label}</p> : null}
        <p className="font-semibold">{signatory.name || "[Name]"}</p>
        {signatory.title ? <p className="text-[9.5pt] text-[#4a463e]">{signatory.title}</p> : null}
        <p className="text-[9.5pt] text-[#4a463e]">{siteConfig.name}</p>
      </div>
    </div>
  );
}

export function LetterPreview({
  kind,
  data,
  signatory,
}: {
  kind: LetterKind;
  data: LetterData;
  signatory: Signatory;
}) {
  const t = letterTemplates[kind];
  const { subject, salutation, body } = resolveLetter(kind, data);
  const showRecipient = t.hasRecipient && (data.recipientName.trim() || data.recipientAddress.trim());

  return (
    <div className="text-[10.5pt] leading-[1.5]">
      <div className="flex items-start justify-between gap-[8mm] text-[9.5pt] text-[#4a463e]">
        <p>{data.refNo ? <>Ref: {data.refNo}</> : null}</p>
        <p>{data.date ? <>Date: {formatDate(data.date)}</> : null}</p>
      </div>

      {showRecipient ? (
        <div className="mt-[5mm]">
          <p className="text-[8.5pt] text-[#6b665c]">To</p>
          <p className="text-[11pt] font-semibold text-[#110d07]">{data.recipientName}</p>
          <p className="whitespace-pre-line text-[#4a463e]">{data.recipientAddress}</p>
        </div>
      ) : null}

      {subject.trim() ? (
        <p className="mt-[5mm] font-semibold">
          Subject: <Gaps text={subject} />
        </p>
      ) : null}

      {salutation.trim() ? (
        <p className="mt-[4mm]">
          <Gaps text={salutation} />
        </p>
      ) : null}

      {/* A blank line starts a new paragraph, set 2.5mm apart rather than a whole empty line. */}
      <div className="mt-[2.5mm] flex flex-col gap-[2.5mm]">
        {body.trim() ? (
          body
            .trim()
            .split(/\n[ \t]*\n/)
            .map((paragraph, i) => (
              <p key={i} className="whitespace-pre-wrap">
                <Gaps text={paragraph} />
              </p>
            ))
        ) : (
          <span className="text-[#1d1a15]/30 print:hidden">Your letter text will appear here.</span>
        )}
      </div>

      <div className="mt-[4mm] break-inside-avoid">
        <div className={`relative flex items-end justify-between gap-[10mm] ${t.acceptance ? "" : "pb-[20mm]"}`}>
          {/* The wide acceptance box fills the middle, so the seal goes below the row. */}
          {t.acceptance ? null : <SealSlot signatory={signatory} />}
          <div>
            {data.closing ? <p>{data.closing}</p> : null}
            <SignatureBlock signatory={signatory} />
          </div>

          {t.acceptance ? (
            <div className="w-[86mm] shrink-0 rounded-[2mm] border border-dashed border-[#d9d2c3] bg-[#fbf8f2] px-[4mm] py-[4mm] text-[9pt] leading-[1.45]">
              <p className="text-[8pt] font-bold uppercase tracking-[0.14em] text-[#e2620f]">Acceptance</p>
              <p className="mt-[1mm] text-[#4a463e]">I have read and accept the terms set out in this letter.</p>
              <div className="mt-[8mm] grid w-full grid-cols-[1.6fr_1fr] gap-x-[4mm] gap-y-[7mm] text-[7.5pt] uppercase tracking-[0.08em] text-[#6b665c]">
                <p className="border-t border-[#1d1a15]/50 pt-[1.2mm]">Signature</p>
                <p className="border-t border-[#1d1a15]/50 pt-[1.2mm]">Date</p>
                <p className="col-span-2 border-t border-[#1d1a15]/50 pt-[1.2mm]">Full name</p>
              </div>
            </div>
          ) : null}
        </div>
        {t.acceptance ? <SealSlot signatory={signatory} below /> : null}
      </div>
    </div>
  );
}

export function InvoicePreview({ data, signatory }: { data: InvoiceData; signatory: Signatory }) {
  const totals = invoiceTotals(data);
  const cur = data.currency;
  const items = data.items.filter((item) => item.description.trim() || item.rate.trim());

  return (
    <div className="text-[10pt] leading-[1.55]">
      <div className="flex items-start justify-between gap-[10mm]">
        <div>
          <p className="text-[24pt] font-semibold leading-none tracking-[-0.02em] text-[#110d07]">Invoice</p>
        </div>
        <dl className="grid grid-cols-[auto_auto] gap-x-[5mm] gap-y-[0.8mm] text-[9.5pt]">
          <dt className="text-[#6b665c]">Invoice no.</dt>
          <dd className="text-right font-medium">{data.number || "—"}</dd>
          <dt className="text-[#6b665c]">Issue date</dt>
          <dd className="text-right font-medium">{formatDate(data.date) || "—"}</dd>
          {data.dueDate ? (
            <>
              <dt className="text-[#6b665c]">Due date</dt>
              <dd className="text-right font-medium">{formatDate(data.dueDate)}</dd>
            </>
          ) : null}
        </dl>
      </div>

      <div className="mt-[9mm] flex items-end justify-between gap-[10mm]">
        <div className="min-w-0">
          <p className="text-[8.5pt] uppercase tracking-[0.08em] text-[#6b665c]">Bill to</p>
          <p className="font-semibold">{data.billName || data.billCompany || "[Client name]"}</p>
          {data.billName && data.billCompany ? <p>{data.billCompany}</p> : null}
          {data.billAddress ? <p className="whitespace-pre-line text-[#4a463e]">{data.billAddress}</p> : null}
          {data.billEmail ? <p className="text-[#4a463e]">{data.billEmail}</p> : null}
        </div>
        <div className="shrink-0 rounded-[2mm] bg-[#fbf1e6] px-[6mm] py-[4mm] text-right">
          <p className="text-[8.5pt] uppercase tracking-[0.08em] text-[#6b665c]">Amount due</p>
          <p className="text-[17pt] font-semibold leading-tight text-[#cf4e0b]">
            {cur} {money(totals.total)}
          </p>
        </div>
      </div>

      <table className="mt-[8mm] w-full border-collapse text-[9.5pt]">
        <thead>
          <tr className="bg-[#110d07] text-left text-[8.5pt] uppercase tracking-[0.06em] text-white">
            <th className="w-[9mm] px-[3mm] py-[2.2mm] font-medium">#</th>
            <th className="px-[3mm] py-[2.2mm] font-medium">Description</th>
            <th className="w-[16mm] px-[3mm] py-[2.2mm] text-right font-medium">Qty</th>
            <th className="w-[28mm] px-[3mm] py-[2.2mm] text-right font-medium">Rate</th>
            <th className="w-[32mm] px-[3mm] py-[2.2mm] text-right font-medium">Amount</th>
          </tr>
        </thead>
        <tbody>
          {items.length === 0 ? (
            <tr className="border-b border-[#e9e4d8]">
              <td colSpan={5} className="px-[3mm] py-[4mm] text-center text-[#1d1a15]/40">
                Add items in the form to list them here.
              </td>
            </tr>
          ) : (
            items.map((item, i) => (
              <tr key={item.id} className="break-inside-avoid border-b border-[#e9e4d8] align-top">
                <td className="px-[3mm] py-[2.4mm] text-[#6b665c]">{i + 1}</td>
                <td className="whitespace-pre-line px-[3mm] py-[2.4mm]">{item.description}</td>
                <td className="px-[3mm] py-[2.4mm] text-right tabular-nums">{item.qty}</td>
                <td className="px-[3mm] py-[2.4mm] text-right tabular-nums">{money(toNumber(item.rate))}</td>
                <td className="px-[3mm] py-[2.4mm] text-right font-medium tabular-nums">
                  {money(toNumber(item.qty) * toNumber(item.rate))}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <dl className="ml-auto mt-[4mm] grid w-[80mm] break-inside-avoid grid-cols-[1fr_auto] gap-y-[1.4mm] text-[9.5pt] tabular-nums">
        <dt className="text-[#6b665c]">Subtotal</dt>
        <dd className="text-right">{money(totals.subtotal)}</dd>
        {totals.discount > 0 ? (
          <>
            <dt className="text-[#6b665c]">Discount</dt>
            <dd className="text-right">−{money(totals.discount)}</dd>
          </>
        ) : null}
        {totals.taxRate > 0 ? (
          <>
            <dt className="text-[#6b665c]">Tax / VAT ({totals.taxRate}%)</dt>
            <dd className="text-right">{money(totals.tax)}</dd>
          </>
        ) : null}
        <dt className="mt-[1mm] border-t border-[#1d1a15] pt-[2mm] font-semibold">Total ({cur})</dt>
        <dd className="mt-[1mm] border-t border-[#1d1a15] pt-[2mm] text-right font-semibold text-[#cf4e0b]">
          {money(totals.total)}
        </dd>
      </dl>

      <div className="relative mt-[10mm] flex break-inside-avoid items-end justify-between gap-[10mm] pb-[20mm]">
        <SealSlot signatory={signatory} />
        <div className="min-w-0 space-y-[4mm] text-[9.5pt]">
          {data.payment.trim() ? (
            <div>
              <p className="text-[8.5pt] uppercase tracking-[0.08em] text-[#6b665c]">Payment details</p>
              <p className="whitespace-pre-line">{data.payment}</p>
            </div>
          ) : null}
          {data.notes.trim() ? (
            <div>
              <p className="text-[8.5pt] uppercase tracking-[0.08em] text-[#6b665c]">Notes</p>
              <p className="whitespace-pre-line text-[#4a463e]">{data.notes}</p>
            </div>
          ) : null}
        </div>
        <div className="shrink-0">
          <SignatureBlock signatory={signatory} label="Authorized signature" />
        </div>
      </div>
    </div>
  );
}
