"use client";

import dynamic from "next/dynamic";
import { useTheme } from "./ThemeProvider";

const MetallicPaint = dynamic(() => import("./MetallicPaint"), {
  ssr: false,
  loading: () => null,
});

export function HeroMetallicLogo() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <div
      className="pointer-events-auto relative h-[210px] w-[210px] sm:h-[300px] sm:w-[300px] lg:h-[420px] lg:w-[420px]"
      style={{
        filter:
          "drop-shadow(0 0 12px rgba(0, 0, 0, 0.95)) drop-shadow(0 0 28px rgba(0, 0, 0, 0.85)) drop-shadow(0 18px 42px rgba(0, 0, 0, 0.8))",
      }}
    >
      <MetallicPaint
        imageSrc="/solvrex-logo.svg"
        color={isLight ? "#d4d4d8" : "#ffffff"}
        density={6.4}
        softness={0.46}
        distortion={0.45}
        edgeBend={0.5}
        scale={0.79}
        speed={0.35}
        mouseTilt={0.65}
        lightMode={isLight}
        intro={true}
      />
    </div>
  );
}
