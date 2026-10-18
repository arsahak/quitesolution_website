"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#f7f5ef] px-5 text-center text-[#110d07]">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#cf4e0b]">
          Error
        </p>
        <h1 className="text-2xl font-semibold tracking-[-0.03em]">
          Something went wrong.
        </h1>
        <button
          type="button"
          onClick={() => reset()}
          className="mt-2 inline-flex items-center justify-center rounded-full bg-[#110d07] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#f7801f] hover:text-[#110d07]"
        >
          Try again
        </button>
      </body>
    </html>
  );
}
