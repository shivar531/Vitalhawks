import React, { useEffect, useRef, useState } from "react";

// Counts up once to a fixed figure when it scrolls into view.
// The full figure is in the HTML from the start, so Google and visitors who
// have motion turned off always see the real number.
export default function CountUp({ to, suffix = "", ms = 1800 }) {
  const ref = useRef(null);
  const [n, setN] = useState(to);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min(1, Math.max(0, (now - start) / ms));
        setN(Math.round(to * (1 - (1 - p) ** 3)));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to, ms]);

  return <span ref={ref}>{`${n.toLocaleString("en-US")}${suffix}`}</span>;
}
