import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { SIGNATURE_PNG_BASE64 } from "./epadSignature";

/*
 * E-Pad on the server.
 *
 * Documents are saved in the API (EPAD_API_KEY below lets this site save them), and
 * each one's QR code opens /verify/<reference number>, which shows the saved
 * copy.
 *
 * The /e-pad page itself is locked: it asks for a PIN (EPAD_PASSCODE below), and a
 * correct PIN gets a signed, httpOnly session cookie. Until then the server
 * sends neither the editor nor the signature, and the actions refuse to work.
 */

/**
 * The E-Pad PIN, and the key this site sends the API to save documents (the
 * API has the same key in its config/env.ts). Both live here in the code, so
 * no environment variables are needed; an environment variable, if set, wins.
 */
const EPAD_PASSCODE = process.env.EPAD_PASSCODE || "875377";
const EPAD_API_KEY = process.env.EPAD_API_KEY || "rpTKmOORXAfIOUzJX7z7WiP69CpNLo9K";

/** EPAD_API_URL, if set, points only E-Pad at another API (for example a local one). */
export const EPAD_API = `${process.env.EPAD_API_URL || process.env.NEXT_PUBLIC_API_URL || "https://arsahak-portfoliov2-backend.vercel.app"}/api/v1/epad`;

const sha256 = (s: string) => createHash("sha256").update(s).digest();

/** Constant-time check of the E-Pad PIN. */
export function checkPasscode(passcode: string) {
  return typeof passcode === "string" && timingSafeEqual(sha256(passcode), sha256(EPAD_PASSCODE));
}

/** A request to the E-Pad API, signed with this site's key. */
export function epadApi(path: string, init: RequestInit = {}) {
  return fetch(`${EPAD_API}${path}`, {
    ...init,
    cache: "no-store",
    headers: {
      ...init.headers,
      "x-epad-key": EPAD_API_KEY,
      ...(init.body ? { "Content-Type": "application/json" } : {}),
    },
  });
}

// ---------------------------------------------------------------- Session

export const SESSION_COOKIE = "epad_session";
const SESSION_HOURS = 12;

/** Changing the PIN (or the API key) ends every open session. */
function sessionKey() {
  return `epad-session:${EPAD_PASSCODE}:${EPAD_API_KEY}`;
}

const sign = (key: string, expires: string) => createHmac("sha256", key).update(expires).digest("base64url");

/** A session cookie value: when it expires, and a signature over that. */
export function newSession() {
  const key = sessionKey();
  const expires = String(Date.now() + SESSION_HOURS * 3600_000);
  return `${expires}.${sign(key, expires)}`;
}

function isValidSession(value: string | undefined) {
  const key = sessionKey();
  if (!value) return false;
  const [expires, mac, extra] = value.split(".");
  if (!expires || !mac || extra !== undefined || !/^\d+$/.test(expires) || Number(expires) < Date.now()) return false;
  return timingSafeEqual(sha256(mac), sha256(sign(key, expires)));
}

/** Has this browser entered the PIN? */
export async function isUnlocked() {
  return isValidSession((await cookies()).get(SESSION_COOKIE)?.value);
}

/**
 * The founder's digital signature (lib/epadSignature.ts), put on the E-Pad page
 * by the server. EPAD_SIGNATURE_PNG (a base64 PNG), if set, replaces it.
 */
export function digitalSignature() {
  const value = process.env.EPAD_SIGNATURE_PNG?.replace(/\s+/g, "") || SIGNATURE_PNG_BASE64;
  return `data:image/png;base64,${value}`;
}
