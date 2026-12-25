"use client";

import dynamic from "next/dynamic";
import { useMemo, type ComponentType } from "react";
import { useTheme } from "./ThemeProvider";

const FlexCarousel = dynamic(
  () => import("./FlexCarousel") as unknown as Promise<{ default: ComponentType<Record<string, unknown>> }>,
  {
    ssr: false,
    loading: () => null,
  }
);

interface RoleItem {
  title: string;
  department: string;
  type: string;
  location: string;
  description: string;
}

function makeRoleSvg(role: RoleItem, isLight: boolean) {
  const bg = isLight ? "#f4f7fc" : "#0c101a";
  const fg = isLight ? "#0b0f19" : "#f4f4f5";
  const muted = isLight ? "#475569" : "#a1a1aa";
  const stroke = isLight ? "rgba(15,23,42,0.12)" : "rgba(255,255,255,0.12)";
  const accent = isLight ? "#006ad6" : "#60a5fa";
  const esc = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="560" viewBox="0 0 800 560">
    <defs>
      <radialGradient id="g" cx="85%" cy="15%" r="75%">
        <stop offset="0%" stop-color="#007cf7" stop-opacity="${isLight ? "0.14" : "0.28"}" />
        <stop offset="100%" stop-color="${bg}" stop-opacity="0" />
      </radialGradient>
    </defs>
    <rect width="800" height="560" rx="28" fill="${bg}" />
    <rect width="800" height="560" rx="28" fill="url(#g)" />
    <rect x="2" y="2" width="796" height="556" rx="26" fill="none" stroke="${stroke}" stroke-width="2" />
    <text x="56" y="88" fill="${accent}" font-family="ui-monospace, monospace" font-size="20" font-weight="600" letter-spacing="2">${esc(role.department.toUpperCase())}</text>
    <text x="56" y="240" fill="${fg}" font-family="system-ui, -apple-system, sans-serif" font-size="52" font-weight="600">${esc(role.title)}</text>
    <text x="56" y="302" fill="${muted}" font-family="system-ui, -apple-system, sans-serif" font-size="24">${esc(role.description)}</text>
    <line x1="56" y1="440" x2="744" y2="440" stroke="${stroke}" stroke-width="1.5" />
    <text x="56" y="492" fill="${muted}" font-family="ui-monospace, monospace" font-size="20">${esc(role.type)} · ${esc(role.location)}</text>
    <text x="744" y="492" text-anchor="end" fill="${accent}" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="600">SOLVREX</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export function CareersFlexCarousel({ roles }: { roles: RoleItem[] }) {
  const { theme } = useTheme();
  const isLight = theme === "light";

  const items = useMemo(
    () =>
      roles.map((role) => ({
        src: makeRoleSvg(role, isLight),
        alt: role.title,
        title: `${role.title} · ${role.location}`,
      })),
    [roles, isLight]
  );

  return (
    <div className="relative h-[320px] w-full overflow-hidden rounded-3xl border border-border bg-surface sm:h-[420px]">
      <FlexCarousel
        items={items}
        preset="ribbon"
        cardHeight={0.72}
        gap={20}
        radius={18}
        captions={true}
        captureWheel={false}
        focusOnClick={true}
      />
    </div>
  );
}
