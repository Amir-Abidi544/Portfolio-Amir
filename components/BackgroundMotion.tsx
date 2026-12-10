"use client";

import { useEffect, useRef } from "react";

export function BackgroundMotion() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const layers = container.querySelectorAll<HTMLElement>("[data-depth]");
    const orbs = container.querySelectorAll<HTMLElement>("[data-orb]");
    const dots = container.querySelectorAll<HTMLElement>("[data-dot]");
    const rings = container.querySelectorAll<HTMLElement>("[data-ring]");
    const lines = container.querySelectorAll<HTMLElement>("[data-line]");

    let target = { x: 0, y: 0 };
    let current = { x: 0, y: 0 };
    let raf: number | null = null;

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX / Math.max(1, window.innerWidth) - 0.5;
      target.y = e.clientY / Math.max(1, window.innerHeight) - 0.5;
    };

    const tick = () => {
      current.x += (target.x - current.x) * 0.06;
      current.y += (target.y - current.y) * 0.06;

      layers.forEach((el) => {
        const depth = parseFloat(el.dataset.depth || "0");
        el.style.transform = `translate3d(${-current.x * depth}px, ${-current.y * depth}px, 0)`;
      });

      orbs.forEach((el, i) => {
        const depths = [90, -65, 45, -30];
        const depth = depths[i] ?? 50;
        el.style.transform = `translate3d(${-current.x * depth}px, ${-current.y * depth}px, 0)`;
      });

      rings.forEach((el, i) => {
        const depths = [120, -90, 60, -45];
        const depth = depths[i] ?? 80;
        el.style.transform = `translate3d(${-current.x * depth}px, ${-current.y * depth}px, 0) scale(${1 + Math.abs(current.x) * 0.15})`;
      });

      dots.forEach((el, i) => {
        const depth = 25 + i * 15;
        el.style.transform = `translate3d(${-current.x * depth}px, ${-current.y * depth}px, 0)`;
      });

      lines.forEach((el, i) => {
        const depth = 40 + i * 30;
        const angle = (current.x * 15 + i * 8) * (Math.PI / 180);
        el.style.transform = `translate3d(${-current.x * depth}px, ${-current.y * depth}px, 0) rotate(${angle}rad)`;
      });

      const root = document.documentElement;
      root.style.setProperty("--mouse-x", `${50 + current.x * 100}%`);
      root.style.setProperty("--mouse-y", `${50 + current.y * 100}%`);

      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      {/* 1. Large gradient fields — follow cursor with mix-blend-mode overlay */}
      <div
        ref={containerRef}
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <div
          data-depth="40"
          className="absolute inset-[-15%] will-change-transform"
          style={{
            background: `radial-gradient(800px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), color-mix(in oklab, var(--accent) 25%, transparent), transparent 60%)`,
            mixBlendMode: "overlay",
            opacity: 0.6,
          }}
        />
        <div
          data-depth="70"
          className="absolute inset-[-15%] will-change-transform"
          style={{
            background: `radial-gradient(600px circle at calc(100% - var(--mouse-x, 50%)) calc(100% - var(--mouse-y, 50%)), color-mix(in oklab, var(--accent) 18%, var(--foreground) 10%), transparent 65%)`,
            mixBlendMode: "screen",
            opacity: 0.5,
          }}
        />
        <div
          data-depth="100"
          className="absolute inset-[-15%] will-change-transform"
          style={{
            background: `radial-gradient(500px circle at var(--mouse-x, 50%) calc(100% - var(--mouse-y, 50%)), color-mix(in oklab, var(--accent) 15%, transparent), transparent 70%)`,
            mixBlendMode: "color-dodge",
            opacity: 0.35,
          }}
        />
      </div>

      {/* 2. Glowing orbs with inner glow rings — main visual anchors */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {/* Orb 1 — top left */}
        <div
          data-orb="0"
          className="absolute top-[12%] left-[5%] w-[480px] h-[480px] rounded-full blur-[120px] will-change-transform"
          style={{
            background: "radial-gradient(circle at 30% 30%, var(--accent) 0%, color-mix(in oklab, var(--accent) 40%, transparent) 40%, transparent 70%)",
            opacity: "0.18",
          }}
        />
        <div
          data-ring="0"
          className="absolute top-[12%] left-[5%] w-[500px] h-[500px] rounded-full will-change-transform"
          style={{
            border: "1px solid color-mix(in oklab, var(--accent) 25%, transparent)",
            boxShadow: "inset 0 0 80px color-mix(in oklab, var(--accent) 15%, transparent), 0 0 60px color-mix(in oklab, var(--accent) 10%, transparent)",
            opacity: "0.4",
          }}
        />

        {/* Orb 2 — bottom right */}
        <div
          data-orb="1"
          className="absolute bottom-[8%] right-[4%] w-[360px] h-[360px] rounded-full blur-[100px] will-change-transform"
          style={{
            background: `radial-gradient(circle at 70% 70%, color-mix(in oklab, var(--accent) 60%, var(--foreground)) 0%, color-mix(in oklab, var(--accent) 35%, transparent) 45%, transparent 70%)`,
            opacity: "0.16",
          }}
        />
        <div
          data-ring="1"
          className="absolute bottom-[8%] right-[4%] w-[380px] h-[380px] rounded-full will-change-transform"
          style={{
            border: "1px solid color-mix(in oklab, var(--accent) 20%, transparent)",
            boxShadow: "inset 0 0 60px color-mix(in oklab, var(--accent) 12%, transparent), 0 0 45px color-mix(in oklab, var(--accent) 8%, transparent)",
            opacity: "0.35",
          }}
        />

        {/* Orb 3 — center right */}
        <div
          data-orb="2"
          className="absolute top-[42%] right-[18%] w-[300px] h-[300px] rounded-full blur-[90px] will-change-transform"
          style={{
            background: "radial-gradient(circle at 50% 50%, var(--accent) 0%, color-mix(in oklab, var(--accent) 35%, transparent) 50%, transparent 75%)",
            opacity: "0.14",
          }}
        />
        <div
          data-ring="2"
          className="absolute top-[42%] right-[18%] w-[320px] h-[320px] rounded-full will-change-transform"
          style={{
            border: "1px solid color-mix(in oklab, var(--accent) 18%, transparent)",
            boxShadow: "inset 0 0 50px color-mix(in oklab, var(--accent) 10%, transparent)",
            opacity: "0.3",
          }}
        />

        {/* Orb 4 — bottom left (new) */}
        <div
          data-orb="3"
          className="absolute bottom-[20%] left-[10%] w-[280px] h-[280px] rounded-full blur-[85px] will-change-transform"
          style={{
            background: `radial-gradient(circle at 40% 60%, color-mix(in oklab, var(--accent) 50%, var(--foreground)) 0%, color-mix(in oklab, var(--accent) 30%, transparent) 55%, transparent 80%)`,
            opacity: "0.12",
          }}
        />
        <div
          data-ring="3"
          className="absolute bottom-[20%] left-[10%] w-[300px] h-[300px] rounded-full will-change-transform"
          style={{
            border: "1px solid color-mix(in oklab, var(--accent) 15%, transparent)",
            boxShadow: "inset 0 0 40px color-mix(in oklab, var(--accent) 8%, transparent)",
            opacity: "0.25",
          }}
        />
      </div>

      {/* 3. Rotating geometric lines — technical/blueprint feel */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div
          data-line="0"
          className="absolute top-[20%] left-[15%] w-[600px] h-[600px] will-change-transform"
          style={{
            border: "1px solid color-mix(in oklab, var(--accent) 8%, transparent)",
            borderRadius: "50%",
            opacity: "0.6",
            boxShadow: "inset 0 0 100px color-mix(in oklab, var(--accent) 3%, transparent)",
          }}
        />
        <div
          data-line="1"
          className="absolute bottom-[15%] right-[12%] w-[450px] h-[450px] will-change-transform"
          style={{
            border: "1px solid color-mix(in oklab, var(--accent) 6%, transparent)",
            borderRadius: "50%",
            opacity: "0.5",
            boxShadow: "inset 0 0 80px color-mix(in oklab, var(--accent) 2%, transparent)",
          }}
        />
        <div
          data-line="2"
          className="absolute top-[50%] left-[50%] w-[800px] h-[800px] -translate-x-1/2 -translate-y-1/2 will-change-transform"
          style={{
            border: "1px solid color-mix(in oklab, var(--accent) 4%, transparent)",
            borderRadius: "50%",
            opacity: "0.35",
          }}
        />
      </div>

      {/* 4. Crosshair grid lines through cursor position */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div
          className="absolute left-0 top-0 w-full h-full will-change-transform"
          style={{
            background: `linear-gradient(90deg, color-mix(in oklab, var(--accent) 12%, transparent) 1px, transparent 1px)`,
            backgroundSize: "80px 100%",
            backgroundPosition: `calc(var(--mouse-x, 50%) * 100%) 0`,
            opacity: 0.08,
            mixBlendMode: "overlay",
          }}
        />
        <div
          className="absolute left-0 top-0 w-full h-full will-change-transform"
          style={{
            background: `linear-gradient(180deg, color-mix(in oklab, var(--accent) 12%, transparent) 1px, transparent 1px)`,
            backgroundSize: "100% 80px",
            backgroundPosition: `0 calc(var(--mouse-y, 50%) * 100%)`,
            opacity: 0.08,
            mixBlendMode: "overlay",
          }}
        />
      </div>

      {/* 5. Floating parallax particles — more density, varied sizes */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map((i) => (
          <div
            key={i}
            data-dot={i}
            className="absolute rounded-full will-change-transform"
            style={{
              width: `${2.5 + i * 1.2}px`,
              height: `${2.5 + i * 1.2}px`,
              background: i % 3 === 0 ? "var(--accent)" : i % 3 === 1 ? "var(--foreground)" : "color-mix(in oklab, var(--accent) 70%, var(--foreground))",
              opacity: `${0.15 + (i % 5) * 0.08}`,
              left: `${5 + ((i * 19) % 90)}%`,
              top: `${8 + ((i * 29) % 82)}%`,
              filter: "blur(0.5px)",
              boxShadow: `0 0 ${4 + i * 0.8}px currentColor`,
            }}
          />
        ))}
      </div>

      {/* 6. Subtle vignette that follows cursor — darkens edges opposite cursor */}
      <div
        className="fixed inset-0 z-10 pointer-events-none"
        aria-hidden="true"
        style={{
          background: `radial-gradient(closest-side, transparent 0%, color-mix(in oklab, var(--background) 85%, black) 120%)`,
          opacity: 0.15,
          mixBlendMode: "multiply",
          transform: `translate(calc((var(--mouse-x, 50%) - 50%) * 40px), calc((var(--mouse-y, 50%) - 50%) * 30px))`,
          transition: "transform 0.1s cubic-bezier(0.25, 1, 0.5, 1)",
        }}
      />
    </>
  );
}