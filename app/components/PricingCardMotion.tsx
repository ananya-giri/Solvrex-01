"use client";

import { useState, type ReactNode } from "react";

interface PricingCardMotionProps {
  children: ReactNode;
  featured?: boolean;
}

export function PricingCardMotion({
  children,
  featured = false,
}: PricingCardMotionProps) {
  const [pointer, setPointer] = useState({ x: 50, y: 50 });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    setPointer({ x: px, y: py });
    setTilt({
      x: ((py - 50) / 50) * -4,
      y: ((px - 50) / 50) * 4,
    });
  }

  function handleMouseLeave() {
    setHovered(false);
    setTilt({ x: 0, y: 0 });
    setPointer({ x: 50, y: 50 });
  }

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1100px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateY(${
          hovered ? "-6px" : featured ? "-2px" : "0px"
        })`,
        transition: hovered
          ? "transform 110ms ease-out"
          : "transform 380ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`group relative h-full overflow-hidden rounded-2xl transition-shadow duration-300 will-change-transform sm:rounded-3xl ${
        hovered
          ? "shadow-[0_20px_50px_rgba(0,124,247,0.26)]"
          : featured
            ? "shadow-[0_0_32px_rgba(0,124,247,0.14)]"
            : ""
      }`}
    >
      <div
        style={{
          background: `radial-gradient(circle at ${pointer.x}% ${pointer.y}%, rgba(255, 255, 255, 0.16), rgba(0, 124, 247, 0.22) 38%, transparent 70%)`,
          opacity: hovered ? 1 : 0,
          transition: "opacity 220ms ease",
        }}
        className="pointer-events-none absolute inset-0 z-20"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}