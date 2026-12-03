"use client";

import { useEffect, useRef } from "react";

/** Grid + drifting aurora + a soft spotlight that follows the cursor. */
export default function Background() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(pointer: coarse)").matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--cx", `${e.clientX}px`);
        el.style.setProperty("--cy", `${e.clientY}px`);
        el.style.setProperty("--spot", "1");
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div ref={ref} className="bg" aria-hidden="true">
      <div className="bg-grid" />
      <div className="bg-aurora a1" />
      <div className="bg-aurora a2" />
      <div className="bg-spot" />
      <div className="bg-noise" />
    </div>
  );
}
