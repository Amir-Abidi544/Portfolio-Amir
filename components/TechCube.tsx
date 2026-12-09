"use client";

import { useEffect, useRef, useState } from "react";

const faces = ["LABIDI", "DEVOPS", "CLOUD", "K8S", "CI/CD", "ENG"];

interface TechCubeProps {
  className?: string;
}

export function TechCube({ className }: TechCubeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [rot, setRot] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Slow automatic rotation
    const animate = () => {
      setRot((p) => ({ x: p.x + 0.25, y: p.y + 0.4 }));
      requestAnimationFrame(animate);
    };
    animate();

    // Mouse tilt interaction
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientY - rect.top - rect.height / 2) / 3;
      const y = -((e.clientX - rect.left - rect.width / 2) / 3);
      setRot({ x, y });
    };

    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`relative w-48 h-48 perspective-1000 mx-auto float-3d ${className ?? ""}`}
      style={{ transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)` }}
    >
      {faces.map((face, i) => {
        const angle = i * 60;
        const isHero = face === "LABIDI";
        return (
          <div
            key={face}
            className="absolute top-0 left-0 w-full h-full flex items-center justify-center border border-[var(--panel-border)] bg-[var(--panel)]/20 backdrop-blur-sm font-mono-accent text-xs font-bold tracking-widest uppercase shadow-lg"
            style={{
              transform: `rotateY(${angle}deg) translateZ(36px)`,
              opacity: isHero ? 1 : 0.45,
              color: isHero ? "var(--accent)" : "inherit",
            }}
          >
            {face}
          </div>
        );
      })}
    </div>
  );
}
