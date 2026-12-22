"use server";

import { cookies } from "next/headers";
import type { EpadRecord, EpadSummary } from "@/component/epad/record";
import { isValidRef } from "@/component/epad/templates";
import { checkPasscode, epadApi, isUnlocked, newSession, SESSION_COOKIE } from "@/lib/epadVerify";

type Failure = { ok: false; error: string };

export type RefStatus =
  | { ok: true; refNo: string; taken: false; next: string }
  | { ok: true; refNo: string; taken: true; document: EpadSummary; next: string };

export type SaveResult =
  | { ok: true; outcome: "created" | "unchanged" | "replaced"; document: EpadSummary }
  /** The number is used for a different document: save again with replace to overwrite it. */
  | { ok: false; conflict: true; error: string; document: EpadSummary; next: string }
  | (Failure & { conflict?: false });

/** Opens the E-Pad for this browser when the PIN is right. */
export async function unlockEpad(pin: string): Promise<{ ok: true } | Failure> {
  if (typeof pin !== "string" || !checkPasscode(pin.trim())) {
    // Slows down guessing.
    await new Promise((resolve) => setTimeout(resolve, 900));
    return { ok: false, error: "Wrong PIN." };
  }
  (await cookies()).set(SESSION_COOKIE, newSession(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    // No maxAge: the browser forgets it when it closes. The value itself expires after 12 hours.
  });
  return { ok: true };
}

/** Locks the E-Pad again in this browser. */
export async function lockEpad() {
  (await cookies()).delete(SESSION_COOKIE);
}

async function gate(refNo: string): Promise<Failure | null> {
  if (!(await isUnlocked())) return { ok: false, error: "The E-Pad is locked. Reload the page and enter the PIN." };
  if (!isValidRef(refNo)) {
    return { ok: false, error: "The reference number may contain letters, digits and - _ . / only." };
  }
  return null;
}

async function message(res: Response, fallback: string) {
  try {
    const body = await res.json();
    return typeof body?.message === "string" ? body.message : fallback;
  } catch {
    return fallback;
  }
}

/** Is this reference number free? If not, which document has it, and what is the next free number? */
export async function checkReference(refNo: string): Promise<RefStatus | Failure> {
  const refused = await gate(refNo);
  if (refused) return refused;
  try {
    const res = await epadApi(`/ref-status?ref=${encodeURIComponent(refNo)}`);
    if (!res.ok) return { ok: false, error: await message(res, "Could not check the reference number.") };
    const { data } = await res.json();
    return { ok: true, ...data };
  } catch {
    return { ok: false, error: "Could not reach the server. Check your connection." };
  }
}

/** Saves the document before it is downloaded, so its QR code shows it. */
export async function saveDocument(record: EpadRecord, replace = false): Promise<SaveResult> {
  const refused = await gate(record?.refNo ?? "");
  if (refused) return refused;
  try {
    const res = await epadApi("/issue", { method: "POST", body: JSON.stringify({ ...record, replace }) });
    const body = await res.json().catch(() => null);
    if (res.status === 409 && body?.data?.document) {
      return { ok: false, conflict: true, error: body.message, document: body.data.document, next: body.data.next };
    }
    if (!res.ok || !body?.data) {
      const detail = Array.isArray(body?.errors) && body.errors.length ? `: ${body.errors.join(", ")}` : "";
      return { ok: false, error: `${body?.message ?? "Could not save the document"}${detail}` };
    }
    return { ok: true, outcome: body.data.outcome, document: body.data.document };
  } catch {
    return { ok: false, error: "Could not reach the server. Check your connection." };
  }
}
