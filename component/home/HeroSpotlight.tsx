"use client";

import { useEffect, useRef } from "react";

/** Soft brand glow that follows the mouse across its parent section. */
const HeroSpotlight = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = ref.current;
    const section = glow?.parentElement;
    if (!glow || !section) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;

    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = section.getBoundingClientRect();
        glow.style.setProperty("--x", `${event.clientX - rect.left}px`);
        glow.style.setProperty("--y", `${event.clientY - rect.top}px`);
        glow.style.opacity = "1";
      });
    };

    const onLeave = () => {
      cancelAnimationFrame(frame);
      glow.style.opacity = "0";
    };

    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(frame);
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500"
      style={{
        background:
          "radial-gradient(560px circle at var(--x, 50%) var(--y, 30%), rgba(247, 128, 31, 0.16), transparent 45%)",
      }}
    />
  );
};

export default HeroSpotlight;
