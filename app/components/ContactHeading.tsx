"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import { useTheme } from "./ThemeProvider";

const TextPressure = dynamic(
  () => import("./TextPressure") as unknown as Promise<{ default: ComponentType<Record<string, unknown>> }>,
  {
    ssr: false,
    loading: () => (
      <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-6xl">
        Start a conversation.
      </h1>
    ),
  }
);

export function ContactHeading({ text = "Start a conversation." }: { text?: string }) {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <div className="relative h-[76px] w-full max-w-3xl sm:h-[110px]">
      <TextPressure
        text={text}
        flex={true}
        alpha={false}
        stroke={false}
        width={true}
        weight={true}
        italic={true}
        textColor={isLight ? "#0b0f19" : "#f4f4f5"}
        pressureColor="#007cf7"
        minFontSize={28}
      />
    </div>
  );
}
