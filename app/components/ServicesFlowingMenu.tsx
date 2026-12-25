"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import { useTheme } from "./ThemeProvider";

const FlowingMenu = dynamic(
  () => import("./FlowingMenu") as unknown as Promise<{ default: ComponentType<Record<string, unknown>> }>,
  {
    ssr: false,
    loading: () => null,
  }
);

const serviceMenuItems = [
  {
    link: "/services#technology-consulting",
    text: "Technology Consulting",
    meta: "01",
  },
  {
    link: "/services#business-enablement",
    text: "Business Enablement",
    meta: "02",
  },
  {
    link: "/services#career-services",
    text: "Career Services",
    meta: "03",
  },
];

export function ServicesFlowingMenu() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <div className="relative h-[300px] w-full overflow-hidden rounded-3xl border border-border sm:h-[360px]">
      <FlowingMenu
        items={serviceMenuItems}
        speed={55}
        direction="alternate"
        textColor={isLight ? "#0b0f19" : "#f4f4f5"}
        bgColor={isLight ? "#ffffff" : "#0c0f17"}
        marqueeBgColor="#007cf7"
        marqueeTextColor="#ffffff"
        borderColor={isLight ? "rgba(15,23,42,0.1)" : "rgba(255,255,255,0.12)"}
        showIndex={true}
        showArrow={true}
        align="left"
        ariaLabel="Solvrex Services Menu"
      />
    </div>
  );
}
