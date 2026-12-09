"use client";

import { useEffect, useRef } from "react";

interface MagneticProps {
  children: React.ReactElement;
  strength?: number;
  radius?: number;
}

export function Magnetic({
  children,
  strength = 0.25,
  radius = 140,
}: MagneticProps) {
  const elRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const posRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);

      if (dist < radius) {
        targetRef.current.x = (dx * strength) / 1.5;
        targetRef.current.y = (dy * strength) / 1.5;
      } else {
        targetRef.current.x = 0;
        targetRef.current.y = 0;
      }
    };

    const update = () => {
      posRef.current.x += (targetRef.current.x - posRef.current.x) * 0.22;
      posRef.current.y += (targetRef.current.y - posRef.current.y) * 0.22;

      el.style.transform = `translate(${posRef.current.x}px, ${posRef.current.y}px)`;

      if (
        Math.abs(targetRef.current.x - posRef.current.x) > 0.01 ||
        Math.abs(targetRef.current.y - posRef.current.y) > 0.01
      ) {
        rafRef.current = requestAnimationFrame(update);
      }
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", () => {
      targetRef.current.x = 0;
      targetRef.current.y = 0;
      rafRef.current = requestAnimationFrame(update);
    });

    rafRef.current = requestAnimationFrame(update);

    return () => {
      el.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafRef.current!);
      el.style.transform = "";
    };
  }, [strength, radius]);

  return (
    <div ref={elRef} className="relative inline-block">
      {children}
    </div>
  );
}