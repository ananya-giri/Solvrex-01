"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import { useTheme } from "./ThemeProvider";

const LetterGlitch = dynamic(
  () => import("./LetterGlitch") as unknown as Promise<{ default: ComponentType<Record<string, unknown>> }>,
  {
    ssr: false,
    loading: () => null,
  }
);

export function ContactBackground() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 ${
        isLight ? "opacity-20" : "opacity-25"
      }`}
    >
      <LetterGlitch
        glitchColors={
          isLight
            ? ["#0f172a", "#007cf7", "#38bdf8"]
            : ["#1e293b", "#007cf7", "#60a5fa"]
        }
        glitchSpeed={55}
        centerVignette={true}
        outerVignette={true}
        smooth={true}
        lightMode={isLight}
        backgroundColor="transparent"
        dpr={1.5}
      />
    </div>
  );
}
