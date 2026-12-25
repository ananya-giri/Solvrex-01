"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import { useTheme } from "./ThemeProvider";

const Crosshair = dynamic(
  () => import("./Crosshair") as unknown as Promise<{ default: ComponentType<Record<string, unknown>> }>,
  {
    ssr: false,
    loading: () => null,
  }
);

export function PageCrosshair() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[20] hidden md:block"
    >
      <Crosshair
        color={isLight ? "#006ad6" : "#60a5fa"}
        thickness={1}
        opacity={isLight ? 0.35 : 0.42}
        lineStyle="dashed"
        gap={10}
        fade={0.35}
        smoothing={0.35}
        showCoordinates={true}
        targetEffect="lock"
        clickPulse={true}
        hideCursor={false}
      />
    </div>
  );
}
