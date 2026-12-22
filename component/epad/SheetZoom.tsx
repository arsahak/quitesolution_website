"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Width of an A4 sheet (210mm) in CSS pixels. */
const SHEET_PX = (210 * 96) / 25.4;

/** Shows an A4 sheet at full size, shrunk to fit on narrow screens. */
export default function SheetZoom({ children }: { children: ReactNode }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const observer = new ResizeObserver(([entry]) => {
      setScale(Math.min(1, Math.max(0.3, entry.contentRect.width / SHEET_PX)));
    });
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={frameRef} className="w-full">
      <div className="epad-zoom mx-auto w-fit shadow-[0_24px_60px_-30px_rgba(17,13,7,0.45)]" style={{ zoom: scale < 1 ? scale * 0.98 : 1 }}>
        {children}
      </div>
    </div>
  );
}
