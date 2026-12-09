"use client";

import { useEffect, useRef } from "react";

export function ParticleTrail() {
  const rafRef = useRef<number | undefined>(undefined);
  const particles: Array<{
    el: HTMLDivElement;
    x: number;
    y: number;
    vx: number;
    vy: number;
    life: number;
  }> = [];
  const maxParticles = 25;

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (typeof window === "undefined") return;

    const onMove = (e: MouseEvent) => {
      const p = document.createElement("div");
      p.style.position = "fixed";
      p.style.left = `${e.clientX}px`;
      p.style.top = `${e.clientY}px`;
      p.style.width = "3px";
      p.style.height = "3px";
      p.style.background = "var(--accent)";
      p.style.borderRadius = "50%";
      p.style.pointerEvents = "none";
      p.style.zIndex = "99998";
      p.style.opacity = "0.5";
      document.body.appendChild(p);

      particles.push({
        el: p,
        x: e.clientX,
        y: e.clientY,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        life: 1,
      });

      while (particles.length > maxParticles) {
        const old = particles.shift();
        if (old) old.el.remove();
      }
    };

    const update = () => {
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.025;
        p.el.style.left = `${p.x}px`;
        p.el.style.top = `${p.y}px`;
        p.el.style.opacity = String(Math.max(0, p.life));
        p.el.style.transform = `scale(${p.life})`;
        if (p.life <= 0) {
          p.el.remove();
          particles.splice(i, 1);
        }
      }
      rafRef.current = requestAnimationFrame(update);
    };

    document.addEventListener("mousemove", onMove);
    rafRef.current = requestAnimationFrame(update);

    return () => {
      document.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafRef.current!);
      particles.forEach((p) => p.el.remove());
    };
  }, []);

  return null;
}