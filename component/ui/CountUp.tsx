"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Counts up from 0 to `value` the first time it scrolls into view.
 * Shows the final number without JavaScript and with reduced motion;
 * screen readers only ever get the final number.
 */
const CountUp = ({
  value,
  suffix = "",
  duration = 1400,
  delay = 0,
}: {
  value: number;
  /** Shown after the number, e.g. "+". Not counted. */
  suffix?: string;
  duration?: number;
  delay?: number;
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let timer: number | undefined;

    const run = () => {
      let start = 0;

      const tick = (now: number) => {
        if (!start) start = now;
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplay(Math.round(value * eased));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };

      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      setDisplay(0);
      timer = window.setTimeout(run, delay);
    });
    observer.observe(element);

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, [value, duration, delay]);

  return (
    <span ref={ref} className="tabular-nums">
      <span aria-hidden="true">
        {display}
        {suffix}
      </span>
      <span className="sr-only">
        {value}
        {suffix}
      </span>
    </span>
  );
};

export default CountUp;
