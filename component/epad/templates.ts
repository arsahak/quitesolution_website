import { siteConfig } from "@/lib/site";

export type LetterKind = "appointment" | "offer" | "experience" | "letter";
export type DocKind = LetterKind | "invoice";

export type FieldDef = {
  key: string;
  label: string;
  type?: "text" | "date" | "textarea";
  placeholder?: string;
  /** Spans both columns of the form grid. */
  wide?: boolean;
};

export type LetterData = {
  refNo: string;
  /** yyyy-mm-dd */
  date: string;
  recipientName: string;
  recipientAddress: string;
  fields: Record<string, string>;
  /** null means "use the template's text", which follows the fields as they change. */
  subject: string | null;
  salutation: string | null;
  body: string | null;
  closing: string;
};

export type LetterTemplate = {
  kind: LetterKind;
  label: string;
  refPrefix: string;
  /** Shows the "To" block (name and address). */
  hasRecipient: boolean;
  /** Adds a block at the end for the employee to sign and return. */
  acceptance: boolean;
  fields: FieldDef[];
  defaults: Record<string, string>;
  subject: (d: LetterData) => string;
  salutation: (d: LetterData) => string;
  body: (d: LetterData) => string;
  /** The same letter for an intern: its own label, fields and defaults. The text follows isIntern(d). */
  intern?: { label: string; fields: FieldDef[]; defaults: Record<string, string> };
};

/** Appointment and offer letters can be for an employee or an intern (fields.engagement). */
export const isIntern = (d: LetterData) => d.fields.engagement === "intern";

const company = siteConfig.name;

/** "2026-12-22" → "22 December 2026". Empty or invalid input gives "". */
export function formatDate(iso: string) {
  if (!iso) return "";
  const date = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

export function todayIso() {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

// A field left empty shows as "[Label]", which the preview highlights.
const val = (d: LetterData, key: string, label: string) => d.fields[key]?.trim() || `[${label}]`;
const dateVal = (d: LetterData, key: string, label: string) =>
  formatDate(d.fields[key] ?? "") || `[${label}]`;
const recipient = (d: LetterData) => d.recipientName.trim() || "[Name]";

export const letterTemplates: Record<LetterKind, LetterTemplate> = {
  appointment: {
    kind: "appointment",
    label: "Appointment letter",
    refPrefix: "QS/HR",
    hasRecipient: true,
    acceptance: true,
    fields: [
      { key: "position", label: "Position", placeholder: "Software Engineer" },
      { key: "department", label: "Department", placeholder: "Engineering" },
      { key: "joiningDate", label: "Joining date", type: "date" },
      { key: "salary", label: "Monthly gross salary", placeholder: "BDT 40,000" },
      { key: "probation", label: "Probation period" },
      { key: "notice", label: "Notice period" },
      { key: "reportingTo", label: "Reports to", placeholder: "Chief Operating Officer" },
      { key: "workHours", label: "Working hours", wide: true },
    ],
    defaults: {
      probation: "3 months",
      notice: "one month",
      workHours: "Sunday to Thursday, 10:00 AM to 7:00 PM",
    },
    intern: {
      label: "Internship appointment letter",
      fields: [
        { key: "position", label: "Internship role", placeholder: "Frontend Developer Intern" },
        { key: "department", label: "Department", placeholder: "Engineering" },
        { key: "joiningDate", label: "Start date", type: "date" },
        { key: "duration", label: "Internship duration", placeholder: "3 months" },
        { key: "stipend", label: "Monthly stipend", placeholder: "BDT 10,000" },
        { key: "notice", label: "Notice period" },
        { key: "reportingTo", label: "Supervisor", placeholder: "Engineering Lead" },
        { key: "workHours", label: "Working hours", wide: true },
      ],
      defaults: {
        duration: "3 months",
        notice: "one week",
        workHours: "Sunday to Thursday, 10:00 AM to 7:00 PM",
      },
    },
    subject: (d) => (isIntern(d) ? "Internship Appointment Letter" : "Letter of Appointment"),
    salutation: (d) => `Dear ${recipient(d)},`,
    body: (d) => {
      const position = val(d, "position", isIntern(d) ? "Internship role" : "Position");
      const department = val(d, "department", "Department");
      if (isIntern(d)) {
        return [
          `We are pleased to appoint you as ${position} in the ${department} department at ${company}, for an internship of ${val(d, "duration", "Internship duration")} starting from ${dateVal(d, "joiningDate", "Start date")}.`,
          "",
          "The terms of your internship are as follows:",
          `•  Role: ${position}`,
          `•  Duration: ${val(d, "duration", "Internship duration")}, from ${dateVal(d, "joiningDate", "Start date")}`,
          `•  Monthly stipend: ${val(d, "stipend", "Stipend")}`,
          `•  Working hours: ${val(d, "workHours", "Working hours")}`,
          `•  Supervisor: ${val(d, "reportingTo", "Supervisor")}`,
          "",
          "This internship is for training and work experience and does not by itself lead to permanent employment. You will receive an internship certificate when you complete it successfully.",
          "",
          `You will follow the company's policies, keep all business and client information confidential, and carry out the work given to you with care. Either side may end this internship with ${val(d, "notice", "Notice period")} written notice.`,
          "",
          "Please sign and return a copy of this letter to confirm that you accept. We look forward to working with you.",
        ].join("\n");
      }
      return [
        `We are pleased to appoint you as ${position} in the ${department} department at ${company}, effective from ${dateVal(d, "joiningDate", "Joining date")}.`,
        "",
        "The terms of your appointment are as follows:",
        `•  Position: ${position}`,
        `•  Department: ${department}`,
        `•  Monthly gross salary: ${val(d, "salary", "Salary")}`,
        `•  Probation period: ${val(d, "probation", "Probation period")}. Your appointment will be confirmed in writing when it ends successfully.`,
        `•  Working hours: ${val(d, "workHours", "Working hours")}`,
        `•  Reports to: ${val(d, "reportingTo", "Reports to")}`,
        "",
        `You will follow the company's policies, keep all business and client information confidential, and carry out the duties given to you with care. Either side may end this appointment with ${val(d, "notice", "Notice period")} written notice.`,
        "",
        "Please sign and return a copy of this letter to confirm that you accept. We look forward to working with you.",
      ].join("\n");
    },
  },

  offer: {
    kind: "offer",
    label: "Offer letter",
    refPrefix: "QS/HR",
    hasRecipient: true,
    acceptance: true,
    fields: [
      { key: "position", label: "Position", placeholder: "UI/UX Designer" },
      { key: "department", label: "Department", placeholder: "Design" },
      { key: "joiningDate", label: "Expected joining date", type: "date" },
      { key: "salary", label: "Monthly gross salary", placeholder: "BDT 35,000" },
      { key: "employmentType", label: "Employment type" },
      { key: "location", label: "Work location" },
      { key: "validUntil", label: "Reply by", type: "date" },
    ],
    defaults: {
      employmentType: "Full-time",
      location: "Dhaka office",
    },
    intern: {
      label: "Internship offer letter",
      fields: [
        { key: "position", label: "Internship role", placeholder: "UI/UX Design Intern" },
        { key: "department", label: "Department", placeholder: "Design" },
        { key: "joiningDate", label: "Start date", type: "date" },
        { key: "duration", label: "Internship duration", placeholder: "3 months" },
        { key: "stipend", label: "Monthly stipend", placeholder: "BDT 10,000" },
        { key: "location", label: "Work location" },
        { key: "validUntil", label: "Reply by", type: "date" },
      ],
      defaults: {
        duration: "3 months",
        location: "Dhaka office",
      },
    },
    subject: (d) =>
      isIntern(d)
        ? `Internship Offer: ${val(d, "position", "Internship role")}`
        : `Offer of Employment: ${val(d, "position", "Position")}`,
    salutation: (d) => `Dear ${recipient(d)},`,
    body: (d) =>
      isIntern(d)
        ? [
            `Following your recent interview, we are pleased to offer you an internship as ${val(d, "position", "Internship role")} at ${company}.`,
            "",
            `•  Department: ${val(d, "department", "Department")}`,
            `•  Start date: ${dateVal(d, "joiningDate", "Start date")}`,
            `•  Duration: ${val(d, "duration", "Internship duration")}`,
            `•  Monthly stipend: ${val(d, "stipend", "Stipend")}`,
            `•  Work location: ${val(d, "location", "Work location")}`,
            "",
            "This offer depends on a check of the documents you have given us. You will receive an internship appointment letter with the full terms when you join.",
            "",
            `Please sign and return a copy of this letter by ${dateVal(d, "validUntil", "Reply by")} to accept this offer. We are excited to have you with us.`,
          ].join("\n")
        : [
            `Following your recent interview, we are pleased to offer you the position of ${val(d, "position", "Position")} at ${company}.`,
            "",
            `•  Department: ${val(d, "department", "Department")}`,
            `•  Expected joining date: ${dateVal(d, "joiningDate", "Joining date")}`,
            `•  Monthly gross salary: ${val(d, "salary", "Salary")}`,
            `•  Employment type: ${val(d, "employmentType", "Employment type")}`,
            `•  Work location: ${val(d, "location", "Work location")}`,
            "",
            "This offer depends on a check of the documents you have given us. You will receive a formal appointment letter with the full terms when you join.",
            "",
            `Please sign and return a copy of this letter by ${dateVal(d, "validUntil", "Reply by")} to accept this offer. We are excited about you joining our team.`,
          ].join("\n"),
  },

  experience: {
    kind: "experience",
    label: "Experience letter",
    refPrefix: "QS/HR",
    hasRecipient: false,
    acceptance: false,
    fields: [
      { key: "employeeName", label: "Employee name", placeholder: "Full name" },
      { key: "position", label: "Position", placeholder: "Software Engineer" },
      { key: "department", label: "Department", placeholder: "Engineering" },
      { key: "startDate", label: "Start date", type: "date" },
      { key: "endDate", label: "End date", type: "date" },
      {
        key: "responsibilities",
        label: "Main responsibilities",
        type: "textarea",
        placeholder: "building and maintaining web applications for our clients",
        wide: true,
      },
    ],
    defaults: {},
    subject: () => "Experience Certificate",
    salutation: () => "To Whom It May Concern,",
    body: (d) => {
      const name = val(d, "employeeName", "Employee name");
      return [
        `This is to certify that ${name} worked at ${company} as ${val(d, "position", "Position")} in the ${val(d, "department", "Department")} department from ${dateVal(d, "startDate", "Start date")} to ${dateVal(d, "endDate", "End date")}.`,
        "",
        `During this time, ${name} was responsible for ${val(d, "responsibilities", "Main responsibilities")}. ${name} carried out these duties with sincerity and skill, and was a valued member of our team.`,
        "",
        `We wish ${name} every success in the future.`,
      ].join("\n");
    },
  },

  letter: {
    kind: "letter",
    label: "Letter",
    refPrefix: "QS",
    hasRecipient: true,
    acceptance: false,
    fields: [],
    defaults: {},
    subject: () => "",
    salutation: () => "Dear Sir/Madam,",
    body: () => "",
  },
};

export function newLetter(kind: LetterKind): LetterData {
  const t = letterTemplates[kind];
  return {
    refNo: `${t.refPrefix}/${new Date().getFullYear()}/001`,
    date: todayIso(),
    recipientName: "",
    recipientAddress: "",
    fields: { ...t.defaults },
    subject: null,
    salutation: null,
    body: null,
    closing: "Sincerely,",
  };
}

/** The form fields for this letter: the intern ones when it is for an intern. */
export function letterFields(kind: LetterKind, d: LetterData) {
  const t = letterTemplates[kind];
  return t.intern && isIntern(d) ? t.intern.fields : t.fields;
}

/** "Appointment letter", or "Internship appointment letter" for an intern. */
export function letterLabel(kind: LetterKind, d: LetterData) {
  const t = letterTemplates[kind];
  return t.intern && isIntern(d) ? t.intern.label : t.label;
}

/** Switches a letter between employee and intern, filling the other kind's defaults where a field is empty. */
export function withEngagement(kind: LetterKind, d: LetterData, intern: boolean): Partial<LetterData> {
  const t = letterTemplates[kind];
  const defaults = intern ? (t.intern?.defaults ?? {}) : t.defaults;
  const fields: Record<string, string> = { ...d.fields, engagement: intern ? "intern" : "" };
  for (const [key, value] of Object.entries(defaults)) {
    if (!fields[key]?.trim()) fields[key] = value;
  }
  // The employee and intern defaults differ for the notice period: swap it if it was left as the default.
  const otherNotice = intern ? t.defaults.notice : t.intern?.defaults.notice;
  if (defaults.notice && otherNotice && fields.notice === otherNotice) fields.notice = defaults.notice;
  return { fields };
}

/** The letter's text as it appears on the pad: the user's own text where they changed it, else the template's. */
export function resolveLetter(kind: LetterKind, d: LetterData) {
  const t = letterTemplates[kind];
  return {
    subject: d.subject ?? t.subject(d),
    salutation: d.salutation ?? t.salutation(d),
    body: d.body ?? t.body(d),
  };
}

// ---------------------------------------------------------------- Invoice

export type InvoiceItem = { id: string; description: string; qty: string; rate: string };

export type InvoiceData = {
  number: string;
  date: string;
  dueDate: string;
  currency: string;
  billName: string;
  billCompany: string;
  billAddress: string;
  billEmail: string;
  items: InvoiceItem[];
  discount: string;
  taxRate: string;
  notes: string;
  payment: string;
};

export const currencies = ["BDT", "USD", "EUR", "GBP", "AUD", "CAD", "AED", "SGD"];

export const newItemId = () => Math.random().toString(36).slice(2, 10);

export function newInvoice(): InvoiceData {
  return {
    number: `QS-INV-${new Date().getFullYear()}-001`,
    date: todayIso(),
    dueDate: "",
    currency: "BDT",
    billName: "",
    billCompany: "",
    billAddress: "",
    billEmail: "",
    items: [{ id: newItemId(), description: "", qty: "1", rate: "" }],
    discount: "",
    taxRate: "",
    notes: "Thank you for your business.",
    payment: "",
  };
}

/** Parses "1,250.50" style input. Anything unreadable counts as 0. */
export const toNumber = (s: string) => {
  const n = Number.parseFloat(s.replace(/,/g, ""));
  return Number.isFinite(n) ? n : 0;
};

export const money = (n: number) =>
  n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function invoiceTotals(inv: InvoiceData) {
  const subtotal = inv.items.reduce((sum, item) => sum + toNumber(item.qty) * toNumber(item.rate), 0);
  const discount = Math.min(toNumber(inv.discount), subtotal);
  const taxRate = toNumber(inv.taxRate);
  const tax = ((subtotal - discount) * taxRate) / 100;
  return { subtotal, discount, taxRate, tax, total: subtotal - discount + tax };
}

// ---------------------------------------------------------------- Verification

/**
 * A reference (or invoice) number is also the document's address on the verify
 * page, so it is kept to letters, digits and - _ . / between them, and must be
 * unique: the API refuses a number already used for another document.
 */
export const REF_PATTERN = /^[A-Za-z0-9]+(?:[-_./][A-Za-z0-9]+)*$/;
export const REF_MAX = 60;
export const isValidRef = (ref: string) => ref.length <= REF_MAX && REF_PATTERN.test(ref);

/** "QS/HR/2026/001" → "/verify/QS/HR/2026/001": the path its QR code opens. */
export const verifyPath = (ref: string) => `/verify/${ref.split("/").map(encodeURIComponent).join("/")}`;

export const docKindLabels: Record<DocKind, string> = {
  appointment: "Appointment letter",
  offer: "Offer letter",
  experience: "Experience letter",
  letter: "Letter",
  invoice: "Invoice",
};

/** The one detail shown beside the name on the verify page and dashboard, by document type. */
export const docDetailLabels: Record<DocKind, string> = {
  appointment: "Position",
  offer: "Position",
  experience: "Position",
  letter: "Subject",
  invoice: "Total",
};
