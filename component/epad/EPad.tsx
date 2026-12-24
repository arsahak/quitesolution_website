"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type ChangeEvent,
  type ReactNode,
} from "react";
import QRCode from "qrcode";
import type { IconType } from "react-icons";
import { checkReference, saveDocument, type RefStatus } from "@/app/actions/epad";
import { siteConfig } from "@/lib/site";
import {
  LuAward,
  LuBriefcase,
  LuCircleAlert,
  LuCircleCheck,
  LuDownload,
  LuExternalLink,
  LuFileText,
  LuHandshake,
  LuInfo,
  LuLoaderCircle,
  LuLock,
  LuPlus,
  LuReceipt,
  LuRotateCcw,
  LuShieldCheck,
  LuTrash2,
  LuUpload,
  LuX,
} from "react-icons/lu";
import {
  InvoicePreview,
  Letterhead,
  LetterPreview,
  type SealStyle,
  type SignatureMode,
  type Signatory,
} from "./Pad";
import { invoiceRecord, letterRecord } from "./record";
import {
  currencies,
  docKindLabels,
  formatDate,
  invoiceTotals,
  isIntern,
  isValidRef,
  letterFields,
  letterLabel,
  letterTemplates,
  money,
  newInvoice,
  newItemId,
  newLetter,
  resolveLetter,
  toNumber,
  verifyPath,
  withEngagement,
  type DocKind,
  type InvoiceData,
  type InvoiceItem,
  type LetterData,
  type LetterKind,
} from "./templates";

type EPadState = {
  kind: DocKind;
  letters: Record<LetterKind, LetterData>;
  invoice: InvoiceData;
  /** The invoice number was filled in by the E-Pad, not typed: it may move on to the next free one. */
  autoNumber: boolean;
  signatory: Signatory;
};

const STORAGE_KEY = "quitesolution-epad-v1";
const LETTER_KINDS: LetterKind[] = ["appointment", "offer", "experience", "letter"];
const DOC_TABS: { kind: DocKind; label: string; icon: IconType }[] = [
  { kind: "appointment", label: "Appointment", icon: LuBriefcase },
  { kind: "offer", label: "Offer", icon: LuHandshake },
  { kind: "experience", label: "Experience", icon: LuAward },
  { kind: "letter", label: "Letter", icon: LuFileText },
  { kind: "invoice", label: "Invoice", icon: LuReceipt },
];
/** Width of an A4 sheet (210mm) in CSS pixels. */
const SHEET_PX = (210 * 96) / 25.4;
/**
 * The pad is always one A4 page. Text must end where the sheet would have to
 * grow (297mm less the 26mm footer and the 4mm gap above it), and the seal,
 * which may sit a little lower, must stay clear of the footer's orange band.
 */
const TEXT_LIMIT_MM = 297 - 26 - 4;
const SEAL_LIMIT_MM = 297 - 26 + 6;
/** One line of letter text (10.5pt at 1.5 line height) in mm. */
const LINE_MM = 5.5;
/** Keeps a saved document within the 1MB a server action accepts. */
const MAX_SIGNATURE_BYTES = 500_000;

function freshState(): EPadState {
  return {
    kind: "appointment",
    letters: {
      appointment: newLetter("appointment"),
      offer: newLetter("offer"),
      experience: newLetter("experience"),
      letter: newLetter("letter"),
    },
    invoice: newInvoice(),
    autoNumber: true,
    signatory: {
      name: "AR Sahak",
      title: "Founder & Chief Executive Officer",
      signature: null,
      mode: "digital",
      seal: "signatory",
    },
  };
}

/** The last session's work, saved in this browser. Missing or broken parts fall back to new documents. */
function loadState(): EPadState {
  const fresh = freshState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fresh;
    const saved = JSON.parse(raw) as Partial<EPadState>;
    const letters = { ...fresh.letters };
    for (const kind of LETTER_KINDS) {
      const s = saved.letters?.[kind];
      if (s) letters[kind] = { ...fresh.letters[kind], ...s, fields: { ...fresh.letters[kind].fields, ...s.fields } };
    }
    const savedItems = saved.invoice?.items;
    return {
      kind: DOC_TABS.some((tab) => tab.kind === saved.kind) ? (saved.kind as DocKind) : fresh.kind,
      letters,
      autoNumber: saved.invoice ? saved.autoNumber === true : true,
      invoice: {
        ...fresh.invoice,
        ...saved.invoice,
        items: Array.isArray(savedItems) && savedItems.length > 0 ? savedItems : fresh.invoice.items,
      },
      signatory: {
        ...fresh.signatory,
        // Saved before signature modes existed: keep showing an uploaded signature.
        ...(saved.signatory?.signature && !saved.signatory.mode ? { mode: "image" as const } : {}),
        ...saved.signatory,
        // "official" (passcode-locked) was folded into "digital".
        ...((saved.signatory?.mode as string) === "official" ? { mode: "digital" as const } : {}),
        // Saved when the seal was on/off.
        ...(typeof saved.signatory?.seal === "boolean"
          ? { seal: saved.signatory.seal ? ("signatory" as const) : ("none" as const) }
          : {}),
      },
    };
  } catch {
    return fresh;
  }
}

const subscribeNothing = () => () => {};

/**
 * The editor keeps its work in localStorage, so it renders in the browser only:
 * the server has nothing to show until the saved work is read.
 */
type EPadProps = {
  placeholderQr: string;
  /** The digital signature (a data: URL) from the server, or null when it is not set up. */
  digitalSignature: string | null;
};

export default function EPad(props: EPadProps) {
  const isClient = useSyncExternalStore(
    subscribeNothing,
    () => true,
    () => false,
  );
  if (!isClient) return <div className="min-h-[70vh]" />;
  return <EPadEditor {...props} />;
}

function EPadEditor({ placeholderQr, digitalSignature }: EPadProps) {
  const [state, setState] = useState<EPadState>(loadState);
  const [confirmReset, setConfirmReset] = useState(false);
  const [scale, setScale] = useState(1);
  const frameRef = useRef<HTMLDivElement>(null);
  const { kind, signatory } = state;

  const refNo = (kind === "invoice" ? state.invoice.number : state.letters[kind].refNo).trim();
  const refValid = isValidRef(refNo);
  const verifyUrl = `${siteConfig.url}${verifyPath(refNo)}`;

  // The QR code opens the verify page for this reference. Made in the browser, as the number changes.
  const [qr, setQr] = useState<{ url: string; svg: string } | null>(null);
  useEffect(() => {
    if (!refValid) return;
    let cancelled = false;
    QRCode.toString(verifyUrl, { type: "svg", margin: 0, errorCorrectionLevel: "M", color: { dark: "#110d07", light: "#ffffff00" } })
      .then((svg) => {
        if (!cancelled) setQr({ url: verifyUrl, svg });
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [refValid, verifyUrl]);
  const verification = refValid && qr?.url === verifyUrl ? { svg: qr.svg, id: refNo } : null;

  // Is the reference free? Checked with the API a moment after it stops changing.
  const [refCheck, setRefCheck] = useState<{ key: string; result: RefStatus | { ok: false; error: string } } | null>(null);
  const [checkRound, setCheckRound] = useState(0);
  const checkKey = `${refNo}#${checkRound}`;
  useEffect(() => {
    if (!refValid) return;
    let cancelled = false;
    const timer = window.setTimeout(async () => {
      try {
        const result = await checkReference(refNo);
        if (cancelled) return;
        setRefCheck({ key: checkKey, result });
        // A new invoice whose number was not typed by hand moves on to the next free number by itself.
        if (result.ok && result.taken) {
          setState((s) =>
            s.kind === "invoice" && s.autoNumber && s.invoice.number.trim() === refNo
              ? { ...s, invoice: { ...s.invoice, number: result.next } }
              : s,
          );
        }
      } catch {
        if (!cancelled) setRefCheck({ key: checkKey, result: { ok: false, error: "Could not reach the server. Check your connection." } });
      }
    }, 500);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [refNo, refValid, checkKey]);
  const refStatus = refCheck?.key === checkKey ? refCheck.result : null;

  const [saving, setSaving] = useState(false);
  const [saveNote, setSaveNote] = useState<{ ok: boolean; text: string } | null>(null);

  const padSignatory: Signatory = { ...signatory, digital: digitalSignature };

  // How far (in mm) the document runs past one A4 page, measured on the preview.
  const sheetRef = useRef<HTMLDivElement>(null);
  const [overflowMm, setOverflowMm] = useState(0);
  useEffect(() => {
    const sheet = sheetRef.current?.querySelector<HTMLElement>(".epad-sheet");
    const content = sheet?.querySelector<HTMLElement>("[data-epad-content]");
    if (!sheet || !content) return;
    const measure = () => {
      const box = sheet.getBoundingClientRect();
      if (!box.width) return;
      const mm = (y: number) => ((y - box.top) * 210) / box.width;
      let over = mm(content.getBoundingClientRect().bottom) - TEXT_LIMIT_MM;
      for (const seal of sheet.querySelectorAll<HTMLElement>("[data-epad-seal]")) {
        over = Math.max(over, mm(seal.getBoundingClientRect().bottom) - SEAL_LIMIT_MM);
      }
      setOverflowMm(over > 0 ? Math.ceil(over) : 0);
    };
    // Fires once on start and again whenever the content grows or shrinks.
    const observer = new ResizeObserver(measure);
    observer.observe(content);
    return () => observer.disconnect();
  }, []);
  const tooLong = overflowMm > 0;


  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage full or blocked: the page still works, it just won't remember.
    }
  }, [state]);

  // Shrink the A4 preview to fit narrow screens.
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const observer = new ResizeObserver(([entry]) => {
      setScale(Math.min(1, Math.max(0.3, entry.contentRect.width / SHEET_PX)));
    });
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  const setLetter = (k: LetterKind, patch: Partial<LetterData>) =>
    setState((s) => ({ ...s, letters: { ...s.letters, [k]: { ...s.letters[k], ...patch } } }));
  const setInvoice = (patch: Partial<InvoiceData>) =>
    setState((s) => ({
      ...s,
      invoice: { ...s.invoice, ...patch },
      autoNumber: patch.number === undefined ? s.autoNumber : false,
    }));
  const setSignatory = (patch: Partial<Signatory>) =>
    setState((s) => ({ ...s, signatory: { ...s.signatory, ...patch } }));
  const setRef = (value: string) => {
    setSaveNote(null);
    if (kind === "invoice") setInvoice({ number: value });
    else setLetter(kind, { refNo: value });
  };

  const resetCurrent = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      window.setTimeout(() => setConfirmReset(false), 3000);
      return;
    }
    setConfirmReset(false);
    setState((s) =>
      s.kind === "invoice"
        ? { ...s, invoice: newInvoice(), autoNumber: true }
        : { ...s, letters: { ...s.letters, [s.kind]: newLetter(s.kind) } },
    );
    setSaveNote(null);
    // The number may be the same as before: check it again anyway.
    setCheckRound((n) => n + 1);
  };

  const print = () => {
    // The browser suggests the page title as the PDF's file name.
    const previous = document.title;
    document.title = fileName(state);
    const restore = () => {
      document.title = previous;
      window.removeEventListener("afterprint", restore);
    };
    window.addEventListener("afterprint", restore);
    window.print();
  };

  // Every download is saved first, so its QR code shows this document.
  const download = async () => {
    if (tooLong) return;
    if (!refValid) {
      setSaveNote({ ok: false, text: "Fix the reference number first: letters, digits and - _ . / only." });
      return;
    }
    const record = kind === "invoice" ? invoiceRecord(state.invoice, signatory) : letterRecord(kind, state.letters[kind], signatory);
    setSaving(true);
    setSaveNote(null);
    try {
      let res = await saveDocument(record);
      if (!res.ok && res.conflict) {
        const d = res.document;
        // An invoice number is never used twice: take the next free one instead of replacing.
        if (kind === "invoice" || d.kind === "invoice") {
          setRef(res.next);
          setSaveNote({
            ok: false,
            text: `Not downloaded: ${d.refNo} is already used. The number is now ${res.next}. Check it and download again.`,
          });
          return;
        }
        const used = [d.title, d.recipient, formatDate(d.issueDate)].filter(Boolean).join(" · ");
        const replace = window.confirm(
          `${d.refNo} is already used for another document:\n${used}\n\n` +
            `OK: replace that saved document with this one. Its QR code will show this version from now on.\n` +
            `Cancel: keep it and use a new number (the next free one is ${res.next}).`,
        );
        if (!replace) {
          setSaveNote({ ok: false, text: `Not downloaded: ${d.refNo} is already used. Use ${res.next} instead.` });
          return;
        }
        res = await saveDocument(record, true);
      }
      if (!res.ok) {
        setSaveNote({ ok: false, text: res.error });
        return;
      }
      setSaveNote({
        ok: true,
        text:
          res.outcome === "created"
            ? `Saved as ${res.document.refNo}.`
            : res.outcome === "replaced"
              ? `${res.document.refNo} now holds this version.`
              : `${res.document.refNo} was already saved with this content.`,
      });
      // Issued: this number now belongs to this document.
      if (kind === "invoice") setState((s) => ({ ...s, autoNumber: false }));
      setCheckRound((n) => n + 1);
    } catch {
      setSaveNote({ ok: false, text: "Could not reach the server. Check your connection." });
      return;
    } finally {
      setSaving(false);
    }
    print();
  };

  const tabLabel = DOC_TABS.find((tab) => tab.kind === kind)?.label ?? "";

  return (
    <div className="mx-auto grid w-full max-w-[1400px] gap-8 px-5 pb-16 sm:px-8 lg:grid-cols-[minmax(0,440px)_minmax(0,1fr)] lg:px-10 print:block print:p-0">
      {/* ------------------------------------------------ Editor */}
      <div className="flex flex-col gap-5 print:hidden">
        <div
          role="tablist"
          aria-label="Document type"
          className="grid grid-cols-5 gap-1 rounded-2xl border border-black/[0.07] bg-white p-1 dark:border-white/10 dark:bg-white/5"
        >
          {DOC_TABS.map(({ kind: k, label, icon: Icon }) => {
            const active = k === kind;
            return (
              <button
                key={k}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setState((s) => ({ ...s, kind: k }))}
                className={`flex flex-col items-center gap-1 rounded-xl px-1 py-2.5 text-[11px] font-medium transition sm:text-xs ${
                  active
                    ? "bg-ink text-white shadow-sm dark:bg-white dark:text-ink"
                    : "text-[#5d5b54] hover:bg-home-tint hover:text-brand-ink dark:text-white/60"
                }`}
              >
                <Icon aria-hidden="true" className="size-4" />
                {label}
              </button>
            );
          })}
        </div>

        {kind === "invoice" ? (
          <InvoiceForm invoice={state.invoice} setInvoice={setInvoice} />
        ) : (
          <LetterForm kind={kind} data={state.letters[kind]} setLetter={(patch) => setLetter(kind, patch)} />
        )}

        <SignatoryForm
          signatory={signatory}
          setSignatory={setSignatory}
          hasDigital={Boolean(digitalSignature)}
        />

        <VerificationPanel
          refNo={refNo}
          refValid={refValid}
          verifyUrl={verifyUrl}
          status={refStatus}
          onUseRef={setRef}
          saveNote={saveNote}
        />

        <button
          type="button"
          onClick={resetCurrent}
          className={`inline-flex items-center justify-center gap-2 self-start rounded-full px-4 py-2 text-sm font-medium transition ${
            confirmReset
              ? "bg-red-600 text-white"
              : "text-[#5d5b54] hover:bg-black/5 dark:text-white/60 dark:hover:bg-white/10"
          }`}
        >
          <LuRotateCcw aria-hidden="true" className="size-4" />
          {confirmReset ? `Click again to clear this ${tabLabel.toLowerCase()}` : `Start a new ${tabLabel.toLowerCase()}`}
        </button>
      </div>

      {/* ------------------------------------------------ Preview */}
      <div className="min-w-0 print:block">
        <div className="sticky top-24 flex flex-col gap-4 print:static">
          <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
            <p className="flex items-center gap-2 text-sm text-[#5d5b54] dark:text-white/60">
              <LuInfo aria-hidden="true" className="size-4 shrink-0 text-brand-ink" />
              In the print window, choose <strong className="font-semibold text-ink dark:text-white">Save as PDF</strong>.
            </p>
            <button
              type="button"
              onClick={download}
              disabled={saving || tooLong}
              className={`inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_-8px_rgba(247,128,31,0.8)] transition hover:bg-brand-deep disabled:opacity-60 ${
                saving ? "disabled:cursor-wait" : "disabled:cursor-not-allowed disabled:hover:bg-brand"
              }`}
            >
              {saving ? (
                <LuLoaderCircle aria-hidden="true" className="size-4 animate-spin" />
              ) : (
                <LuDownload aria-hidden="true" className="size-4" />
              )}
              {saving ? "Saving…" : "Save & download PDF"}
            </button>
          </div>

          {tooLong ? (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-400/30 dark:bg-red-500/10 dark:text-red-300 print:hidden"
            >
              <LuCircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
              <p>
                <strong className="font-semibold">Too long for one page.</strong> The pad is a single A4 page, and this{" "}
                {kind === "invoice" ? "invoice" : "letter"} runs about {overflowMm}mm past it.{" "}
                {kind === "invoice"
                  ? "Remove or merge some items, or shorten the notes, to download it."
                  : `Remove about ${Math.ceil(overflowMm / LINE_MM)} ${
                      Math.ceil(overflowMm / LINE_MM) === 1 ? "line" : "lines"
                    } of text to download it.`}
              </p>
            </div>
          ) : null}

          <div
            ref={frameRef}
            className="rounded-3xl bg-[#e9e4d8] p-3 sm:p-6 dark:bg-white/5 print:rounded-none print:bg-transparent print:p-0"
          >
            <div
              ref={sheetRef}
              className="epad-zoom relative mx-auto w-fit"
              style={{ zoom: scale < 1 ? scale * 0.98 : 1 }}
            >
              {tooLong ? (
                <div
                  aria-hidden="true"
                  style={{ top: `${TEXT_LIMIT_MM}mm` }}
                  className="pointer-events-none absolute inset-x-0 z-[5] border-t-[0.5mm] border-dashed border-red-500 print:hidden"
                >
                  <span className="absolute right-[4mm] top-[1mm] rounded-[1mm] bg-red-500 px-[2mm] py-[0.5mm] text-[7.5pt] font-semibold text-white">
                    Page ends here
                  </span>
                </div>
              ) : null}
              <Letterhead
                docLabel={kind === "invoice" ? docKindLabels.invoice : letterLabel(kind, state.letters[kind])}
                refNo={refNo}
                verification={verification}
                placeholderQr={placeholderQr}
              >
                {kind === "invoice" ? (
                  <InvoicePreview data={state.invoice} signatory={padSignatory} />
                ) : (
                  <LetterPreview kind={kind} data={state.letters[kind]} signatory={padSignatory} />
                )}
              </Letterhead>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function fileName(state: EPadState) {
  const clean = (s: string) => s.replace(/[\\/:*?"<>|]+/g, "-").trim();
  if (state.kind === "invoice") {
    const inv = state.invoice;
    const client = inv.billCompany || inv.billName;
    return clean(["Invoice", inv.number, client].filter(Boolean).join(" - "));
  }
  const d = state.letters[state.kind];
  if (state.kind === "letter") {
    const subject = resolveLetter("letter", d).subject;
    return clean(subject ? `Letter - ${subject}` : "Letter");
  }
  const person = state.kind === "experience" ? d.fields.employeeName : d.recipientName;
  return clean([letterLabel(state.kind, d), person].filter((s) => s?.trim()).join(" - "));
}

// ---------------------------------------------------------------- Form parts

const inputClass =
  "w-full rounded-xl border border-black/10 bg-white px-3 py-2 text-sm text-ink outline-none transition placeholder:text-black/30 focus:border-brand focus:ring-2 focus:ring-brand/20 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-white/30 dark:[color-scheme:dark]";

function Panel({ title, children, action }: { title: string; children: ReactNode; action?: ReactNode }) {
  return (
    <section className="rounded-3xl border border-black/[0.07] bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-sm font-semibold text-ink dark:text-white">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

function Field({
  label,
  wide,
  aside,
  children,
}: {
  label: string;
  wide?: boolean;
  aside?: ReactNode;
  children: (id: string) => ReactNode;
}) {
  const id = useId();
  return (
    <div className={`flex flex-col gap-1.5 ${wide ? "sm:col-span-2" : ""}`}>
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="text-xs font-medium text-[#5d5b54] dark:text-white/60">
          {label}
        </label>
        {aside}
      </div>
      {children(id)}
    </div>
  );
}

function TextInput({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  wide,
  inputMode,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: "text" | "date" | "email";
  placeholder?: string;
  wide?: boolean;
  inputMode?: "decimal";
}) {
  return (
    <Field label={label} wide={wide}>
      {(id) => (
        <input
          id={id}
          type={type}
          value={value}
          inputMode={inputMode}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className={inputClass}
        />
      )}
    </Field>
  );
}

function TextArea({
  label,
  value,
  onChange,
  rows = 3,
  placeholder,
  wide = true,
  aside,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  placeholder?: string;
  wide?: boolean;
  aside?: ReactNode;
}) {
  return (
    <Field label={label} wide={wide} aside={aside}>
      {(id) => (
        <textarea
          id={id}
          rows={rows}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className={`${inputClass} resize-y leading-6`}
        />
      )}
    </Field>
  );
}

/** Shown beside text the user has rewritten: puts back the template's text, which follows the fields again. */
function ResetToTemplate({ edited, onReset }: { edited: boolean; onReset: () => void }) {
  if (!edited) {
    return <span className="text-[11px] text-[#5d5b54]/70 dark:text-white/40">Fills from the fields</span>;
  }
  return (
    <button
      type="button"
      onClick={onReset}
      className="inline-flex items-center gap-1 text-[11px] font-medium text-brand-ink hover:underline"
    >
      <LuRotateCcw aria-hidden="true" className="size-3" />
      Use template text
    </button>
  );
}

function LetterForm({
  kind,
  data,
  setLetter,
}: {
  kind: LetterKind;
  data: LetterData;
  setLetter: (patch: Partial<LetterData>) => void;
}) {
  const t = letterTemplates[kind];
  const text = resolveLetter(kind, data);
  const hasTemplateText = kind !== "letter";
  const fields = letterFields(kind, data);
  const intern = isIntern(data);

  return (
    <>
      {fields.length > 0 ? (
        <Panel title={`${letterLabel(kind, data)} details`}>
          {t.intern ? (
            <div role="radiogroup" aria-label="For" className="mb-4 grid grid-cols-2 gap-1 rounded-xl bg-black/[0.04] p-1 dark:bg-white/5">
              {[
                { value: false, label: "Employee" },
                { value: true, label: "Intern" },
              ].map((option) => (
                <button
                  key={option.label}
                  type="button"
                  role="radio"
                  aria-checked={intern === option.value}
                  onClick={() => setLetter(withEngagement(kind, data, option.value))}
                  className={`rounded-lg px-2 py-1.5 text-xs font-medium transition ${
                    intern === option.value
                      ? "bg-white text-ink shadow-sm dark:bg-white/15 dark:text-white"
                      : "text-[#5d5b54] hover:text-brand-ink dark:text-white/60"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          ) : null}
          <div className="grid gap-4 sm:grid-cols-2">
            {kind !== "experience" ? (
              <TextInput
                label={intern ? "Intern name" : "Employee name"}
                value={data.recipientName}
                placeholder="Full name"
                onChange={(recipientName) => setLetter({ recipientName })}
                wide
              />
            ) : null}
            {fields.map((f) =>
              f.type === "textarea" ? (
                <TextArea
                  key={f.key}
                  label={f.label}
                  value={data.fields[f.key] ?? ""}
                  placeholder={f.placeholder}
                  onChange={(v) => setLetter({ fields: { ...data.fields, [f.key]: v } })}
                  wide={f.wide}
                />
              ) : (
                <TextInput
                  key={f.key}
                  label={f.label}
                  type={f.type === "date" ? "date" : "text"}
                  value={data.fields[f.key] ?? ""}
                  placeholder={f.placeholder}
                  onChange={(v) => setLetter({ fields: { ...data.fields, [f.key]: v } })}
                  wide={f.wide}
                />
              ),
            )}
          </div>
        </Panel>
      ) : null}

      <Panel title="Letter">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextInput label="Reference no." value={data.refNo} onChange={(refNo) => setLetter({ refNo })} />
          <TextInput label="Date" type="date" value={data.date} onChange={(date) => setLetter({ date })} />
          {t.hasRecipient && kind === "letter" ? (
            <TextInput
              label="To (name)"
              value={data.recipientName}
              placeholder="Recipient's name"
              onChange={(recipientName) => setLetter({ recipientName })}
              wide
            />
          ) : null}
          {t.hasRecipient ? (
            <TextArea
              label={kind === "letter" ? "To (designation, company, address)" : "Employee address"}
              value={data.recipientAddress}
              rows={2}
              placeholder={kind === "letter" ? "Managing Director\nCompany name\nAddress" : "Address (optional)"}
              onChange={(recipientAddress) => setLetter({ recipientAddress })}
            />
          ) : null}
          <TextArea
            label="Subject"
            rows={1}
            value={text.subject}
            placeholder="What the letter is about"
            onChange={(subject) => setLetter({ subject })}
            aside={
              hasTemplateText ? (
                <ResetToTemplate edited={data.subject !== null} onReset={() => setLetter({ subject: null })} />
              ) : null
            }
          />
          <TextInput
            label="Greeting"
            value={text.salutation}
            onChange={(salutation) => setLetter({ salutation })}
            wide
          />
          <TextArea
            label="Letter text"
            rows={kind === "letter" ? 14 : 12}
            value={text.body}
            placeholder="Write or paste your letter here. Leave a blank line between paragraphs."
            onChange={(body) => setLetter({ body })}
            aside={
              hasTemplateText ? (
                <ResetToTemplate edited={data.body !== null} onReset={() => setLetter({ body: null })} />
              ) : null
            }
          />
          <TextInput label="Closing" value={data.closing} onChange={(closing) => setLetter({ closing })} wide />
        </div>
      </Panel>
    </>
  );
}

function InvoiceForm({
  invoice,
  setInvoice,
}: {
  invoice: InvoiceData;
  setInvoice: (patch: Partial<InvoiceData>) => void;
}) {
  const totals = invoiceTotals(invoice);
  const setItem = (id: string, patch: Partial<InvoiceItem>) =>
    setInvoice({ items: invoice.items.map((item) => (item.id === id ? { ...item, ...patch } : item)) });
  const removeItem = (id: string) => setInvoice({ items: invoice.items.filter((item) => item.id !== id) });
  const addItem = () =>
    setInvoice({ items: [...invoice.items, { id: newItemId(), description: "", qty: "1", rate: "" }] });

  return (
    <>
      <Panel title="Invoice">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextInput label="Invoice no." value={invoice.number} onChange={(number) => setInvoice({ number })} />
          <Field label="Currency">
            {(id) => (
              <select
                id={id}
                value={invoice.currency}
                onChange={(e) => setInvoice({ currency: e.target.value })}
                className={inputClass}
              >
                {currencies.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            )}
          </Field>
          <TextInput label="Issue date" type="date" value={invoice.date} onChange={(date) => setInvoice({ date })} />
          <TextInput
            label="Due date"
            type="date"
            value={invoice.dueDate}
            onChange={(dueDate) => setInvoice({ dueDate })}
          />
        </div>
      </Panel>

      <Panel title="Bill to">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextInput
            label="Client name"
            value={invoice.billName}
            onChange={(billName) => setInvoice({ billName })}
          />
          <TextInput
            label="Company"
            value={invoice.billCompany}
            onChange={(billCompany) => setInvoice({ billCompany })}
          />
          <TextArea
            label="Address"
            rows={2}
            value={invoice.billAddress}
            onChange={(billAddress) => setInvoice({ billAddress })}
          />
          <TextInput
            label="Email"
            type="email"
            value={invoice.billEmail}
            onChange={(billEmail) => setInvoice({ billEmail })}
            wide
          />
        </div>
      </Panel>

      <Panel
        title="Items"
        action={
          <span className="text-xs text-[#5d5b54] dark:text-white/60">
            Total{" "}
            <strong className="font-semibold text-ink dark:text-white">
              {invoice.currency} {money(totals.total)}
            </strong>
          </span>
        }
      >
        <div className="flex flex-col gap-3">
          {invoice.items.map((item, i) => (
            <div
              key={item.id}
              className="grid grid-cols-[minmax(0,1fr)_4.5rem_6.5rem_2rem] items-start gap-2"
            >
              <input
                aria-label={`Item ${i + 1} description`}
                value={item.description}
                placeholder="Description"
                onChange={(e) => setItem(item.id, { description: e.target.value })}
                className={inputClass}
              />
              <input
                aria-label={`Item ${i + 1} quantity`}
                value={item.qty}
                inputMode="decimal"
                placeholder="Qty"
                onChange={(e) => setItem(item.id, { qty: e.target.value })}
                className={`${inputClass} text-right`}
              />
              <input
                aria-label={`Item ${i + 1} rate`}
                value={item.rate}
                inputMode="decimal"
                placeholder="Rate"
                onChange={(e) => setItem(item.id, { rate: e.target.value })}
                className={`${inputClass} text-right`}
              />
              <button
                type="button"
                aria-label={`Remove item ${i + 1}`}
                onClick={() => removeItem(item.id)}
                disabled={invoice.items.length === 1}
                className="grid size-9 place-items-center rounded-xl text-[#5d5b54] transition hover:bg-red-50 hover:text-red-600 disabled:opacity-30 disabled:hover:bg-transparent dark:text-white/60"
              >
                <LuTrash2 aria-hidden="true" className="size-4" />
              </button>
              {toNumber(item.qty) * toNumber(item.rate) > 0 ? (
                <p className="col-span-3 -mt-1 text-right text-xs tabular-nums text-[#5d5b54] dark:text-white/50">
                  = {money(toNumber(item.qty) * toNumber(item.rate))}
                </p>
              ) : null}
            </div>
          ))}
          <button
            type="button"
            onClick={addItem}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-dashed border-black/15 py-2 text-sm font-medium text-[#5d5b54] transition hover:border-brand hover:text-brand-ink dark:border-white/15 dark:text-white/60"
          >
            <LuPlus aria-hidden="true" className="size-4" />
            Add item
          </button>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <TextInput
            label={`Discount (${invoice.currency})`}
            value={invoice.discount}
            inputMode="decimal"
            placeholder="0"
            onChange={(discount) => setInvoice({ discount })}
          />
          <TextInput
            label="Tax / VAT (%)"
            value={invoice.taxRate}
            inputMode="decimal"
            placeholder="0"
            onChange={(taxRate) => setInvoice({ taxRate })}
          />
        </div>
      </Panel>

      <Panel title="Payment and notes">
        <div className="grid gap-4">
          <TextArea
            label="Payment details"
            rows={3}
            value={invoice.payment}
            placeholder={"Bank: \nAccount name: \nAccount no.: \nbKash / Nagad: "}
            onChange={(payment) => setInvoice({ payment })}
          />
          <TextArea label="Notes" rows={2} value={invoice.notes} onChange={(notes) => setInvoice({ notes })} />
        </div>
      </Panel>
    </>
  );
}

const SIGNATURE_MODES: { mode: SignatureMode; label: string }[] = [
  { mode: "digital", label: "Digital signature" },
  { mode: "image", label: "Upload" },
  { mode: "none", label: "None" },
];

const SEAL_STYLES: { style: SealStyle; label: string }[] = [
  { style: "signatory", label: "Signatory" },
  { style: "company", label: "Company" },
  { style: "none", label: "None" },
];

function SignatoryForm({
  signatory,
  setSignatory,
  hasDigital,
}: {
  signatory: Signatory;
  setSignatory: (patch: Partial<Signatory>) => void;
  /** The server has a digital signature to put on the pad. */
  hasDigital: boolean;
}) {
  const [error, setError] = useState("");
  const fileId = useId();

  const onFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Choose an image file (PNG or JPG).");
      return;
    }
    if (file.size > MAX_SIGNATURE_BYTES) {
      setError("That image is over 1 MB. Use a smaller one.");
      return;
    }
    setError("");
    const reader = new FileReader();
    reader.onload = () => setSignatory({ signature: String(reader.result) });
    reader.readAsDataURL(file);
  };

  return (
    <Panel title="Signed by">
      <div className="grid gap-4 sm:grid-cols-2">
        <TextInput label="Name" value={signatory.name} onChange={(name) => setSignatory({ name })} />
        <TextInput label="Designation" value={signatory.title} onChange={(title) => setSignatory({ title })} />
        <div className="flex flex-col gap-2 sm:col-span-2">
          <span className="text-xs font-medium text-[#5d5b54] dark:text-white/60">Signature</span>
          <div role="radiogroup" aria-label="Signature" className="grid grid-cols-3 gap-1 rounded-xl bg-black/[0.04] p-1 dark:bg-white/5">
            {SIGNATURE_MODES.map(({ mode, label }) => (
              <button
                key={mode}
                type="button"
                role="radio"
                aria-checked={signatory.mode === mode}
                onClick={() => setSignatory({ mode })}
                className={`rounded-lg px-2 py-1.5 text-xs font-medium transition ${
                  signatory.mode === mode
                    ? "bg-white text-ink shadow-sm dark:bg-white/15 dark:text-white"
                    : "text-[#5d5b54] hover:text-brand-ink dark:text-white/60"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          {signatory.mode === "digital" ? (
            <p className="text-xs text-[#5d5b54]/80 dark:text-white/50">
              {hasDigital
                ? "Your signature is on the pad."
                : "The digital signature is not set up on this server. Upload one instead."}
            </p>
          ) : null}
          {signatory.mode === "image" ? (
            <div className="flex items-center gap-3">
              <label
                htmlFor={fileId}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-black/10 px-3 py-2 text-sm font-medium text-ink transition hover:border-brand hover:text-brand-ink dark:border-white/10 dark:text-white"
              >
                <LuUpload aria-hidden="true" className="size-4" />
                {signatory.signature ? "Change" : "Upload"}
              </label>
              <input id={fileId} type="file" accept="image/*" onChange={onFile} className="sr-only" />
              {signatory.signature ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element -- local data: URL */}
                  <img src={signatory.signature} alt="Signature" className="h-10 max-w-32 object-contain" />
                  <button
                    type="button"
                    aria-label="Remove signature"
                    onClick={() => setSignatory({ signature: null })}
                    className="grid size-8 place-items-center rounded-full text-[#5d5b54] hover:bg-black/5 dark:text-white/60"
                  >
                    <LuX aria-hidden="true" className="size-4" />
                  </button>
                </>
              ) : (
                <span className="text-xs text-[#5d5b54]/70 dark:text-white/40">A PNG with a clear background works best.</span>
              )}
            </div>
          ) : null}
          {error ? <p className="text-xs text-red-600">{error}</p> : null}
        </div>
        <div className="flex flex-col gap-2 sm:col-span-2">
          <span className="text-xs font-medium text-[#5d5b54] dark:text-white/60">Seal</span>
          <div role="radiogroup" aria-label="Seal" className="grid grid-cols-3 gap-1 rounded-xl bg-black/[0.04] p-1 dark:bg-white/5">
            {SEAL_STYLES.map(({ style, label }) => (
              <button
                key={style}
                type="button"
                role="radio"
                aria-checked={signatory.seal === style}
                onClick={() => setSignatory({ seal: style })}
                className={`rounded-lg px-2 py-1.5 text-xs font-medium transition ${
                  signatory.seal === style
                    ? "bg-white text-ink shadow-sm dark:bg-white/15 dark:text-white"
                    : "text-[#5d5b54] hover:text-brand-ink dark:text-white/60"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <p className="text-xs text-[#5d5b54]/80 dark:text-white/50">
            {signatory.seal === "signatory"
              ? "Carries the name and designation above. Stamped beside the signature."
              : signatory.seal === "company"
                ? "The company's round seal, stamped beside the signature."
                : "No seal on the pad."}
          </p>
        </div>
      </div>
    </Panel>
  );
}

function VerificationPanel({
  refNo,
  refValid,
  verifyUrl,
  status,
  onUseRef,
  saveNote,
}: {
  refNo: string;
  refValid: boolean;
  verifyUrl: string;
  /** null while the reference is being checked. */
  status: RefStatus | { ok: false; error: string } | null;
  onUseRef: (ref: string) => void;
  saveNote: { ok: boolean; text: string } | null;
}) {
  return (
    <Panel title="Reference & QR code">
      <p className="mb-4 text-xs leading-5 text-[#5d5b54] dark:text-white/60">
        Each download is saved, and its QR code opens the saved copy, so anyone can check the paper
        against it. The reference number is the document&apos;s address, so it must be unique.
      </p>
      <div className="flex flex-col gap-3">
        <RefStatusBox refNo={refNo} refValid={refValid} status={status} onUseRef={onUseRef} />
        {refValid ? (
          <p className="flex min-w-0 items-center gap-1.5 text-xs text-[#5d5b54] dark:text-white/60">
            <span className="shrink-0">QR code opens</span>
            <a
              href={verifyUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-w-0 items-center gap-1 font-medium text-brand-ink underline-offset-2 hover:underline"
            >
              <span className="truncate">{verifyUrl.replace(/^https?:\/\//, "")}</span>
              <LuExternalLink aria-hidden="true" className="size-3 shrink-0" />
            </a>
          </p>
        ) : null}
        {saveNote ? (
          <p className={`text-xs font-medium ${saveNote.ok ? "text-emerald-700" : "text-red-600"}`}>{saveNote.text}</p>
        ) : null}
      </div>
    </Panel>
  );
}

function RefStatusBox({
  refNo,
  refValid,
  status,
  onUseRef,
}: {
  refNo: string;
  refValid: boolean;
  status: RefStatus | { ok: false; error: string } | null;
  onUseRef: (ref: string) => void;
}) {
  const tone = (kind: "ok" | "warn" | "error" | "wait") =>
    `flex items-start gap-2.5 rounded-xl px-3 py-2.5 text-sm ${
      kind === "ok"
        ? "bg-emerald-50 text-emerald-800"
        : kind === "warn"
          ? "bg-amber-50 text-amber-900"
          : kind === "error"
            ? "bg-red-50 text-red-700"
            : "bg-black/[0.04] text-[#5d5b54] dark:bg-white/5 dark:text-white/60"
    }`;

  if (!refValid) {
    return (
      <div className={tone("error")}>
        <LuCircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
        <p>
          {refNo ? "The reference number may contain letters, digits and - _ . / only." : "Add a reference number."}
        </p>
      </div>
    );
  }
  if (!status) {
    return (
      <div className={tone("wait")}>
        <LuLoaderCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0 animate-spin" />
        <p>
          Checking <span className="font-mono">{refNo}</span>…
        </p>
      </div>
    );
  }
  if (!status.ok) {
    return (
      <div className={tone("error")}>
        <LuLock aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
        <p>{status.error}</p>
      </div>
    );
  }
  if (!status.taken) {
    return (
      <div className={tone("ok")}>
        <LuCircleCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
        <p>
          <span className="font-mono font-semibold">{status.refNo}</span> is free. The document is saved under it when
          you download.
        </p>
      </div>
    );
  }
  const d = status.document;
  return (
    <div className={tone("warn")}>
      <LuShieldCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      <div className="min-w-0 space-y-2">
        <p>
          <span className="font-mono font-semibold">{d.refNo}</span> is already saved:{" "}
          {[d.title, d.recipient, formatDate(d.issueDate)].filter(Boolean).join(" · ")}
          {d.status === "revoked" ? " (revoked)" : ""}.
        </p>
        <p className="text-xs leading-5 opacity-80">
          Downloading that same document again is fine. A different document needs a new number.
        </p>
        <button
          type="button"
          onClick={() => onUseRef(status.next)}
          className="rounded-full bg-ink px-3 py-1 text-xs font-semibold text-white transition hover:bg-black"
        >
          Use the next free number: <span className="font-mono">{status.next}</span>
        </button>
      </div>
    </div>
  );
}
