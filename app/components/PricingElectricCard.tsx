"use client";

import dynamic from "next/dynamic";
import type { ComponentType, ReactNode } from "react";
import { useTheme } from "./ThemeProvider";

const ElectricBorder = dynamic(
  () => import("./ElectricBorder") as unknown as Promise<{ default: ComponentType<Record<string, unknown>> }>,
  {
    ssr: false,
    loading: () => null,
  }
);

export function PricingElectricCard({
  children,
  featured = false,
}: {
  children: ReactNode;
  featured?: boolean;
}) {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <ElectricBorder
      color={featured ? "#007cf7" : isLight ? "#3b82f6" : "#60a5fa"}
      glowColor="#007cf7"
      speed={featured ? 1.15 : 0.75}
      chaos={0.42}
      spread={0.55}
      thickness={featured ? 1.8 : 1.2}
      strands={featured ? 3 : 2}
      glow={featured ? 0.75 : 0.4}
      intensity={featured ? 0.9 : 0.55}
      borderRadius={24}
      active={true}
      interactive={true}
      theme={isLight ? "light" : "dark"}
      className="h-full"
    >
      {children}
    </ElectricBorder>
  );
}
