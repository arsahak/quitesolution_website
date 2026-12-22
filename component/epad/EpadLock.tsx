"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { LuLoaderCircle, LuLock, LuLockKeyhole } from "react-icons/lu";
import { lockEpad, unlockEpad } from "@/app/actions/epad";

/** The popup that asks for the PIN before the E-Pad opens. */
export function EpadLock() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  useEffect(() => inputRef.current?.focus(), []);

  const submit = () => {
    if (!pin || pending) return;
    startTransition(async () => {
      const res = await unlockEpad(pin);
      if (res.ok) {
        router.refresh();
      } else {
        setError(res.error);
        setPin("");
        inputRef.current?.focus();
      }
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="epad-lock-title"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#110d07]/45 px-5 backdrop-blur-md"
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
        className="w-full max-w-sm rounded-3xl border border-black/[0.07] bg-white p-7 text-center shadow-[0_30px_80px_-30px_rgba(17,13,7,0.6)] dark:border-white/10 dark:bg-[#17130d]"
      >
        <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-home-tint text-brand-ink dark:bg-white/10">
          <LuLockKeyhole aria-hidden="true" className="size-7" />
        </div>
        <h2 id="epad-lock-title" className="mt-5 text-xl font-semibold text-ink dark:text-white">
          E-Pad is locked
        </h2>
        <p className="mt-1.5 text-sm text-[#5d5b54] dark:text-white/60">Enter the PIN to open it.</p>

        <input
          ref={inputRef}
          type="password"
          inputMode="numeric"
          autoComplete="off"
          aria-label="PIN"
          maxLength={12}
          value={pin}
          onChange={(e) => {
            setPin(e.target.value.replace(/\D/g, ""));
            setError("");
          }}
          placeholder="••••••"
          className={`mt-6 w-full rounded-2xl border bg-white px-4 py-3.5 text-center font-mono text-2xl tracking-[0.5em] text-ink outline-none transition placeholder:tracking-[0.5em] placeholder:text-black/20 focus:ring-4 dark:bg-white/5 dark:text-white ${
            error
              ? "border-red-400 focus:border-red-500 focus:ring-red-500/15"
              : "border-black/10 focus:border-brand focus:ring-brand/20 dark:border-white/10"
          }`}
        />
        <p aria-live="polite" className="mt-2 h-5 text-sm text-red-600">
          {error}
        </p>

        <button
          type="submit"
          disabled={!pin || pending}
          className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_-8px_rgba(247,128,31,0.8)] transition hover:bg-brand-deep disabled:cursor-not-allowed disabled:opacity-50"
        >
          {pending ? <LuLoaderCircle aria-hidden="true" className="size-4 animate-spin" /> : null}
          {pending ? "Checking…" : "Unlock"}
        </button>
      </form>
    </div>
  );
}

/** Locks the E-Pad in this browser: the PIN is asked again. */
export function LockButton() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  return (
    <button
      type="button"
      disabled={pending}
      onClick={() =>
        startTransition(async () => {
          await lockEpad();
          router.refresh();
        })
      }
      className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-medium text-[#5d5b54] transition hover:border-brand hover:text-brand-ink disabled:opacity-60 dark:border-white/10 dark:bg-white/5 dark:text-white/70"
    >
      <LuLock aria-hidden="true" className="size-4" />
      Lock
    </button>
  );
}
