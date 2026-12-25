"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import { useTheme } from "./ThemeProvider";

const GlowCursor = dynamic(
  () => import("./GlowCursor") as unknown as Promise<{ default: ComponentType<Record<string, unknown>> }>,
  {
    ssr: false,
    loading: () => null,
  }
);

export function SiteGlowCursor() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[4] hidden md:block"
    >
      <GlowCursor
        color="#007cf7"
        secondaryColor={isLight ? "#60a5fa" : "#38bdf8"}
        intensity={isLight ? 0.45 : 0.7}
        trailWidth={2.5}
        linger={0.9}
        glow={0.9}
        hotspot={0.45}
        followSpeed={0.65}
        clickBurst={false}
        quality="medium"
        theme={isLight ? "light" : "dark"}
        maxDevicePixelRatio={1.5}
      />
    </div>
  );
}
