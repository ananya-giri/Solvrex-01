"use client";

import FluxLines from "./FluxLines";
import { useTheme } from "./ThemeProvider";

export function HeroFluxBg() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
          isLight
            ? "bg-[radial-gradient(ellipse_at_50%_20%,rgba(0,124,247,0.12),transparent_62%)]"
            : "bg-[radial-gradient(ellipse_at_50%_22%,rgba(59,130,246,0.22),transparent_62%)]"
        }`}
      />

      <div className="absolute inset-0">
        <FluxLines
          colors={
            isLight
              ? ["#0b0f19", "#007cf7", "#1e3a8a"]
              : ["#ffffff", "#3b82f6", "#ffffff"]
          }
          glow={isLight ? 1.5 : 2.4}
          rimWidth={0.22}
          lineWidth={1.15}
          flowDirection="down"
          lightMode={isLight}
          mouseInteraction
          clickSwirl
        />
      </div>

      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-colors duration-300 ${
          isLight
            ? "bg-gradient-to-b from-[#f8f9fc]/25 via-transparent to-[#f8f9fc]/90 sm:bg-[radial-gradient(ellipse_at_24%_52%,rgba(248,249,252,0.78),rgba(248,249,252,0.35)_55%,rgba(248,249,252,0.12)_85%)]"
            : "bg-gradient-to-b from-[#07080c]/15 via-transparent to-[#07080c]/88 sm:bg-[radial-gradient(ellipse_at_24%_52%,rgba(7,8,12,0.72),rgba(7,8,12,0.28)_55%,rgba(7,8,12,0.08)_85%)]"
        }`}
      />
    </>
  );
}
