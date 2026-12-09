"use client";

import { useEffect } from "react";

export function BackgroundFX() {
  useEffect(() => {
    const root = document.documentElement;

    // Track mouse position for the blueprint crosshair guides
    function onPointerMove(e: PointerEvent) {
      const x = (e.clientX / Math.max(1, window.innerWidth)) * 100;
      const y = (e.clientY / Math.max(1, window.innerHeight)) * 100;
      root.style.setProperty("--mx", `${x.toFixed(2)}%`);
      root.style.setProperty("--my", `${y.toFixed(2)}%`);
    }

    root.style.setProperty("--mx", "50%");
    root.style.setProperty("--my", "35%");

    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  // No rendered blobs — the graph-paper grid IS the background.
  return null;
}

