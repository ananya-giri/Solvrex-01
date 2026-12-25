"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useTheme } from "./ThemeProvider";

const Lanyard = dynamic(() => import("./Lanyard"), {
  ssr: false,
  loading: () => null,
});

export function AboutLanyard() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let rafId = 0;
    let idleId = 0;
    const enable = () => setReady(true);

    if (typeof window !== "undefined" && "requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(enable, { timeout: 180 });
    } else {
      rafId = requestAnimationFrame(() => {
        rafId = requestAnimationFrame(enable);
      });
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (idleId && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleId);
      }
    };
  }, []);

  if (!ready) return null;

  return (
    <Lanyard
      frontImage={isLight ? "/lanyard-front-light.svg" : "/lanyard-front.svg"}
      backImage={isLight ? "/lanyard-back-light.svg" : "/lanyard-back.svg"}
      cardColor={isLight ? "#f4f7fc" : "#07090e"}
      strapColor={isLight ? "#dbe3ef" : "#0b0f19"}
      finish="matte"
      metal="silver"
      orientation="portrait"
      anchor="center"
      size={0.68}
      strapLength={0.34}
      strapWidth={0.58}
      cornerRadius={0.3}
      breeze={0}
      damping={0.65}
      interactive={true}
      intro={true}
    />
  );
}
