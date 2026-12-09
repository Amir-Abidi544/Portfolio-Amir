"use client";

import { useEffect, useRef } from "react";

export function Spotlight() {
  const posRef = useRef({ x: 0, y: 0 });
  const targetRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const root = document.documentElement;

    const onMove = (e: MouseEvent) => {
      targetRef.current.x = e.clientX;
      targetRef.current.y = e.clientY;
    };

    const update = () => {
      posRef.current.x += (targetRef.current.x - posRef.current.x) * 0.08;
      posRef.current.y += (targetRef.current.y - posRef.current.y) * 0.08;

      root.style.setProperty("--spot-x", `${posRef.current.x}px`);
      root.style.setProperty("--spot-y", `${posRef.current.y}px`);

      rafRef.current = requestAnimationFrame(update);
    };

    document.addEventListener("mousemove", onMove);
    rafRef.current = requestAnimationFrame(update);

    return () => {
      document.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafRef.current!);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none spotlight"
      aria-hidden="true"
    />
  );
}