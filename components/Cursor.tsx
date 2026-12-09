"use client";

import { useEffect, useRef } from "react";

export function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: 0, y: 0 });
  const targetRef = useRef({ x: 0, y: 0 });
  const stateRef = useRef<"default" | "hover" | "click">("default");
  const rafRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;
    if (window.matchMedia("(pointer: coarse)").matches) {
      cursor.style.display = "none";
      document.body.style.cursor = "";
      return;
    }

    document.body.style.cursor = "none";

    const onMove = (e: MouseEvent) => {
      targetRef.current.x = e.clientX;
      targetRef.current.y = e.clientY;
    };

    const onHover = () => {
      stateRef.current = "hover";
      updateCursor();
    };
    const onLeave = () => {
      stateRef.current = "default";
      updateCursor();
    };
    const onDown = () => {
      stateRef.current = "click";
      updateCursor();
    };
    const onUp = () => {
      stateRef.current = "default";
      updateCursor();
    };

    const updateCursor = () => {
      const dx = targetRef.current.x - posRef.current.x;
      const dy = targetRef.current.y - posRef.current.y;
      posRef.current.x += dx * 0.18;
      posRef.current.y += dy * 0.18;

      const scale = stateRef.current === "hover" ? 2 : 1;
      const size = stateRef.current === "click" ? 26 : 16;

      cursor.style.left = `${posRef.current.x}px`;
      cursor.style.top = `${posRef.current.y}px`;
      cursor.style.transform = `translate(-50%, -50%) scale(${scale})`;
      cursor.style.width = `${size}px`;
      cursor.style.height = `${size}px`;
      cursor.style.background =
        stateRef.current === "click" ? "var(--accent)" : "transparent";
      cursor.style.borderColor =
        stateRef.current === "click" ? "var(--accent-ink)" : "var(--foreground)";

      rafRef.current = requestAnimationFrame(updateCursor);
    };

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("mouseup", onUp);
    document.addEventListener("mouseenter", onHover, true);
    document.addEventListener("mouseleave", onLeave, true);
    updateCursor();

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseenter", onHover, true);
      document.removeEventListener("mouseleave", onLeave, true);
      cancelAnimationFrame(rafRef.current!);
      document.body.style.cursor = "";
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="fixed pointer-events-none z-[99999]"
      style={{
        width: "16px",
        height: "16px",
        border: "2px solid var(--foreground)",
        borderRadius: "50%",
        background: "transparent",
      }}
    />
  );
}