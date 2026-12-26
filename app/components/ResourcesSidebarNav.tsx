"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import { useTheme } from "./ThemeProvider";

const LineSidebar = dynamic(
  () => import("./LineSidebar") as unknown as Promise<{ default: ComponentType<Record<string, unknown>> }>,
  {
    ssr: false,
    loading: () => null,
  }
);

interface SidebarGuideItem {
  slug: string;
  title: string;
}

export function ResourcesSidebarNav({ items }: { items: SidebarGuideItem[] }) {
  const { theme } = useTheme();
  const isLight = theme === "light";

  const handleSelect = (index: number) => {
    const target = items[index];
    if (!target) return;
    const el = document.getElementById(target.slug);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <div className="sticky top-28 hidden lg:block">
      <p className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-accent-text">
        Guides
      </p>
      <LineSidebar
        items={items.map((i) => i.title)}
        accentColor="#007cf7"
        textColor={isLight ? "#52525b" : "#a1a1aa"}
        markerColor={isLight ? "rgba(15,23,42,0.22)" : "rgba(255,255,255,0.25)"}
        showIndex={true}
        showMarker={true}
        proximityRadius={90}
        maxShift={18}
        markerLength={32}
        itemGap={16}
        fontSize={0.9}
        defaultActive={0}
        onItemClick={handleSelect}
      />
    </div>
  );
}
