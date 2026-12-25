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
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  if (!ready) return null;

  return (
    <Lanyard
      frontImage="/lanyard-front.svg"
      backImage="/lanyard-back.svg"
      cardColor="#07090e"
      strapColor="#0b0f19"
      finish="glossy"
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
