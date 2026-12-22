import type { SealStyle, Signatory, SignatureMode } from "./Pad";
import {
  docDetailLabels,
  docKindLabels,
  invoiceTotals,
  letterLabel,
  letterTemplates,
  money,
  newInvoice,
  newLetter,
  resolveLetter,
  type DocKind,
  type InvoiceData,
  type LetterData,
  type LetterKind,
} from "./templates";

/**
 * A document as the API keeps it: the facts the dashboard lists, plus the whole
 * document (content) so the verify page can show it again exactly as issued.
 */
export type EpadRecord = {
  refNo: string;
  kind: DocKind;
  title: string;
  recipient: string;
  detailLabel: string;
  detailValue: string;
  /** yyyy-mm-dd */
  issueDate: string;
  signatory: {
    name: string;
    title: string;
    mode: SignatureMode;
    seal: SealStyle;
    /** Only for an uploaded signature: the digital one is added by the server when shown. */
    signatureImage: string;
  };
  content: { letter?: LetterData; invoice?: InvoiceData };
};

export type EpadStatus = "valid" | "revoked";

/** What the verify page gets back for a reference. */
export type PublicEpadDocument = EpadRecord & {
  status: EpadStatus;
  revokedReason?: string;
  revokedAt?: string;
  createdAt: string;
  updatedAt: string;
};

/** A document's summary, as the API returns it when a reference is taken. */
export type EpadSummary = {
  _id: string;
  refNo: string;
  kind: DocKind;
  title: string;
  recipient: string;
  issueDate: string;
  status: EpadStatus;
  createdAt: string;
};

export function letterRecord(kind: LetterKind, d: LetterData, signatory: Signatory): EpadRecord {
  // The text is saved as it reads now, so later changes to the templates never change an issued letter.
  const text = resolveLetter(kind, d);
  return {
    refNo: d.refNo.trim(),
    kind,
    title: letterLabel(kind, d),
    recipient: (kind === "experience" ? d.fields.employeeName : d.recipientName)?.trim() ?? "",
    detailLabel: docDetailLabels[kind],
    detailValue: (kind === "letter" ? text.subject : d.fields.position)?.trim() ?? "",
    issueDate: d.date,
    signatory: signatoryRecord(signatory),
    content: { letter: { ...d, ...text } },
  };
}

export function invoiceRecord(inv: InvoiceData, signatory: Signatory): EpadRecord {
  return {
    refNo: inv.number.trim(),
    kind: "invoice",
    title: docKindLabels.invoice,
    recipient: (inv.billCompany || inv.billName).trim(),
    detailLabel: docDetailLabels.invoice,
    detailValue: `${inv.currency} ${money(invoiceTotals(inv).total)}`,
    issueDate: inv.date,
    signatory: signatoryRecord(signatory),
    content: { invoice: inv },
  };
}

function signatoryRecord(s: Signatory): EpadRecord["signatory"] {
  return {
    name: s.name.trim(),
    title: s.title.trim(),
    mode: s.mode,
    seal: s.seal,
    signatureImage: s.mode === "image" ? (s.signature ?? "") : "",
  };
}

/** A saved letter, filled out with today's defaults for anything it lacks. */
export function savedLetter(kind: LetterKind, saved: Partial<LetterData> | undefined): LetterData {
  const fresh = newLetter(kind);
  return { ...fresh, ...saved, fields: { ...fresh.fields, ...saved?.fields } };
}

export function savedInvoice(saved: Partial<InvoiceData> | undefined): InvoiceData {
  const fresh = newInvoice();
  return { ...fresh, ...saved, items: saved?.items?.length ? saved.items : fresh.items };
}

export const isLetterKind = (kind: string): kind is LetterKind => kind in letterTemplates;
