"use client";

import { useEffect } from "react";

function clamp01(n: number) {
  return Math.max(0, Math.min(1, n));
}

export function BackgroundFX() {
  useEffect(() => {
    const root = document.documentElement;

    function setVars(clientX: number, clientY: number) {
      const x = clamp01(clientX / Math.max(1, window.innerWidth));
      const y = clamp01(clientY / Math.max(1, window.innerHeight));
      root.style.setProperty("--mx", `${(x * 100).toFixed(2)}%`);
      root.style.setProperty("--my", `${(y * 100).toFixed(2)}%`);
    }

    function onPointerMove(e: PointerEvent) {
      setVars(e.clientX, e.clientY);
    }

    function onScroll() {
      const max = Math.max(1, document.body.scrollHeight - window.innerHeight);
      const p = clamp01(window.scrollY / max);
      root.style.setProperty("--scroll", p.toFixed(4));
      // 205 → 330 gives a nice "color shift" while scrolling
      const hue = 205 + p * 125;
      root.style.setProperty("--hue", hue.toFixed(2));
    }

    function onTouchMove(e: TouchEvent) {
      const t = e.touches[0];
      if (!t) return;
      setVars(t.clientX, t.clientY);
    }

    // sensible defaults (center)
    setVars(window.innerWidth * 0.5, window.innerHeight * 0.35);
    onScroll();

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, []);

  return null;
}

