"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Lanyard = dynamic(() => import("./Lanyard"), {
  ssr: false,
  loading: () => null,
});

export function AboutLanyard() {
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
      frontImage="/lanyard-front.svg"
      backImage="/lanyard-back.svg"
      cardColor="#07090e"
      strapColor="#0b0f19"
      finish="matte"
      metal="silver"
      orientation="portrait"
      anchor="center"
      size={0.68}
      strapLength={0.34}
      strapWidth={0.58}
      cornerRadius={0.3}
      breeze={0.45}
      interactive={true}
      intro={true}
    />
  );
}
