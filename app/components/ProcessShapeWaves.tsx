"use client";

import dynamic from "next/dynamic";
import { useState, type ComponentType } from "react";
import { useTheme } from "./ThemeProvider";

const ShapeWaves = dynamic(
  () => import("./ShapeWaves") as unknown as Promise<{ default: ComponentType<Record<string, unknown>> }>,
  {
    ssr: false,
    loading: () => null,
  }
);

export function ProcessShapeWaves() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const [failed, setFailed] = useState(false);

  if (failed) return null;

  return (
    <div className="relative mb-10 h-[150px] w-full overflow-hidden rounded-3xl border border-border sm:mb-12 sm:h-[210px]">
      <ShapeWaves
        text="SOLVREX"
        fontWeight={700}
        textSize={0.62}
        shapes="mixed"
        cellSize={10}
        dotSize={0.78}
        color={isLight ? "#006ad6" : "#3b82f6"}
        hoverColor={isLight ? "#0b0f19" : "#ffffff"}
        backgroundColor={isLight ? "#f4f7fc" : "#07090e"}
        speed={0.85}
        scale={1}
        brightness={isLight ? 0.55 : 0.65}
        fade={0.28}
        interactive={true}
        glow={0.35}
        onError={() => setFailed(true)}
      />
    </div>
  );
}
